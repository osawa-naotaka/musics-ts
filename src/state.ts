import type { Id, PlaylistId } from "./data";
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
