import type { Filter, Id, PlaylistId } from "./data";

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

function isStringArray(v: unknown): v is string[] {
    return Array.isArray(v) && v.every((x) => typeof x === "string");
}

export function loadStringArrayFromLocalStorage(key: string): string[] {
    const raw = window.localStorage.getItem(key);
    let parsed: unknown = null;
    try {
        parsed = raw === null ? null : JSON.parse(raw);
    } catch {
        // 壊れたデータは無視する
    }

    return isStringArray(parsed) ? parsed : [];
}

export function saveStringArrayToLocalStorage(key: string, values: readonly string[]): void {
    window.localStorage.setItem(key, JSON.stringify(values));
}

export function saveStringSetToLocalStorage(key: string, values: ReadonlySet<string>): void {
    window.localStorage.setItem(key, JSON.stringify(Array.from(values)));
}
