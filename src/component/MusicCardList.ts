import type { Song } from "../data";
import type { Store } from "../Store";
import { locale } from "../types";
import { MusicCard } from "./MusicCard";

export type MusicCardListOpt = {
    songs: readonly Song[];
    store: Store;
};

export function MusicCardList({ songs, store }: MusicCardListOpt): HTMLLIElement[] {
    const filter = store.state.selector.filter;
    const state = store.state;
    const listed =
        filter === "all"
            ? songs
            : filter === "favorite"
              ? songs.filter((x) => state.favorite.has(x.id))
              : songs.filter((x) => x.genres.includes(filter));

    let sorted: readonly Song[] = [];
    switch (state.selector.kind) {
        case "added":
            if (state.selector.dir === "asc") {
                sorted = listed;
            } else {
                sorted = listed.toReversed();
            }
            break;
        case "name":
            if (state.selector.dir === "asc") {
                sorted = listed.toSorted((a, b) => a.name.localeCompare(b.name, locale));
            } else {
                sorted = listed.toSorted((a, b) => b.name.localeCompare(a.name, locale));
            }
            break;
        case "artist":
            if (state.selector.dir === "asc") {
                sorted = listed.toSorted((a, b) => a.artist.localeCompare(b.artist, locale));
            } else {
                sorted = listed.toSorted((a, b) => b.artist.localeCompare(a.artist, locale));
            }
            break;
    }

    // 空白（全角を含む）で区切った語が、すべて曲名かアーティスト名に含まれる曲だけを残す
    const searchStrs = state.search.trim().toLowerCase().split(/\s+/);
    const searched = sorted.filter((s) =>
        searchStrs.every((x) => s.artist.toLowerCase().includes(x) || s.name.toLowerCase().includes(x)),
    );

    return searched.map((song) => MusicCard({ song, favorite: state.favorite, store }));
}
