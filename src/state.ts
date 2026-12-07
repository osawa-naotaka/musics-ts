import type { Id, PlaylistId } from "./data";
import { playlists } from "./data";
import type { EventBroker } from "./event";
import { isId } from "./lib";
import type { SelectorSet, SiteEvent } from "./types";

export type VideoStatePlaylist = {
    type: "playlist";
    id: PlaylistId;
    index: number;
};

export type VideoStateSingle = {
    type: "single";
    id: Id;
};

export type VideoStateStop = {
    type: "stop";
};

export type VideoState = VideoStateSingle | VideoStatePlaylist | VideoStateStop;

export type State = {
    favorite: Set<Id>;
    selector: SelectorSet;
    search: string;
    videoState: VideoState;
};

function isStringArray(v: unknown): v is string[] {
    return Array.isArray(v) && v.every((x) => typeof x === "string");
}

export function loadState(): State {
    const raw = window.localStorage.getItem("favorite");
    let parsed: unknown = null;
    try {
        parsed = raw === null ? null : JSON.parse(raw);
    } catch {
        // 壊れたデータは無視する
    }

    // 曲リストから消えたidが localStorage に残っていても無視する
    const favorite = isStringArray(parsed) ? parsed.filter(isId) : [];

    return {
        favorite: new Set<Id>(favorite),
        selector: { filter: "recommended", kind: "added", dir: "asc" },
        search: "",
        videoState: { type: "stop" },
    };
}

export function saveState(s: State) {
    window.localStorage.setItem("favorite", JSON.stringify(Array.from(s.favorite)));
}

// 状態を書き換えるのは、ここだけ。イベントを購読して State を更新する。
// 描画する側（builder.ts）は、この関数より「後に」購読を登録すること（更新済みの状態を読むため）。
export function buildState(state: State, broker: EventBroker<SiteEvent>): void {
    broker.subscribe("selector_changed", (change) => {
        switch (change.type) {
            case "filter":
                state.selector.filter = change.id;
                break;
            case "kind":
                state.selector.kind = change.id;
                break;
            case "dir":
                state.selector.dir = change.id;
                break;
        }
        broker.publish("update_songs", null);
    });

    broker.subscribe("search_changed", (packet) => {
        state.search = packet.text;
        broker.publish("update_songs", null);
    });

    broker.subscribe("add_favorite", (packet) => {
        state.favorite.add(packet.id);
        saveState(state);
    });

    broker.subscribe("remove_favorite", (packet) => {
        state.favorite.delete(packet.id);
        saveState(state);
    });

    broker.subscribe("play_single", (packet) => {
        state.videoState = { type: "single", id: packet.id };
    });

    broker.subscribe("play_playlist", (packet) => {
        state.videoState = { type: "playlist", id: packet.playlistId, index: 0 };
    });

    broker.subscribe("play_index", (packet) => {
        if (state.videoState.type === "playlist") {
            state.videoState.index = packet.index;
        }
    });

    // 動画が終わったら、プレイリストなら次の曲へ。最後の曲、または単独再生なら停止する
    broker.subscribe("play_ended", () => {
        const video = state.videoState;
        if (video.type === "playlist" && video.index < playlists[video.id].songs.length - 1) {
            video.index += 1;
        } else {
            state.videoState = { type: "stop" };
        }
    });

    broker.subscribe("player_closed", () => {
        state.videoState = { type: "stop" };
    });
}
