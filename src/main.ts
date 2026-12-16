import { buildMusicVideos, buildPlayer, buildPlaylist, buildSelector } from "./builder";
import { createEventBroker } from "./event";
import { parseSearchParam } from "./lib";
import { buildState, loadState } from "./state";
import type { SiteEvent } from "./types";

// create event broker
const broker = createEventBroker<SiteEvent>();

// load state (favorite)
const state = loadState();

// 状態を更新する購読は、描画する購読（build*）より先に登録する
buildState(state, broker);

// parse parameters from URL
const { filter, playlistId } = parseSearchParam(document.location.search);
broker.publish("selector_changed", { type: "filter", id: filter });

// build elements with event pub/sub
const { play } = buildPlayer(state, broker);
buildSelector(state, broker);
buildMusicVideos(state, broker);
buildPlaylist(state, play, broker);

// render music videos
broker.publish("update_songs", null);

// render playlists
broker.publish("update_playlist", null);

// play playlist if specified
if (playlistId !== null) {
    broker.publish("play_playlist", { playlistId });
}
