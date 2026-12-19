import type { Id, PlaylistId } from "./data";
import { playlists } from "./data";
import { isId } from "./lib";
import type { SelectorSet } from "./types";

export type PlaySource =
    { kind: "single"; id: Id } | { kind: "preset"; playlistId: PlaylistId } | { kind: "user" } | { kind: "import" };

export type PlayerState = { kind: "stop" } | { kind: "play"; source: Readonly<PlaySource>; index: number };

export type State = {
    favorite: Set<Id>;
    userPlaylist: Id[];
    importedPlaylist: Id[];
    selector: SelectorSet;
    search: string;
    playerState: PlayerState;
};

export type ReadonlyState = {
    readonly favorite: ReadonlySet<Id>;
    readonly userPlaylist: readonly Id[];
    readonly importedPlaylist: readonly Id[];
    readonly selector: Readonly<SelectorSet>;
    readonly search: string;
    readonly playerState: Readonly<PlayerState>;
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

export function getPlayingSongs(state: ReadonlyState): { songs: readonly Id[]; index: number } {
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
