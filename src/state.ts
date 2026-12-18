import type { Id, PlaylistId } from "./data";
import { playlists } from "./data";
import type { PublishEvent, SubscribeEvent } from "./event";
import { buildSearchParam, isId } from "./lib";
import type { Action, Change, SelectorSet } from "./types";

export type PlaySource =
    | { kind: "single"; id: Id }
    | { kind: "preset"; playlistId: PlaylistId }
    | { kind: "user" }
    | { kind: "import" };

export type PlayerState =
    | { kind: "stop" }
    | { kind: "play"; source: PlaySource; index: number }
    | { kind: "pause"; source: PlaySource; index: number }
    | { kind: "resume"; source: PlaySource; index: number };

export type State = {
    favorite: Set<Id>;
    userPlaylist: Id[];
    importedPlaylist: Id[];
    selector: SelectorSet;
    search: string;
    playerState: PlayerState;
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
        importedPlaylist: [],
        selector: { filter: "recommended", kind: "added", dir: "asc" },
        search: "",
        playerState: { kind: "stop" },
    };
}

export function saveState(s: State) {
    window.localStorage.setItem("favorite", JSON.stringify(Array.from(s.favorite)));
    window.localStorage.setItem("userPlaylist", JSON.stringify(Array.from(s.userPlaylist)));
}

export function getPlayingSongs(state: State): { songs: Id[]; index: number } {
    if (state.playerState.kind === "stop") return { songs: [], index: -1 };

    switch (state.playerState.source.kind) {
        case "single":
            return { songs: [state.playerState.source.id], index: 0 };
        case "preset":
            return { songs: playlists[state.playerState.source.playlistId].songs, index: state.playerState.index };
        case "user":
            return { songs: state.userPlaylist, index: state.playerState.index };
        case "import":
            return { songs: state.importedPlaylist, index: state.playerState.index };
    }
}

function setIndex(s: State, index: number): void {
    if (s.playerState.kind === "play") {
        s.playerState.index = index;
    }
}

