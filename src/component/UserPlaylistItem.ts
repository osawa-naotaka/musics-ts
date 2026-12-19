import type { Id } from "../data";
import { findSong, h } from "../lib";
import type { Store } from "../Store";

export type UserPlaylistItemOpt = {
    index: number;
    id: Id;
    store: Store;
};

export function UserPlaylistItem({ index, id, store }: UserPlaylistItemOpt): HTMLLIElement {
    const song = findSong(id);

    const playButton = h(
        "button",
        { type: "button", className: "song-name" },
        h("div", {}, song.name),
        h("div", {}, song.artist),
    );
    playButton.addEventListener("click", () => store.playIndex(index));

    const upButton = h("button", { type: "button" }, "↑");
    upButton.addEventListener("click", () => store.moveSongUp(index));
    const removeButton = h("button", { type: "button" }, "-");
    removeButton.addEventListener("click", () => store.removeFromPlaylist(index));
    const downButton = h("button", { type: "button" }, "↓");
    downButton.addEventListener("click", () => store.moveSongDown(index));

    const column = h("div", { className: "column" }, upButton, removeButton, downButton);
    const row = h("div", { className: "row" }, playButton, column);

    return h("li", {}, row);
}
