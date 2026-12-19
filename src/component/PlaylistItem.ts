import type { Id } from "../data";
import { findSong, h } from "../lib";
import type { Store } from "../Store";

export type PlaylistItemOpt = {
    index: number;
    id: Id;
    favorite: ReadonlySet<Id>;
    store: Store;
};

export function PlaylistItem({ index, id, favorite, store }: PlaylistItemOpt): HTMLLIElement {
    const song = findSong(id);

    const playButton = h(
        "button",
        { type: "button", className: "song-name" },
        h("div", {}, song.name),
        h("div", {}, song.artist),
    );
    playButton.addEventListener("click", () => store.playIndex(index));

    const checkbox = h("input", { type: "checkbox", checked: favorite.has(song.id) });
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            store.addFavorite(id);
        } else {
            store.removeFavorite(id);
        }
    });
    const fav = h(
        "fieldset",
        { className: "favorite" },
        h("legend", {}, "お気に入り"),
        h("label", {}, checkbox, h("span")),
    );

    const addToPlaylist = h("button", { type: "button" }, "＋");
    addToPlaylist.addEventListener("click", () => store.addToPlaylist(id));

    const column = h("div", { className: "column" }, fav, addToPlaylist);
    const row = h("div", { className: "row" }, playButton, column);

    return h("li", {}, row);
}
