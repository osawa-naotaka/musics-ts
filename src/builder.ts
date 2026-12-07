import type { Id, PlaylistId, Song } from "./data";
import { filterKeys, playlistIds, playlists, songs } from "./data";
import type { EventBroker } from "./event";
import { buildSearchParam, findSong, getSingleElement, h } from "./lib";
import type { State } from "./state";
import type { SelectorSet, SelectorType, SiteEvent } from "./types";
import { locale, selectorLabel } from "./types";
import { loadYouTubePlayer } from "./yt";

type CreateSelectorLabelOpt<T extends SelectorType> = {
    type: T;
    id: SelectorSet[T];
    isChecked?: boolean;
    onSelect: (id: SelectorSet[T]) => void;
};

function createSelectorLabel<T extends SelectorType>(opt: CreateSelectorLabelOpt<T>): HTMLLabelElement {
    const input = h("input", { type: "radio", name: opt.type, id: opt.id, checked: opt.isChecked === true });
    input.addEventListener("change", () => {
        opt.onSelect(opt.id);
    });

    const span = h("span", {}, selectorLabel[opt.type][opt.id]);
    const label = h("label", {}, input, span);

    return label;
}

type CreateMusicCardOpt = {
    favorite: Set<Id>;
    broker: EventBroker<SiteEvent>;
};

function createMusicCard(song: Song, opt: CreateMusicCardOpt): HTMLLIElement {
    const img = h("img", {
        src: `https://img.youtube.com/vi/${song.id}/${song.thumbnail ?? "sddefault"}.jpg`,
        alt: `${song.name}の動画を再生`,
    });
    const button = h("button", { type: "button" }, img);
    button.addEventListener("click", () => opt.broker.publish("play_single", { id: song.id }));

    const checkbox = h("input", { className: "favorite", type: "checkbox", checked: opt.favorite.has(song.id) });
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            opt.broker.publish("add_favorite", { id: song.id });
        } else {
            opt.broker.publish("remove_favorite", { id: song.id });
        }
    });
    const fav = h(
        "fieldset",
        { className: "favorite" },
        h("legend", {}, "お気に入り"),
        h("label", {}, checkbox, h("span")),
    );

    const songName = h("span", { className: "song" }, song.name);
    const artist = h("span", { className: "artist" }, song.artist);

    const figcaption = h("figcaption", {}, fav, songName, artist);
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}

type CreatePlaylistCardOpt = {
    broker: EventBroker<SiteEvent>;
};

function createPlaylistCard(playlistId: PlaylistId, opt: CreatePlaylistCardOpt): HTMLLIElement {
    const playlist = playlists[playlistId];
    const firstSong = findSong(playlist.songs[0]);

    const img = h("img", {
        src: `https://img.youtube.com/vi/${firstSong.id}/${firstSong.thumbnail ?? "sddefault"}.jpg`,
        alt: `プレイリスト ${playlist.name}`,
    });
    const button = h("button", { type: "button" }, img);
    button.addEventListener("click", () => opt.broker.publish("play_playlist", { playlistId }));

    const figcaption = h("figcaption", {}, playlist.name);
    const li = h("li", { className: "card" }, h("figure", {}, button, figcaption));

    return li;
}

type SetMusicCardsOpt = {
    state: State;
    broker: EventBroker<SiteEvent>;
};

function createSelectedMusicCards(songs: readonly Song[], opt: SetMusicCardsOpt): HTMLLIElement[] {
    const filter = opt.state.selector.filter;
    const listed =
        filter === "all"
            ? songs
            : filter === "favorite"
              ? songs.filter((x) => opt.state.favorite.has(x.id))
              : songs.filter((x) => x.genres.includes(filter));

    let sorted: readonly Song[] = [];
    switch (opt.state.selector.kind) {
        case "added":
            if (opt.state.selector.dir === "asc") {
                sorted = listed;
            } else {
                sorted = listed.toReversed();
            }
            break;
        case "name":
            if (opt.state.selector.dir === "asc") {
                sorted = listed.toSorted((a, b) => a.name.localeCompare(b.name, locale));
            } else {
                sorted = listed.toSorted((a, b) => b.name.localeCompare(a.name, locale));
            }
            break;
        case "artist":
            if (opt.state.selector.dir === "asc") {
                sorted = listed.toSorted((a, b) => a.artist.localeCompare(b.artist, locale));
            } else {
                sorted = listed.toSorted((a, b) => b.artist.localeCompare(a.artist, locale));
            }
            break;
    }

    // 空白（全角を含む）で区切った語が、すべて曲名かアーティスト名に含まれる曲だけを残す
    const searchStrs = opt.state.search.trim().toLowerCase().split(/\s+/);
    const searched = sorted.filter((s) =>
        searchStrs.every((x) => s.artist.toLowerCase().includes(x) || s.name.toLowerCase().includes(x)),
    );

    return searched.map((x) => createMusicCard(x, { favorite: opt.state.favorite, broker: opt.broker }));
}

