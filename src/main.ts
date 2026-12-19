import { bindMusicVideos, bindPlayer, bindPlaylists, bindSelector, bindUrl } from "./binder";
import { filterKeys, playlists, songs } from "./data";
import { Store } from "./Store";

const store = new Store(songs, playlists, filterKeys);
const { filter, playlistId, importedPlaylist } = store.parseSearchParam(document.location.search);
store.filter = filter;

bindUrl(store);
bindSelector(store);
bindMusicVideos(songs, store);
bindPlaylists(playlists, store);
bindPlayer(store);

if (playlistId !== undefined) {
    store.playPlaylist(playlistId);
} else if (importedPlaylist !== undefined) {
    store.playImportedPlaylist(importedPlaylist);
}
