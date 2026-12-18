import type { Id } from "../data";
import type { PublishEvent } from "../event";
import { findSong, h } from "../lib";
import type { Action } from "../types";

export type UserPlaylistItemOpt = {
    index: number;
    id: Id;
    actPub: PublishEvent<Action>;
};

export function UserPlaylistItem({ index, id, actPub }: UserPlaylistItemOpt): HTMLLIElement {
    const song = findSong(id);

    const playButton = h(
        "button",
        { type: "button", className: "song-name" },
        h("div", {}, song.name),
        h("div", {}, song.artist),
    );
    playButton.addEventListener("click", () => actPub("play_index", { index }));

    const upButton = h("button", { type: "button" }, "↑");
    upButton.addEventListener("click", () => actPub("move_song_up", { index }));
    const removeButton = h("button", { type: "button" }, "-");
    removeButton.addEventListener("click", () => actPub("remove_from_playlist", { index }));
    const downButton = h("button", { type: "button" }, "↓");
    downButton.addEventListener("click", () => actPub("move_song_down", { index }));

    const column = h("div", { className: "column" }, upButton, removeButton, downButton);
    const row = h("div", { className: "row" }, playButton, column);

    return h("li", {}, row);
}