function createPlaylistItem(index: number, id: Id, broker: EventBroker<SiteEvent>): HTMLLIElement {
    const song = findSong(id);

    const button = h("button", {}, h("div", {}, song.name), h("div", {}, song.artist));
    button.addEventListener("click", () => broker.publish("play_index", { index }));

    return h("li", {}, button);
}

export function buildSelector(state: State, broker: EventBroker<SiteEvent>, doc: Document = document): void {
    const musicFilters = getSingleElement<HTMLFieldSetElement>(".music-filters", doc);
    const kind = getSingleElement<HTMLDivElement>(".kind", doc);
    const dir = getSingleElement<HTMLDivElement>(".dir", doc);
    const search = getSingleElement<HTMLInputElement>("#search", doc);

    musicFilters.append(
        ...filterKeys.map((id) =>
            createSelectorLabel({
                type: "filter",
                id,
                isChecked: state.selector.filter === id,
                onSelect: (id) => broker.publish("selector_changed", { type: "filter", id }),
            }),
        ),
    );

    kind.append(
        ...(["added", "name", "artist"] as const).map((id) =>
            createSelectorLabel({
                type: "kind",
                id,
                isChecked: state.selector.kind === id,
                onSelect: (id) => broker.publish("selector_changed", { type: "kind", id }),
            }),
        ),
    );

    dir.append(
        ...(["asc", "desc"] as const).map((id) =>
            createSelectorLabel({
                type: "dir",
                id,
                isChecked: state.selector.dir === id,
                onSelect: (id) => broker.publish("selector_changed", { type: "dir", id }),
            }),
        ),
    );

    search.addEventListener("input", () => {
        broker.publish("search_changed", { text: search.value });
    });
}

export function buildMusicVideos(state: State, broker: EventBroker<SiteEvent>, doc: Document = document): void {
    const cardContainer = getSingleElement<HTMLUListElement>(".card-container", doc);
    broker.subscribe("update_songs", () => {
        const p = `${document.location.pathname}${buildSearchParam({ filter: state.selector.filter, playlistId: null })}`;
        history.replaceState("", "", p);

        cardContainer.textContent = "";
        cardContainer.append(...createSelectedMusicCards(songs, { state, broker }));
    });
}

export function buildPlaylist(state: State, play: (id: Id) => void, broker: EventBroker<SiteEvent>): void {
    const playlistContainer = getSingleElement<HTMLUListElement>(".playlist-container");
    const player = getSingleElement<HTMLDivElement>("#player");
    const playlistView = getSingleElement<HTMLUListElement>(".player .playlist");

    // add playlists
    playlistContainer.append(...playlistIds.map((x) => createPlaylistCard(x, { broker })));

    // 現在の状態（videoState）が指す曲を再生する。停止中なら何もしない
    const playCurrent = () => {
        const video = state.videoState;
        if (video.type === "single") {
            play(video.id);
        } else if (video.type === "playlist") {
            const id = playlists[video.id].songs[video.index];
            if (id !== undefined) {
                play(id);
            }
        }
    };

    broker.subscribe("play_playlist", (packet) => {
        const playlist = playlists[packet.playlistId];

        playlistView.textContent = "";
        playlistView.append(...playlist.songs.map((x, i) => createPlaylistItem(i, x, broker)));
        const p = `${document.location.pathname}${buildSearchParam({ filter: null, playlistId: packet.playlistId })}`;
        history.replaceState("", "", p);

        player.showPopover();
        playCurrent();
    });

    broker.subscribe("play_index", () => {
        playCurrent();
    });

    broker.subscribe("play_ended", () => {
        if (state.videoState.type === "stop") {
            player.hidePopover();
        } else {
            playCurrent();
        }
    });
}

export type BuildPlayerResult = {
    ytPlayer: Promise<YT.Player>;
    play: (id: Id) => void;
};

export function buildPlayer(state: State, broker: EventBroker<SiteEvent>): BuildPlayerResult {
    const player = getSingleElement<HTMLDivElement>("#player");
    const playlistView = getSingleElement<HTMLUListElement>(".player .playlist");
    const ytPlayer = loadYouTubePlayer("yt-iframe", broker);
    const play = async (id: Id) => (await ytPlayer).loadVideoById(id);

    // stop iframe player
    player.addEventListener("toggle", async (e) => {
        if (e.newState === "closed") {
            (await ytPlayer).stopVideo();
            broker.publish("player_closed", null);
            // プレイリスト再生で変えたURLを、現在のジャンル選択状態に戻す
            const p = `${document.location.pathname}${buildSearchParam({ filter: state.selector.filter, playlistId: null })}`;
            history.replaceState("", "", p);
        }
    });

    broker.subscribe("play_single", (packet) => {
        playlistView.textContent = "";
        const song = findSong(packet.id);

        // クリックすると、この曲を最初から再生し直す
        const singleButton = h("button", { type: "button" }, h("div", {}, song.name), h("div", {}, song.artist));
        singleButton.addEventListener("click", () => play(packet.id));

        playlistView.appendChild(h("li", {}, singleButton));

        player.showPopover();
        play(packet.id);
    });

    return { ytPlayer, play };
}
