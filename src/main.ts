import { bindMusicVideos, bindPlayer, bindPlaylists, bindSelector, bindUrl } from "./binder";
import { parseSearchParam } from "./lib";
import { Store } from "./Store";

const { filter, playlistId, importedPlaylist } = parseSearchParam(document.location.search);
const store = new Store(filter);

bindUrl(store);
bindSelector(store);
bindMusicVideos(store);
bindPlaylists(store);
bindPlayer(store);

if (playlistId !== undefined) {
    store.playPlaylist(playlistId);
} else if (importedPlaylist !== undefined) {
    store.playImportedPlaylist(importedPlaylist);
}
