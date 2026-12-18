import type { Id } from "../data";
import type { PublishEvent } from "../event";
import { findSong, h } from "../lib";
import type { Action } from "../types";

export type UserPlaylistCardOpt = {
    playlist: Id[];
    actPub: PublishEvent<Action>;
};

export function UserPlaylistCard({ playlist, actPub }: UserPlaylistCardOpt): HTMLLIElement | null {
    if (playlist.length === 0) {
        return null;
    }

    const firstSong = findSong(playlist[0]);

    const img = h("img", {
        src: `https://img.youtube.com/vi/${playlist[0]}/${firstSong.thumbnail ?? "sddefault"}.jpg`,
        alt: `ユーザープレイリスト`,
    });
    const button = h("button", { type: "button", className: "thumbnail" }, img);
    button.addEventListener("click", () => actPub("play_user_playlist", null));

    const figcaption = h("figcaption", {}, "ユーザープレイリスト");
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}
