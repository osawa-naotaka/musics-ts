import { type Filter, genreMap } from "./data";

// 並び替えなど、ロケール依存の比較で使う言語
export const locale = "ja";

export const kindKeys = ["added", "name", "artist"] as const;
export type Kind = (typeof kindKeys)[number];

export const dirKeys = ["asc", "desc"] as const;
export type Dir = (typeof dirKeys)[number];

export const selectorName = {
    kind: {
        added: "追加順",
        name: "曲名",
        artist: "作者",
    } satisfies Record<Kind, string>,
    dir: {
        asc: "昇順",
        desc: "降順",
    } satisfies Record<Dir, string>,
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

export function getSelectorLabel(selector: SelectorChange): string {
    switch (selector.type) {
        case "filter":
            return selectorLabel.filter[selector.id];
        case "kind":
            return selectorLabel.kind[selector.id];
        case "dir":
            return selectorLabel.dir[selector.id];
    }
}
