import { MusicCardList } from "./component/MusicCardList";
import { PlaylistCard } from "./component/PlaylistCard";
import { PlaylistItem } from "./component/PlaylistItem";
import { SelectorLabel } from "./component/SelectorLable";
import { UserPlaylistCard } from "./component/UserPlaylistCard";
import { UserPlaylistItem } from "./component/UserPlaylistItem";
import type { Id } from "./data";
import { filterKeys, playlistIds, songs } from "./data";
import type { PublishEvent, SubscribeEvent } from "./event";
import { buildSearchParam, findSong, getSingleElement } from "./lib";
import type { State } from "./state";
import { getPlayingSongs } from "./state";
import type { Action, Change } from "./types";
import { dirKeys, kindKeys } from "./types";
import { loadYouTubePlayer } from "./yt";

export function bindSelector(state: State, actPub: PublishEvent<Action>, doc: Document = document): void {
    const filter = getSingleElement<HTMLFieldSetElement>(".selector .filter", doc);
    const kind = getSingleElement<HTMLDivElement>(".selector .sort .kind", doc);
    const dir = getSingleElement<HTMLDivElement>(".selector .sort .dir", doc);
    const search = getSingleElement<HTMLInputElement>(".selector .sort .search .search-input", doc);

    filter.append(
        ...filterKeys.map((id) =>
            SelectorLabel({
                selector: { type: "filter", id },
                isChecked: state.selector.filter === id,
                actPub,
            }),
        ),
    );

    kind.append(
        ...kindKeys.map((id) =>
            SelectorLabel({
                selector: { type: "kind", id },
                isChecked: state.selector.kind === id,
                actPub,
            }),
        ),
    );

    dir.append(
        ...dirKeys.map((id) =>
            SelectorLabel({
                selector: { type: "dir", id },
                isChecked: state.selector.dir === id,
                actPub,
            }),
        ),
    );

    search.addEventListener("input", () => actPub("change_search", { text: search.value }));
}

export function bindMusicVideos(
    state: State,
    actPub: PublishEvent<Action>,
    chgSub: SubscribeEvent<Change>,
    doc: Document = document,
): void {
    const cardContainer = getSingleElement<HTMLUListElement>(".music-video-container", doc);

    const draw = () => {
        cardContainer.textContent = "";
        cardContainer.append(...MusicCardList({ songs, state, actPub }));
    };
    chgSub("selector_changed", draw);
    chgSub("search_changed", draw);
}

export function bindPlaylists(state: State, actPub: PublishEvent<Action>, chgSub: SubscribeEvent<Change>): void {
    const playlistContainer = getSingleElement<HTMLUListElement>(".playlist-container");

    chgSub("user_playlist_changed", () => {
        // add playlists
        playlistContainer.textContent = "";
        playlistContainer.append(...playlistIds.map((playlistId) => PlaylistCard({ playlistId, actPub })));
        const playlistCard = UserPlaylistCard({ playlist: state.userPlaylist, actPub });
        if (playlistCard !== null) {
            playlistContainer.append(playlistCard);
        }
    });
}

function bindPlayerPlaylist(state: State, actPub: PublishEvent<Action>, chgSub: SubscribeEvent<Change>): void {
    const playlistView = getSingleElement<HTMLUListElement>(".player .playlist");

    const draw = () => {
        const { songs } = getPlayingSongs(state);
        if (songs.length > 0) {
            playlistView.textContent = "";
            if (state.playerState.kind === "play" && state.playerState.source.kind === "user") {
                playlistView.append(...songs.map((id, index) => UserPlaylistItem({ index, id, actPub })));
            } else {
                playlistView.append(...songs.map((id, index) => PlaylistItem({ index, id, actPub })));
            }
        }
    };

    chgSub("player_changed", draw);
    chgSub("user_playlist_changed", draw);
}

function bindPlayerComment(state: State, chgSub: SubscribeEvent<Change>): void {
    const comment = getSingleElement<HTMLDivElement>(".player .comment");

    chgSub("player_changed", () => {
        const { songs, index } = getPlayingSongs(state);
        if (songs.length > 0) {
            comment.textContent = findSong(songs[index]).comment ?? "";
        }
    });
}

export function bindPlayer(state: State, actPub: PublishEvent<Action>, chgSub: SubscribeEvent<Change>): void {
    const player = getSingleElement<HTMLDivElement>(".player");
    const copyLink = getSingleElement<HTMLButtonElement>(".player .sidebar .copy-link");
    const playButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .play");
    const stopButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .stop");
    const nextButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .next");
    const prevButton = getSingleElement<HTMLButtonElement>(".player .video-area .control-bar .prev");

    const ytPlayer = loadYouTubePlayer("yt-iframe", actPub);
    const play = async (id: Id) => {
        const p = await ytPlayer;
        p.loadVideoById(id);
    };
    const pause = async () => (await ytPlayer).pauseVideo();
    const resume = async () => (await ytPlayer).playVideo();
    const stop = async () => (await ytPlayer).stopVideo();

    bindPlayerPlaylist(state, actPub, chgSub);
    bindPlayerComment(state, chgSub);

    // stop iframe player
    player.addEventListener("toggle", (e) => {
        if (e.newState === "closed") {
            actPub("close_player", null);
        }
    });

    copyLink.addEventListener("click", () => {
        actPub("copy_link", null);
    });

    playButton.addEventListener("click", () => actPub("push_play", null));
    stopButton.addEventListener("click", () => actPub("push_stop", null));
    nextButton.addEventListener("click", () => actPub("push_next", null));
    prevButton.addEventListener("click", () => actPub("push_prev", null));

    chgSub("player_changed", () => {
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
            case "pause":
                pause();
                break;
            case "resume":
                resume();
                break;
        }
    });
}

export function bindUrl(state: State, chgSub: SubscribeEvent<Change>): void {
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

    chgSub("selector_changed", draw);
    chgSub("player_changed", draw);
    chgSub("copied_to_clipboard", ({ param }) => {
        const p = `${document.location.origin}${document.location.pathname}${param}`;
        navigator.clipboard.writeText(p);
    });
}
