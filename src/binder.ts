import { MusicCardList } from "./component/MusicCardList";
import { PlaylistCard } from "./component/PlaylistCard";
import { PlaylistItem } from "./component/PlaylistItem";
import { SelectorLabel } from "./component/SelectorLable";
import { UserPlaylistCard } from "./component/UserPlaylistCard";
import { UserPlaylistItem } from "./component/UserPlaylistItem";
import type { Id } from "./data";
import { filterKeys, playlistIds, songs } from "./data";
import { buildSearchParam, findSong, getSingleElement } from "./lib";
import type { Store } from "./Store";
import type { ReadonlyState } from "./state";
import { getPlayingSongs } from "./state";
import { dirKeys, kindKeys } from "./types";
import { loadYouTubePlayer } from "./yt";

export function bindSelector(store: Store, doc: Document = document): void {
    const state = store.state;
    const filter = getSingleElement<HTMLFieldSetElement>(".selector .filter", doc);
    const kind = getSingleElement<HTMLDivElement>(".selector .sort .kind", doc);
    const dir = getSingleElement<HTMLDivElement>(".selector .sort .dir", doc);
    const search = getSingleElement<HTMLInputElement>(".selector .sort .search .search-input", doc);

    filter.append(
        ...filterKeys.map((id) =>
            SelectorLabel({
                selector: { type: "filter", id },
                isChecked: state.selector.filter === id,
                store,
            }),
        ),
    );

    kind.append(
        ...kindKeys.map((id) =>
            SelectorLabel({
                selector: { type: "kind", id },
                isChecked: state.selector.kind === id,
                store,
            }),
        ),
    );

    dir.append(
        ...dirKeys.map((id) =>
            SelectorLabel({
                selector: { type: "dir", id },
                isChecked: state.selector.dir === id,
                store,
            }),
        ),
    );

    search.addEventListener("input", () => store.changeSearch(search.value));
}

export function bindMusicVideos(store: Store, doc: Document = document): void {
    const cardContainer = getSingleElement<HTMLUListElement>(".music-video-container", doc);

    const draw = () => {
        cardContainer.textContent = "";
        cardContainer.append(...MusicCardList({ songs, store }));
    };
    store.subscribe("selector_changed", draw);
    store.subscribe("search_changed", draw);
    draw();
}

export function bindPlaylists(store: Store): void {
    const state = store.state;
    const playlistContainer = getSingleElement<HTMLUListElement>(".playlist-container");

    const draw = () => {
        playlistContainer.textContent = "";
        playlistContainer.append(...playlistIds.map((playlistId) => PlaylistCard({ playlistId, store })));
        const playlistCard = UserPlaylistCard({ playlist: state.userPlaylist, store });
        if (playlistCard !== null) {
            playlistContainer.append(playlistCard);
        }
    };
    store.subscribe("user_playlist_changed", draw);
    draw();
}

function bindPlayerPlaylist(state: ReadonlyState, store: Store): void {
    const playlistView = getSingleElement<HTMLUListElement>(".player .playlist");

    const draw = () => {
        const { songs } = getPlayingSongs(state);
        if (songs.length > 0) {
            playlistView.textContent = "";
            if (state.playerState.kind === "play" && state.playerState.source.kind === "user") {
                playlistView.append(...songs.map((id, index) => UserPlaylistItem({ index, id, store })));
            } else {
                playlistView.append(
                    ...songs.map((id, index) => PlaylistItem({ index, id, favorite: state.favorite, store })),
                );
            }
        }
    };

    store.subscribe("player_changed", draw);
    store.subscribe("user_playlist_changed", draw);
}

function bindPlayerComment(state: ReadonlyState, store: Store): void {
    const comment = getSingleElement<HTMLDivElement>(".player .comment");

    store.subscribe("player_changed", () => {
        const { songs, index } = getPlayingSongs(state);
        if (songs.length > 0) {
            comment.textContent = findSong(songs[index]).comment ?? "";
        }
    });
}

export function bindPlayer(store: Store): void {
    const state = store.state;
    const player = getSingleElement<HTMLDivElement>(".player");
    const copyLink = getSingleElement<HTMLButtonElement>(".player .sidebar .copy-link");
    const playButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .play");
    const pauseButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .pause");
    const nextButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .next");
    const prevButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .prev");

    const ytPlayer = loadYouTubePlayer("yt-iframe", () => store.onSongEnded());
    const play = async (id: Id) => {
        const p = await ytPlayer;
        p.loadVideoById(id);
    };
    const pause = async () => (await ytPlayer).pauseVideo();
    const resume = async () => (await ytPlayer).playVideo();
    const stop = async () => (await ytPlayer).stopVideo();

    bindPlayerPlaylist(state, store);
    bindPlayerComment(state, store);

    // stop iframe player
    player.addEventListener("toggle", (e) => {
        if (e.newState === "closed") {
            store.closePlayer();
        }
    });

    copyLink.addEventListener("click", () => {
        const param = store.getShareParam();
        if (param === undefined) return;
        const p = `${document.location.origin}${document.location.pathname}${param}`;
        navigator.clipboard.writeText(p);
    });

    playButton.addEventListener("click", () => resume());
    pauseButton.addEventListener("click", () => pause());
    nextButton.addEventListener("click", () => store.pushNext());
    prevButton.addEventListener("click", () => store.pushPrev());

    store.subscribe("player_changed", () => {
        switch (state.playerState.kind) {
            case "stop":
                player.hidePopover();
                stop();
                break;
            case "play":
                player.showPopover();
                {
                    const { songs, index } = getPlayingSongs(state);
                    if (songs.length > 0) {
                        play(songs[index]);
                    }
                }
                break;
        }
    });
}

export function bindUrl(store: Store): void {
    const state = store.state;
    const draw = () => {
        const st = state.playerState;
        let param = buildSearchParam({ filter: state.selector.filter });
        if (st.kind === "play") {
            switch (st.source.kind) {
                case "preset":
                    param = buildSearchParam({ playlistId: st.source.playlistId });
                    break;
                case "import":
                    param = buildSearchParam({ userPlaylist: state.importedPlaylist });
                    break;
                default:
                    break;
            }
        }

        const p = `${document.location.pathname}${param}`;
        history.replaceState("", "", p);
    };

    store.subscribe("selector_changed", draw);
    store.subscribe("player_changed", draw);
    draw();
}
