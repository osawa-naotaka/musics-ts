import type { Filter, Id, PlaylistId } from "./data";
import { buildSearchParam } from "./lib";
import { getPlayingSongs, loadState, type ReadonlyState, type State, saveState } from "./state";
import type { SelectorChange } from "./types";

export type Change = "selector_changed" | "search_changed" | "user_playlist_changed" | "player_changed";

export class Store {
    #state: State;
    #listeners = new Map<Change, Set<() => void>>();

    constructor(filter: Filter) {
        this.#state = loadState();
        this.#state.selector.filter = filter;
    }

    get state(): ReadonlyState {
        return this.#state;
    }

    subscribe(topic: Change, callback: () => void): () => void {
        const set = this.#listeners.get(topic) ?? new Set<() => void>();
        set.add(callback);
        this.#listeners.set(topic, set);
        return () => set.delete(callback);
    }

    #publish(topic: Change): void {
        for (const listener of this.#listeners.get(topic) ?? []) {
            listener();
        }
    }

    addFavorite(id: Id): void {
        this.#state.favorite.add(id);
        saveState(this.#state);
    }

    removeFavorite(id: Id): void {
        this.#state.favorite.delete(id);
        saveState(this.#state);
    }

    playSong(id: Id): void {
        this.#state.playerState = { kind: "play", source: { kind: "single", id }, index: 0 };
        this.#publish("player_changed");
    }

    playPlaylist(playlistId: PlaylistId): void {
        this.#state.playerState = { kind: "play", source: { kind: "preset", playlistId }, index: 0 };
        this.#publish("player_changed");
    }

    playUserPlaylist(): void {
        this.#state.playerState = { kind: "play", source: { kind: "user" }, index: 0 };
        this.#publish("player_changed");
    }

    playImportedPlaylist(importedPlaylist: Id[]): void {
        this.#state.importedPlaylist = importedPlaylist;
        if (importedPlaylist.length > 0) {
            this.#state.playerState = { kind: "play", source: { kind: "import" }, index: 0 };
            this.#publish("player_changed");
        }
    }

    changeSearch(text: string): void {
        this.#state.search = text;
        this.#publish("search_changed");
    }

    changeSelector(sel: SelectorChange): void {
        switch (sel.type) {
            case "filter":
                this.#state.selector.filter = sel.id;
                break;
            case "kind":
                this.#state.selector.kind = sel.id;
                break;
            case "dir":
                this.#state.selector.dir = sel.id;
                break;
        }
        this.#publish("selector_changed");
    }

    closePlayer(): void {
        if (this.#state.playerState.kind === "stop") return;
        this.#state.playerState = { kind: "stop" };
        this.#publish("player_changed");
    }

    playIndex(index: number): void {
        if (this.#state.playerState.kind === "play") {
            if (index < getPlayingSongs(this.#state).songs.length) {
                this.#state.playerState.index = index;
                this.#publish("player_changed");
            }
        }
    }

    onSongEnded(): void {
        if (this.#state.playerState.kind === "play") {
            if (this.#state.playerState.index + 1 < getPlayingSongs(this.#state).songs.length) {
                this.#state.playerState.index++;
            } else {
                this.#state.playerState = { kind: "stop" };
            }
            this.#publish("player_changed");
        }
    }

    pushNext(): void {
        if (
            this.#state.playerState.kind === "play" &&
            getPlayingSongs(this.#state).songs.length > this.#state.playerState.index + 1
        ) {
            this.#state.playerState.index++;
            this.#publish("player_changed");
        }
    }

    pushPrev(): void {
        if (this.#state.playerState.kind === "play" && this.#state.playerState.index > 0) {
            this.#state.playerState.index--;
            this.#publish("player_changed");
        }
    }

    addToPlaylist(id: Id): void {
        this.#state.userPlaylist.push(id);
        saveState(this.#state);
        this.#publish("user_playlist_changed");
    }

    removeFromPlaylist(index: number): void {
        this.#state.userPlaylist = this.#state.userPlaylist.filter((_, i) => i !== index);

        const current = this.#getUserPlaylistIndex();
        if (current !== undefined) {
            if (index < current) {
                this.#setIndex(current - 1);
            } else if (index === current && current >= this.#state.userPlaylist.length) {
                this.#state.playerState = { kind: "stop" };
            }
        }

        saveState(this.#state);
        this.#publish("user_playlist_changed");
        if (index === current) {
            this.#publish("player_changed");
        }
    }

    #swapSongs(i: number, j: number): void {
        const list = this.#state.userPlaylist;
        [list[i], list[j]] = [list[j], list[i]];

        // 再生中の曲が動いたら、再生位置も一緒に動かす
        const current = this.#getUserPlaylistIndex();
        if (current === i) {
            this.#setIndex(j);
        } else if (current === j) {
            this.#setIndex(i);
        }
    }

    moveSongUp(index: number): void {
        if (index === 0) return;
        this.#swapSongs(index - 1, index);
        saveState(this.#state);
        this.#publish("user_playlist_changed");
    }

    moveSongDown(index: number): void {
        if (index === this.#state.userPlaylist.length - 1) return;
        this.#swapSongs(index, index + 1);
        saveState(this.#state);
        this.#publish("user_playlist_changed");
    }

    getShareParam(): string | undefined {
        const st = this.#state.playerState;
        if (st.kind === "stop") return undefined;

        switch (st.source.kind) {
            case "single":
                return buildSearchParam({ userPlaylist: [st.source.id] });
            case "preset":
                return buildSearchParam({ playlistId: st.source.playlistId });
            case "user":
                return buildSearchParam({ userPlaylist: this.#state.userPlaylist });
            case "import":
                return buildSearchParam({ userPlaylist: this.#state.importedPlaylist });
        }
    }

    #getUserPlaylistIndex(): number | undefined {
        const st = this.#state.playerState;
        return st.kind === "play" && st.source.kind === "user" ? st.index : undefined;
    }

    #setIndex(index: number): void {
        if (this.#state.playerState.kind === "play") {
            this.#state.playerState.index = index;
        }
    }
}
