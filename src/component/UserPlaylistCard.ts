import { h } from "../lib";
import type { Store } from "../Store";

export type UserPlaylistCardOpt = {
    store: Store;
};

export function UserPlaylistCard({ store }: UserPlaylistCardOpt): HTMLLIElement | null {
    const playlist = store.state.userPlaylist;

    if (playlist.length === 0) {
        return null;
    }

    const firstSong = store.findSong(playlist[0]);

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
