import type { Id, PlaylistId } from "./data";
import { playlists } from "./data";
import type { EventBroker } from "./event";
import { isId } from "./lib";
import type { SelectorSet, SiteEvent } from "./types";

export type VideoStatePlaylist = {
    kind: "playlist";
    id: PlaylistId;
    index: number;
};

export type VideoStateUserPlaylist = {
    kind: "userplaylist";
    index: number;
};

export type VideoStateSingle = {
    kind: "single";
    id: Id;
};

export type VideoStateStop = {
    kind: "stop";
};

export type VideoState = VideoStateSingle | VideoStatePlaylist | VideoStateUserPlaylist | VideoStateStop;

export type State = {
    favorite: Set<Id>;
    userPlaylist: Id[];
    selector: SelectorSet;
    search: string;
    videoState: VideoState;
};

function isStringArray(v: unknown): v is string[] {
    return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function loadIdArrayFromLocalStorage(key: string): Id[] {
    const raw = window.localStorage.getItem(key);
    let parsed: unknown = null;
    try {
        parsed = raw === null ? null : JSON.parse(raw);
    } catch {
        // 壊れたデータは無視する
    }

    return isStringArray(parsed) ? parsed.filter(isId) : [];
}

export function loadState(): State {
    const favorite = loadIdArrayFromLocalStorage("favorite");
    const userPlaylist = loadIdArrayFromLocalStorage("userPlaylist");

    return {
        favorite: new Set<Id>(favorite),
        userPlaylist,
        selector: { filter: "recommended", kind: "added", dir: "asc" },
        search: "",
        videoState: { kind: "stop" },
    };
}

export function saveState(s: State) {
    window.localStorage.setItem("favorite", JSON.stringify(Array.from(s.favorite)));
    window.localStorage.setItem("userPlaylist", JSON.stringify(Array.from(s.userPlaylist)));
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

    broker.subscribe("add_to_playlist", (packet) => {
        state.userPlaylist.push(packet.id);
        saveState(state);
    });

    broker.subscribe("remove_from_playlist", (packet) => {
        state.userPlaylist = state.userPlaylist.filter((_, i) => i !== packet.index);
        saveState(state);
    });

    broker.subscribe("move_up_in_playlist", (packet) => {
        if (packet.index === 0) {
            return;
        }

        const original = state.userPlaylist;
        state.userPlaylist = [];
        for (let i = 0; i < packet.index - 1; i++) {
            state.userPlaylist.push(original[i]);
        }
        state.userPlaylist.push(original[packet.index]);
        state.userPlaylist.push(original[packet.index - 1]);
        for (let i = packet.index + 1; i < original.length; i++) {
            state.userPlaylist.push(original[i]);
        }

        saveState(state);
    });

    broker.subscribe("move_down_in_playlist", (packet) => {
        if (packet.index === state.userPlaylist.length - 1) {
            return;
        }

        const original = state.userPlaylist;
        state.userPlaylist = [];
        for (let i = 0; i < packet.index; i++) {
            state.userPlaylist.push(original[i]);
        }
        state.userPlaylist.push(original[packet.index + 1]);
        state.userPlaylist.push(original[packet.index]);
        for (let i = packet.index + 2; i < original.length; i++) {
            state.userPlaylist.push(original[i]);
        }

        saveState(state);
    });

    broker.subscribe("play_single", (packet) => {
        state.videoState = { kind: "single", id: packet.id };
    });

    broker.subscribe("play_playlist", (packet) => {
        state.videoState = { kind: "playlist", id: packet.playlistId, index: 0 };
    });

    broker.subscribe("play_userplaylist", () => {
        state.videoState = { kind: "userplaylist", index: 0 };
    });

    broker.subscribe("play_index", (packet) => {
        if (state.videoState.kind === "playlist" || state.videoState.kind === "userplaylist") {
            state.videoState.index = packet.index;
        }
    });

    // 動画が終わったら、プレイリストなら次の曲へ。最後の曲、または単独再生なら停止する
    broker.subscribe("play_ended", () => {
        const video = state.videoState;
        if (
            (video.kind === "playlist" && video.index < playlists[video.id].songs.length - 1) ||
            (video.kind === "userplaylist" && video.index < state.userPlaylist.length)
        ) {
            video.index += 1;
        } else {
            state.videoState = { kind: "stop" };
        }
    });

    broker.subscribe("player_closed", () => {
        state.videoState = { kind: "stop" };
    });
}
