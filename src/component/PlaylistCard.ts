import type { PlaylistId } from "../data";
import { playlists } from "../data";
import { findSong, h } from "../lib";
import type { Store } from "../Store";

export type PlaylistCardOpt = {
    playlistId: PlaylistId;
    store: Store;
};

export function PlaylistCard({ playlistId, store }: PlaylistCardOpt): HTMLLIElement {
    const playlist = playlists[playlistId];
    const firstSong = findSong(playlist.songs[0]);

    const img = h("img", {
        src: `https://img.youtube.com/vi/${firstSong.id}/${firstSong.thumbnail ?? "sddefault"}.jpg`,
        alt: `プレイリスト ${playlist.name}`,
    });
    const button = h("button", { type: "button", className: "thumbnail" }, img);
    button.addEventListener("click", () => store.playPlaylist(playlistId));

    const figcaption = h("figcaption", {}, playlist.name);
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}
