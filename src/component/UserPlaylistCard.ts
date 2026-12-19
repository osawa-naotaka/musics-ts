import type { Id } from "../data";
import { findSong, h } from "../lib";
import type { Store } from "../Store";

export type UserPlaylistCardOpt = {
    playlist: readonly Id[];
    store: Store;
};

export function UserPlaylistCard({ playlist, store }: UserPlaylistCardOpt): HTMLLIElement | null {
    if (playlist.length === 0) {
        return null;
    }

    const firstSong = findSong(playlist[0]);

    const img = h("img", {
        src: `https://img.youtube.com/vi/${playlist[0]}/${firstSong.thumbnail ?? "sddefault"}.jpg`,
        alt: `ユーザープレイリスト`,
    });
    const button = h("button", { type: "button", className: "thumbnail" }, img);
    button.addEventListener("click", () => store.playUserPlaylist());

    const figcaption = h("figcaption", {}, "ユーザープレイリスト");
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}
