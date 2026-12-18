import type { Id } from "../data";
import type { PublishEvent } from "../event";
import { findSong, h } from "../lib";
import type { Action } from "../types";

export type PlaylistItemOpt = {
    index: number;
    id: Id;
    favorite: Set<Id>;
    actPub: PublishEvent<Action>;
};

export function PlaylistItem({ index, id, favorite, actPub }: PlaylistItemOpt): HTMLLIElement {
    const song = findSong(id);

    const playButton = h(
        "button",
        { type: "button", className: "song-name" },
        h("div", {}, song.name),
        h("div", {}, song.artist),
    );
    playButton.addEventListener("click", () => actPub("play_index", { index }));

    const checkbox = h("input", { type: "checkbox", checked: favorite.has(song.id) });
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            actPub("add_favorite", { id });
        } else {
            actPub("remove_favorite", { id });
        }
    });
    const fav = h(
        "fieldset",
        { className: "favorite" },
        h("legend", {}, "お気に入り"),
        h("label", {}, checkbox, h("span")),
    );
    
    const addToPlaylist = h("button", { type: "button" }, "＋");
    addToPlaylist.addEventListener("click", () => actPub("add_to_playlist", { id }));

    const column = h("div", { className: "column" }, fav, addToPlaylist);
    const row = h("div", { className: "row" }, playButton, column);

    
    return h("li", {}, row);
}
