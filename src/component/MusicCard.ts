import type { Id, Song } from "../data";
import type { PublishEvent } from "../event";
import { h } from "../lib";
import type { Action } from "../types";

export type MusicCardOpt = {
    song: Song;
    favorite: Set<Id>;
    actPub: PublishEvent<Action>;
};

export function MusicCard({ song, favorite, actPub }: MusicCardOpt): HTMLLIElement {
    const img = h("img", {
        src: `https://img.youtube.com/vi/${song.id}/${song.thumbnail ?? "sddefault"}.jpg`,
        alt: `${song.name}の動画を再生`,
    });
    const thumbnail = h("button", { type: "button", className: "thumbnail" }, img);
    thumbnail.addEventListener("click", () => actPub("play_song", { id: song.id }));

    const checkbox = h("input", { type: "checkbox", checked: favorite.has(song.id) });
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            actPub("add_favorite", { id: song.id });
        } else {
            actPub("remove_favorite", { id: song.id });
        }
    });
    const fav = h(
        "fieldset",
        { className: "favorite" },
        h("legend", {}, "お気に入り"),
        h("label", {}, checkbox, h("span")),
    );

    const addPlaylist = h("button", { className: "add-playlist" }, "＋");
    addPlaylist.addEventListener("click", () => {
        actPub("add_to_playlist", { id: song.id });
    });

    const songName = h("span", { className: "song" }, song.name);
    const artist = h("span", { className: "artist" }, song.artist);

    const figcaption = h("figcaption", {}, songName, artist);

    const comment = h("div", { className: "comment" }, song.comment ?? "");

    const li = h("li", { className: "card" }, h("figure", {}, thumbnail, fav, addPlaylist, figcaption), comment);

    return li;
}
