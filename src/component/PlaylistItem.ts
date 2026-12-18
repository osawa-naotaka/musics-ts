import type { Id } from "../data";
import type { PublishEvent } from "../event";
import { findSong, h } from "../lib";
import type { Action } from "../types";

export type PlaylistItemOpt = {
    index: number;
    id: Id;
    actPub: PublishEvent<Action>;
};

export function PlaylistItem({ index, id, actPub }: PlaylistItemOpt): HTMLLIElement {
    const song = findSong(id);

    const button = h(
        "button",
        { type: "button", className: "song-name" },
        h("div", {}, song.name),
        h("div", {}, song.artist),
    );
    button.addEventListener("click", () => actPub("play_index", { index }));

    return h("li", {}, button);
}
