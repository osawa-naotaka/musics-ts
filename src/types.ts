import { type Filter, genreMap, type Id, type PlaylistId } from "./data";

// 並び替えなど、ロケール依存の比較で使う言語
export const locale = "ja";

export type SiteEvent = {
    selector_changed: SelectorChange;
    search_changed: { text: string };
    add_favorite: { id: Id };
    remove_favorite: { id: Id };
    add_to_playlist: { id: Id };
    remove_from_playlist: { index: number };
    move_up_in_playlist: { index: number };
    move_down_in_playlist: { index: number };
    play_single: { id: Id };
    play_playlist: { playlistId: PlaylistId };
    play_userplaylist: null;
    play_ended: null;
    play_index: { index: number };
    close_player: null;
    player_closed: null;
    update_songs: null;
    update_playlist: null;
};

export const selectorName = {
    kind: {
        added: "追加順",
        name: "曲名",
        artist: "作者",
    },
    dir: {
        asc: "昇順",
        desc: "降順",
    },
    filter: {
        ...genreMap,
        recommended: "おすすめ",
        favorite: "お気に入り",
        all: "すべて",
    } satisfies Record<Filter, string>,
} as const;

type SelectorName = typeof selectorName;

// "kind" | "dir" | "filter"
export type SelectorType = keyof SelectorName;

// { kind: "added" | "name" | "artist"; dir: "asc" | "desc"; filter: ... }
// keyof は string | number | symbol になりうるので、& string で文字列に限定する
export type SelectorSet = {
    [K in SelectorType]: keyof SelectorName[K] & string;
};

// selectorName を「どの K についても SelectorSet[K] から文字列を引ける表」として見た型。
// ジェネリクスの K のままでも selectorLabel[K][SelectorSet[K]] が string になる。
export const selectorLabel: { [K in SelectorType]: Record<SelectorSet[K], string> } = selectorName;

// どのセレクタが、どの値に変わったか。{ type: "filter"; id: Filter } | { type: "kind"; id: ... } | ... という判別可能ユニオン型になる
export type SelectorChange = { [K in SelectorType]: { type: K; id: SelectorSet[K] } }[SelectorType];
