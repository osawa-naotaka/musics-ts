import { bindMusicVideos, bindPlayer, bindPlaylists, bindSelector, bindUrl } from "./binder";
import { createEventBroker } from "./event";
import { parseSearchParam } from "./lib";
import { buildState, loadState } from "./state";
import type { Action, Change } from "./types";

// create event broker
const { publish: actPub, subscribe: actSub } = createEventBroker<Action>();
const { publish: chgPub, subscribe: chgSub } = createEventBroker<Change>();

// load state (favorite)
const state = loadState();

const { filter, playlistId, importedPlaylist } = parseSearchParam(document.location.search);
state.selector.filter = filter;

buildState(state, actSub, chgPub);

bindUrl(state, chgSub);
bindSelector(state, actPub);
bindMusicVideos(state, actPub, chgSub);
bindPlaylists(state, actPub, chgSub);
bindPlayer(state, actPub, chgSub);

chgPub("selector_changed", null);
chgPub("user_playlist_changed", null);
if (playlistId !== undefined) {
    actPub("play_playlist", { playlistId });
} else if (importedPlaylist !== undefined) {
    actPub("play_imported_playlist", { importedPlaylist });
}
