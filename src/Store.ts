import type { Filter, Id, Playlist, PlaylistId, Song } from "./data";
import {
    buildSearchParam,
    loadStringArrayFromLocalStorage,
    saveStringArrayToLocalStorage,
    saveStringSetToLocalStorage,
} from "./lib";
import type { ReadonlyState, State } from "./state";
import type { SelectorChange } from "./types";

export type Change = "selector_changed" | "search_changed" | "user_playlist_changed" | "player_changed";

export type ParseSearchParamResult = {
    filter: Filter;
    playlistId: PlaylistId | undefined;
    importedPlaylist: Id[] | undefined;
};

export class Store {
    #state: State;
    #songs: readonly Song[];
    #playlists: readonly Playlist[];
    #filterKeys: readonly Filter[];
    #listeners = new Map<Change, Set<() => void>>();

    constructor(songs: readonly Song[], playlists: readonly Playlist[], filterKeys: readonly Filter[]) {
        this.#songs = songs;
        this.#playlists = playlists;
        this.#filterKeys = filterKeys;
        this.#state = this.#loadState();
    }

    // getter / setter
    get state(): ReadonlyState {
        return this.#state;
    }

    get playlists(): readonly Playlist[] {
        return this.#playlists;
    }

    get playingSongs(): { songs: readonly Id[]; index: number } | undefined {
        if (this.#state.playerState.kind === "stop") return undefined;

        const source = this.#state.playerState.source;

        switch (source.kind) {
            case "single":
                return { songs: [source.id], index: 0 };
            case "preset":
                return {
                    songs: this.#playlists.find((x) => x.id === source.playlistId)?.songs ?? [],
                    index: this.#state.playerState.index,
                };
            case "user":
                return { songs: this.#state.userPlaylist, index: this.#state.playerState.index };
            case "import":
                return { songs: this.#state.importedPlaylist, index: this.#state.playerState.index };
        }

        return undefined;
    }

    set filter(f: Filter) {
        this.#state.selector.filter = f;
    }

    get #index(): number | undefined {
        const st = this.#state.playerState;
        return st.kind === "play" ? st.index : undefined;
    }

    set #index(idx: number) {
        if (this.#state.playerState.kind === "play") {
            this.#state.playerState.index = idx;
        }
    }

    isId(name: string): name is Id {
        const ids: readonly string[] = this.#songs.map((x) => x.id);
        return ids.includes(name);
    }

    isFilter(name: string | null): name is Filter {
        const filters: readonly string[] = this.#filterKeys;
        return name !== null && filters.includes(name);
    }

    isPlaylist(name: string | null): name is PlaylistId {
        if (name === null) return false;
        const ids: readonly string[] = this.#playlists.map((x) => x.id);
        return ids.includes(name);
    }

    findSong(id: Id): Song {
        const song = this.#songs.find((x) => x.id === id);
        if (song === undefined) {
            throw new Error(`song with id "${id}" is not found.`);
        }
        return song;
    }

    findPlaylist(playlistId: PlaylistId): Playlist {
        const playlist = this.#playlists.find((x) => x.id === playlistId);
        if (playlist === undefined) {
            throw new Error(`playlist with id "${playlistId}" is not found.`);
        }
        return playlist;
    }

    parseSearchParam(query: string): ParseSearchParamResult {
        const params = new URLSearchParams(query);
        const raw_filter = params.get("filter");
        const filter = this.isFilter(raw_filter) ? raw_filter : "recommended";
        const raw_playlist_id = params.get("playlist");
        const playlistId = this.isPlaylist(raw_playlist_id) ? raw_playlist_id : undefined;
        const raw_imported_playlist = (params.get("userplaylist") ?? "").split(".");
        const importedPlaylist = raw_imported_playlist.filter((x) => this.isId(x));

        return { filter, playlistId, importedPlaylist };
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
        this.#saveState();
    }

    removeFavorite(id: Id): void {
        this.#state.favorite.delete(id);
        this.#saveState();
    }

    playSong(id: Id): void {
        this.#state.playerState = {
            kind: "play",
            source: { kind: "single", id },
            index: 0,
        };
        this.#publish("player_changed");
    }

