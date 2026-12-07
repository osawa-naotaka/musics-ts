export const genreKey = ["town", "railroad", "landscape", "weather"] as const;
type BasicGenre = (typeof genreKey)[number];
export type Genre = BasicGenre | "recommended";

export const genreMap = {
    town: "街",
    railroad: "鉄道",
    landscape: "風景",
    weather: "天気",
} as const satisfies Record<BasicGenre, string>;

export type Tag = "all" | "favorite" | Genre;

export type Song = {
    id: string;
    name: string;
    artist: string;
    thumbnail?: "sddefault" | "hqdefault";
    genres: Genre[];
};

export const songs = [
    {
        id: "xUya9uSFwvs",
        name: "夜の街イメージ (CC BY)",
        artist: "shoot japan",
        genres: ["town"],
    },
    {
        id: "nXuG6pE6Xa4",
        name: "東京新宿 夜の風景 (CC BY)",
        artist: "shoot japan",
        genres: ["town"],
    },
    {
        id: "jZI_0C-5U8Q",
        name: "ローカル線の車窓動画 (CC BY)",
        artist: "shoot japan",
        genres: ["railroad", "recommended"],
    },
    {
        id: "kHyVKWzV22w",
        name: "雪の日の車窓動画 (CC BY)",
        artist: "shoot japan",
        thumbnail: "hqdefault",
        genres: ["railroad"],
    },
    {
        id: "7IzaQMPWBD4",
        name: "日本の風景 長野県松本市 (CC BY)",
        artist: "shoot japan",
        genres: ["landscape", "town", "recommended"],
    },
    {
        id: "l-EkoUzqqrk",
        name: "東京スカイツリー 夕方から夜へ (CC BY)",
        artist: "shoot japan",
        genres: ["landscape"],
    },
    {
        id: "7PLMpry7x60",
        name: "長尾峠から箱根 芦ノ湖が見える絶景パノラマ風景 (CC BY)",
        artist: "shoot japan",
        genres: ["landscape", "recommended"],
    },
    {
        id: "jiOUus2rkcA",
        name: "雨 (CC BY)",
        artist: "shoot japan",
        genres: ["weather"],
    },
    {
        id: "_ixZMVAa-zo",
        name: "桜 (CC BY)",
        artist: "shoot japan",
        genres: ["landscape"],
    },
] as const satisfies Song[];

export type Id = Song["id"];

export type Playlist = {
    name: string;
    songs: (typeof songs)[number]["id"][];
};

export const playlists: Playlist[] = [
    {
        name: "サンプル",
        songs: ["xUya9uSFwvs", "nXuG6pE6Xa4", "7IzaQMPWBD4"],
    },
];
