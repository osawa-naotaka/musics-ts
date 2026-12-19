import type { Filter, Id, PlaylistId, Song } from "./data";
import { filterKeys, playlistIds, songs } from "./data";

// idから曲を探す。見つからない場合はデータの誤りなので例外を投げる
export function findSong(id: Id): Song {
    const song = songs.find((x) => x.id === id);
    if (song === undefined) {
        throw new Error(`song with id "${id}" is not found.`);
    }
    return song;
}

export function getSingleElement<T extends HTMLElement>(selector: string, doc: Document = document): T {
    const e = doc.querySelectorAll<T>(selector);
    if (e.length === 0) {
        throw new Error(`element with selector "${selector}" is not found.`);
    }
    if (e.length >= 2) {
        throw new Error(`too many elements with selector "${selector}".`);
    }
    if (e[0] === undefined) {
        throw new Error(`element with selector "${selector}" is not found.`);
    }
    return e[0];
}

export function isId(name: string): name is Id {
    const ids: readonly string[] = songs.map((x) => x.id);
    return ids.includes(name);
}

export function isFilter(name: string | null): name is Filter {
    const filters: readonly string[] = filterKeys;
    return name !== null && filters.includes(name);
}

export function isPlaylist(name: string | null): name is PlaylistId {
    const ids: readonly string[] = playlistIds;
    return name !== null && ids.includes(name);
}

export type SearchParams = {
    filter?: Filter;
    playlistId?: PlaylistId;
    userPlaylist?: readonly Id[];
};

export function buildSearchParam(p: SearchParams): string {
    const params = new URLSearchParams();
    // "recommended" は既定値なので省略する。
    // "favorite" はブラウザごとの情報で、URLを他の人と共有しても意味がないので含めない。
    if (p.filter !== undefined && p.filter !== "recommended" && p.filter !== "favorite") {
        params.set("filter", p.filter);
    }
    if (p.playlistId !== undefined) {
        params.set("playlist", p.playlistId);
    }
    if (p.userPlaylist !== undefined) {
        params.set("userplaylist", p.userPlaylist.join("."));
    }
    const query = params.toString();
    return query === "" ? "" : `?${query}`;
}

export type ParseSearchParamResult = {
    filter: Filter;
    playlistId: PlaylistId | undefined;
    importedPlaylist: Id[] | undefined;
};

export function parseSearchParam(query: string): ParseSearchParamResult {
    const params = new URLSearchParams(query);
    const raw_filter = params.get("filter");
    const filter = isFilter(raw_filter) ? raw_filter : "recommended";
    const raw_playlist_id = params.get("playlist");
    const playlistId = isPlaylist(raw_playlist_id) ? raw_playlist_id : undefined;
    const raw_imported_playlist = (params.get("userplaylist") ?? "").split(".");
    const importedPlaylist = raw_imported_playlist.filter((x) => isId(x));

    return { filter, playlistId, importedPlaylist };
}

export function h<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    props?: Partial<HTMLElementTagNameMap[K]>,
    ...children: (Node | string | null)[]
): HTMLElementTagNameMap[K] {
    const e = document.createElement<K>(tag);
    if (props !== undefined) {
        Object.assign(e, props);
    }
    e.append(...children.filter((x) => x !== null));

    return e;
}