    playPlaylist(playlistId: PlaylistId): void {
        this.#state.playerState = {
            kind: "play",
            source: { kind: "preset", playlistId },
            index: 0,
        };
        this.#publish("player_changed");
    }

    playUserPlaylist(): void {
        this.#state.playerState = {
            kind: "play",
            source: { kind: "user" },
            index: 0,
        };
        this.#publish("player_changed");
    }

    playImportedPlaylist(importedPlaylist: Id[]): void {
        this.#state.importedPlaylist = importedPlaylist;
        if (importedPlaylist.length > 0) {
            this.#state.playerState = {
                kind: "play",
                source: { kind: "import" },
                index: 0,
            };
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
            if (this.playingSongs === undefined) return;

            if (index < this.playingSongs.songs.length) {
                this.#state.playerState.index = index;
                this.#publish("player_changed");
            }
        }
    }

    onSongEnded(): void {
        if (this.#state.playerState.kind === "play") {
            if (this.playingSongs === undefined) return;

            if (this.#state.playerState.index + 1 < this.playingSongs.songs.length) {
                this.#state.playerState.index++;
            } else {
                this.#state.playerState = { kind: "stop" };
            }
            this.#publish("player_changed");
        }
    }

    next(): void {
        if (this.playingSongs === undefined) return;

        if (
            this.#state.playerState.kind === "play" &&
            this.playingSongs.songs.length > this.#state.playerState.index + 1
        ) {
            this.#state.playerState.index++;
            this.#publish("player_changed");
        }
    }

    prev(): void {
        if (this.#state.playerState.kind === "play" && this.#state.playerState.index > 0) {
            this.#state.playerState.index--;
            this.#publish("player_changed");
        }
    }

    addToPlaylist(id: Id): void {
        this.#state.userPlaylist.push(id);
        this.#saveState();
        this.#publish("user_playlist_changed");
    }

    removeFromPlaylist(index: number): void {
        this.#state.userPlaylist = this.#state.userPlaylist.filter((_, i) => i !== index);

        const current = this.#index;
        if (current !== undefined) {
            if (index < current) {
                this.#index = current - 1;
            } else if (index === current && current >= this.#state.userPlaylist.length) {
                this.#state.playerState = { kind: "stop" };
            }
        }

        this.#saveState();
        this.#publish("user_playlist_changed");
        if (index === current) {
            this.#publish("player_changed");
        }
    }

    moveSongUp(index: number): void {
        if (index === 0) return;
        this.#swapSongs(index - 1, index);
        this.#saveState();
        this.#publish("user_playlist_changed");
    }

    moveSongDown(index: number): void {
        if (index === this.#state.userPlaylist.length - 1) return;
        this.#swapSongs(index, index + 1);
        this.#saveState();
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
                return buildSearchParam({
                    userPlaylist: this.#state.importedPlaylist,
                });
        }
    }

    #swapSongs(i: number, j: number): void {
        const list = this.#state.userPlaylist;
        [list[i], list[j]] = [list[j], list[i]];

        // 再生中の曲が動いたら、再生位置も一緒に動かす
        const current = this.#index;
        if (current === i) {
            this.#index = j;
        } else if (current === j) {
            this.#index = i;
        }
    }

    // load/save state
    #loadState(): State {
        const favorite = loadStringArrayFromLocalStorage("favorite").filter((x) => this.isId(x));
        const userPlaylist = loadStringArrayFromLocalStorage("userPlaylist").filter((x) => this.isId(x));

        return {
            favorite: new Set<Id>(favorite),
            userPlaylist,
            importedPlaylist: [],
            selector: { filter: "recommended", kind: "added", dir: "asc" },
            search: "",
            playerState: { kind: "stop" },
        };
    }

    #saveState() {
        saveStringSetToLocalStorage("favorite", this.#state.favorite);
        saveStringArrayToLocalStorage("userPlaylist", this.#state.userPlaylist);
    }
}