export function buildState(state: State, actSub: SubscribeEvent<Action>, chgPub: PublishEvent<Change>): void {
    actSub("add_favorite", ({ id }) => {
        state.favorite.add(id);
        saveState(state);
    });
    actSub("add_to_playlist", ({ id }) => {
        state.userPlaylist.push(id);
        saveState(state);
        chgPub("user_playlist_changed", null);
    });
    actSub("change_search", ({ text }) => {
        state.search = text;
        chgPub("search_changed", null);
    });
    actSub("change_selector", ({ type, id }) => {
        switch (type) {
            case "filter":
                state.selector.filter = id;
                break;
            case "kind":
                state.selector.kind = id;
                break;
            case "dir":
                state.selector.dir = id;
                break;
        }
        chgPub("selector_changed", null);
    });
    actSub("close_player", () => {
        if (state.playerState.kind === "stop") return;
        state.playerState = { kind: "stop" };
        chgPub("player_changed", null);
    });
    actSub("move_song_down", ({ index }) => {
        if (index === state.userPlaylist.length - 1) {
            return;
        }

        const original = state.userPlaylist;
        state.userPlaylist = [];
        for (let i = 0; i < index; i++) {
            state.userPlaylist.push(original[i]);
        }
        state.userPlaylist.push(original[index + 1]);
        state.userPlaylist.push(original[index]);
        for (let i = index + 2; i < original.length; i++) {
            state.userPlaylist.push(original[i]);
        }

        const current = getUserPlaylistIndex(state);
        if (index === current) {
            setIndex(state, current + 1);
        }
        if (index + 1 === current) {
            setIndex(state, current - 1);
        }

        saveState(state);
        chgPub("user_playlist_changed", null);
    });
    actSub("move_song_up", ({ index }) => {
        if (index === 0) {
            return;
        }

        const original = state.userPlaylist;
        state.userPlaylist = [];
        for (let i = 0; i < index - 1; i++) {
            state.userPlaylist.push(original[i]);
        }
        state.userPlaylist.push(original[index]);
        state.userPlaylist.push(original[index - 1]);
        for (let i = index + 1; i < original.length; i++) {
            state.userPlaylist.push(original[i]);
        }

        const current = getUserPlaylistIndex(state);
        if (index === current) {
            setIndex(state, current - 1);
        }
        if (index - 1 === current) {
            setIndex(state, current + 1);
        }

        saveState(state);
        chgPub("user_playlist_changed", null);
    });
    actSub("play_index", ({ index }) => {
        if (state.playerState.kind === "play") {
            if (index < getPlayingSongs(state).songs.length) {
                state.playerState.index = index;
                chgPub("player_changed", null);
            }
        }
    });
    actSub("play_next", () => {
        if (state.playerState.kind === "play") {
            if (state.playerState.index + 1 < getPlayingSongs(state).songs.length) {
                state.playerState.index++;
                chgPub("player_changed", null);
            } else {
                state.playerState = { kind: "stop" };
                chgPub("player_changed", null);
            }
        }
    });
    actSub("play_playlist", ({ playlistId }) => {
        state.playerState = { kind: "play", source: { kind: "preset", playlistId }, index: 0 };
        chgPub("player_changed", null);
    });
    actSub("play_song", ({ id }) => {
        state.playerState = { kind: "play", source: { kind: "single", id }, index: 0 };
        chgPub("player_changed", null);
    });
    actSub("play_user_playlist", () => {
        state.playerState = { kind: "play", source: { kind: "user" }, index: 0 };
        chgPub("player_changed", null);
    });
    actSub("remove_favorite", ({ id }) => {
        state.favorite.delete(id);
        saveState(state);
    });
    actSub("remove_from_playlist", ({ index }) => {
        state.userPlaylist = state.userPlaylist.filter((_, i) => i !== index);

        const current = getUserPlaylistIndex(state);
        if (current !== undefined) {
            if (index < current) {
                setIndex(state, current - 1);
            } else if (index === current && current >= state.userPlaylist.length) {
                state.playerState = { kind: "stop" };
            }
        }

        saveState(state);
        chgPub("user_playlist_changed", null);
        if (index === current) {
            chgPub("player_changed", null);
        }
    });
    actSub("play_imported_playlist", ({ importedPlaylist }) => {
        state.importedPlaylist = importedPlaylist;
        if (importedPlaylist.length > 0) {
            state.playerState = { kind: "play", source: { kind: "import" }, index: 0 };
            chgPub("player_changed", null);
        }
    });
    actSub("copy_link", () => {
        if (state.playerState.kind === "play") {
            let param = "";
            switch (state.playerState.source.kind) {
                case "single":
                    param = buildSearchParam({
                        userPlaylist: [state.playerState.source.id],
                    });
                    break;
                case "preset":
                    param = buildSearchParam({ playlistId: state.playerState.source.playlistId });
                    break;
                case "user":
                    param = buildSearchParam({ userPlaylist: state.userPlaylist });
                    break;
                case "import":
                    param = buildSearchParam({ userPlaylist: state.importedPlaylist });
                    break;
            }
            chgPub("copied_to_clipboard", { param });
        }
    });
    actSub("push_play", () => {
        if (state.playerState.kind === "pause") {
            state.playerState = { kind: "resume", source: state.playerState.source, index: state.playerState.index };
            chgPub("player_changed", null);
        }
    });
    actSub("push_stop", () => {
        if (state.playerState.kind === "play" || state.playerState.kind === "resume") {
            state.playerState = { kind: "pause", source: state.playerState.source, index: state.playerState.index };
            chgPub("player_changed", null);
        }
    });
    actSub("push_next", () => {
        switch (state.playerState.kind) {
            case "play":
            case "pause":
            case "resume":
                if (getPlayingSongs(state).songs.length > state.playerState.index + 1) {
                    state.playerState = {
                        kind: "play",
                        source: state.playerState.source,
                        index: state.playerState.index + 1,
                    };
                    chgPub("player_changed", null);
                }
                break;
            case "stop":
                break;
        }
    });
    actSub("push_prev", () => {
        switch (state.playerState.kind) {
            case "play":
            case "pause":
            case "resume":
                if (state.playerState.index > 0) {
                    state.playerState = {
                        kind: "play",
                        source: state.playerState.source,
                        index: state.playerState.index - 1,
                    };
                    chgPub("player_changed", null);
                }
                break;
            case "stop":
                break;
        }
    });
}

function getUserPlaylistIndex(state: State): number | undefined {
    const st = state.playerState;
    return st.kind === "play" && st.source.kind === "user" ? st.index : undefined;
}
