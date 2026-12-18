import type { PlaylistId } from "../data";
import { playlists } from "../data";
import type { PublishEvent } from "../event";
import { findSong, h } from "../lib";
import type { Action } from "../types";

export type PlaylistCardOpt = {
    playlistId: PlaylistId;
    actPub: PublishEvent<Action>;
};

export function PlaylistCard({ playlistId, actPub }: PlaylistCardOpt): HTMLLIElement {
    const playlist = playlists[playlistId];
    const firstSong = findSong(playlist.songs[0]);

    const img = h("img", {
        src: `https://img.youtube.com/vi/${firstSong.id}/${firstSong.thumbnail ?? "sddefault"}.jpg`,
        alt: `プレイリスト ${playlist.name}`,
    });
    const button = h("button", { type: "button", className: "thumbnail" }, img);
    button.addEventListener("click", () => actPub("play_playlist", { playlistId }));

    const figcaption = h("figcaption", {}, playlist.name);
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}
