// https://osawa-naotaka.github.io/lulliecat-musics/ の楽曲データ

// "prog-metal" などのサブジャンルは、元サイトではタグ絞り込みボタンをコメントアウトしているが、楽曲には付いているため含めている
export const genreKey = [
    "rock",
    "anime",
    "heavy-metal",
    "prog-metal",
    "vtuber",
    "game",
    "pop",
    "melodic-hardcore",
] as const;
type BasicGenre = (typeof genreKey)[number];
export type Genre = BasicGenre | "recommended";

export const genreMap = {
    rock: "Rock",
    anime: "Anime",
    "heavy-metal": "Metal",
    "prog-metal": "Prog Metal",
    vtuber: "Vtuber",
    game: "Game",
    pop: "Pop",
    "melodic-hardcore": "Melodic Hardcore",
} as const satisfies Record<BasicGenre, string>;

// 絞り込みのフィルター（ジャンル + おすすめ・お気に入り・すべて）。この配列の順番で、絞り込みボタンが並ぶ
export const filterKeys = [...genreKey, "recommended", "favorite", "all"] as const;
export type Filter = (typeof filterKeys)[number];

type SongBase = {
    id: string;
    name: string;
    artist: string;
    thumbnail?: "sddefault" | "hqdefault";
    genres: Genre[];
};

// 配列の並び順が「追加順」（先頭が古い）になる
const songList = [
    {
        id: "kKOkybfh9bE",
        name: "平行線",
        artist: "さユり",
        genres: ["anime", "rock", "recommended"],
    },
    {
        id: "L72R8VFVNEY",
        name: "酸欠少女",
        artist: "さユり",
        genres: ["rock", "recommended"],
    },
    {
        id: "9LhUlEeeSF0",
        name: "来世で会おう",
        artist: "さユり",
        genres: ["rock", "anime", "recommended"],
    },
    {
        id: "M1ajQuujwKk",
        name: "それは小さな光のような",
        artist: "さユり",
        genres: ["rock", "anime", "recommended"],
    },
    {
        id: "PgRd17Qvji4",
        name: "アノニマス",
        artist: "さユり",
        genres: ["rock", "anime"],
    },
    {
        id: "0q6c0AKDKU4",
        name: "ミカヅキ",
        artist: "さユり",
        genres: ["rock", "anime"],
    },
    {
        id: "EzgE7CbTs3o",
        name: "航海の歌",
        artist: "さユり",
        genres: ["rock"],
    },
    {
        id: "PWbg7ShjOPk",
        name: "エイトビート・バーサーカー",
        artist: "岸田教団＆THE明星ロケッツ",
        genres: ["anime", "rock", "recommended"],
    },
    {
        id: "trrEWoMWSQg",
        name: "転生したら剣でした",
        artist: "岸田教団＆THE明星ロケッツ",
        genres: ["anime", "rock"],
    },
    {
        id: "Bds3FALcR7M",
        name: "All is One",
        artist: "Orphaned Land",
        genres: ["heavy-metal", "prog-metal", "recommended"],
    },
    {
        id: "AbCliCQnBUo",
        name: "Sapari",
        artist: "Orphaned Land",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "hurWzo01FpM",
        name: "Like Orpheus",
        artist: "Orphaned Land",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "4SZDVcNUiI0",
        name: "Architect of Fortune",
        artist: "Circus Maximus",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "SiH5FNKKcjQ",
        name: "At The Heart Of Wintervale",
        artist: "Twilight Force",
        genres: ["heavy-metal"],
    },
    {
        id: "LaTI4XF8PAY",
        name: "Twilight Force",
        artist: "Twilight Force",
        genres: ["heavy-metal"],
    },
    {
        id: "WM8bTdBs-cw",
        name: "One",
        artist: "Metallica",
        genres: ["heavy-metal"],
    },
    {
        id: "msuO_KuHwVY",
        name: "Shadows Flap Their Black Wings",
        artist: "In Vain",
        genres: ["heavy-metal", "prog-metal", "recommended"],
    },
    {
        id: "12kcpP-8jfM",
        name: "American Jesus",
        artist: "Bad Religion",
        thumbnail: "hqdefault",
        genres: ["melodic-hardcore"],
    },
    {
        id: "RGqA1lNXYhg",
        name: "New Dark Age",
        artist: "Bad Religion",
        thumbnail: "hqdefault",
        genres: ["melodic-hardcore", "recommended"],
    },
    {
        id: "n7-YIZhwvKI",
        name: "Reason",
        artist: "DGM",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "YjPZgtm3Dmk",
        name: "Trust",
        artist: "DGM",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "CbI79e5iZKs",
        name: "無情のスキャット",
        artist: "人間椅子",
        genres: ["heavy-metal"],
    },
    {
        id: "woGfOQ6Ze90",
        name: "Integral",
        artist: "Cynic",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "MM62wjLrgmA",
        name: "Schism",
        artist: "Tool",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "-_nQhGR0K8M",
        name: "Parabola",
        artist: "Tool",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "ZRtdQ81jPUQ",
        name: "アイドル",
        artist: "YOASOBI",
        genres: ["rock", "anime"],
    },
    {
        id: "Jj1_mfUzjOs",
        name: "UNDEAD",
        artist: "YOASOBI",
        genres: ["rock", "anime", "recommended"],
    },
    {
        id: "tEelcVZ4Q7Y",
        name: "UNDEAD (English Version)",
        artist: "YOASOBI",
        genres: ["rock", "anime", "recommended"],
    },
    {
        id: "3V9952osjnc",
        name: "シル・ヴ・プレジデント",
        artist: "P丸様。",
        genres: ["vtuber"],
    },
    {
        id: "q_I56SKoMGQ",
        name: "ダーリンダンス",
        artist: "湊あくあ×猫又おかゆ",
        genres: ["vtuber"],
    },
    {
        id: "_ZvxNcITgfo",
        name: "絶対闘争イデオロギー",
        artist: "貢献Girls",
        genres: ["game"],
    },
    {
        id: "9YkPC2fx_iQ",
        name: "イバラララバイ",
        artist: "パンナ",
        genres: ["game"],
    },
    {
        id: "Rkc4JfpowRQ",
        name: "輝く空の静寂には",
        artist: "Kalafina",
        genres: ["rock"],
    },
    {
        id: "YDLafQ-Rg-k",
        name: "雑踏、僕らの街",
        artist: "トゲナシトゲアリ",
        genres: ["rock", "anime"],
    },
    {
        id: "WIKKyrGGaDk",
        name: "花の塔",
        artist: "さユり",
        genres: ["rock", "anime"],
    },
    {
        id: "rjzC2BiY2WM",
        name: "暁のカレイドブラッド",
        artist: "岸田教団＆THE明星ロケッツ",
        genres: ["rock", "anime"],
    },
    {
        id: "XTdRNjuGE_k",
        name: "The Everlasting Guilty Crown",
        artist: "EGOIST",
        genres: ["rock", "anime"],
    },
    {
        id: "gatWgb_wnh4",
        name: "君色シグナル",
        artist: "春奈るな",
        genres: ["pop", "anime"],
    },
    {
        id: "aTvexNLRwHw",
        name: "アンインストール",
        artist: "石川智晶",
        genres: ["pop", "anime"],
    },
    {
        id: "guzvN9tiDd8",
        name: "空、星、海の夜",
        artist: "THE BACK HORN",
        genres: ["rock"],
    },
    {
        id: "QPdhZR_CIck",
        name: "戦う君よ",
        artist: "THE BACK HORN",
        genres: ["rock"],
    },
    {
        id: "yf_xwI865gg",
        name: "コバルトブルー",
        artist: "THE BACK HORN",
        genres: ["rock"],
    },
    {
        id: "T5vVKFfrgkk",
        name: "紅蓮",
        artist: "DOES",
        genres: ["rock", "anime"],
    },
    {
        id: "NO-Aq2b3Fjc",
        name: "曇天",
        artist: "DOES",
        genres: ["rock", "anime"],
    },
    {
        id: "3hblnJc3Nn0",
        name: "KNOW KNOW KNOW",
        artist: "DOES",
        genres: ["rock", "anime"],
    },
    {
        id: "pA2Xw4C7gcw",
        name: "Wanderland",
        artist: "9mm Parabellum Bullet",
        genres: ["anime", "rock"],
    },
    {
        id: "BgE_MccITtU",
        name: "キャンドルの灯を",
        artist: "9mm Parabellum Bullet",
        genres: ["rock"],
    },
    {
        id: "X6AzbA6U4N8",
        name: "Cold Edge",
        artist: "9mm Parabellum Bullet",
        genres: ["rock"],
    },
    {
        id: "kmawA9Jns14",
        name: "Supernova",
        artist: "9mm Parabellum Bullet",
        genres: ["rock"],
    },
    {
        id: "oYN2C2ppGc0",
        name: "dead start",
        artist: "COCK ROACH",
        thumbnail: "hqdefault",
        genres: ["rock"],
    },
    {
        id: "cKOlWLswxuM",
        name: "新進化論エレクトロニカルパレーダー",
        artist: "COCK ROACH",
        genres: ["rock"],
    },
    {
        id: "GhMamN_DBO4",
        name: "天下五剣",
        artist: "HAGANE",
        genres: ["heavy-metal", "recommended"],
    },
    {
        id: "fuFbQ-Mewfw",
        name: "お先に失礼します。",
        artist: "花冷え。",
        genres: ["heavy-metal"],
    },
    {
        id: "_EeYxtAeaX4",
        name: "Astral Dogma",
        artist: "妖精帝國",
        genres: ["heavy-metal"],
    },
    {
        id: "Hx3U9072f38",
        name: "ROSE HIP-BULLET",
        artist: "GRANRODEO",
        genres: ["heavy-metal"],
    },
    {
        id: "z4eS1TS0J2Y",
        name: "Paradise Lost",
        artist: "茅原実里",
        genres: ["rock", "anime"],
    },
    {
        id: "ZGGwnnz0f-I",
        name: "吹雪",
        artist: "西沢幸奏",
        genres: ["rock", "anime"],
    },
    {
        id: "iyw6-KVmgow",
        name: "月光",
        artist: "鬼束ちひろ",
        genres: ["pop"],
    },
    {
        id: "PQ3N4MDR_og",
        name: "孤高之魂魄",
        artist: "いとうかなこ",
        genres: ["pop", "game"],
    },
    {
        id: "GZ20puHx92A",
        name: "後ろに歩くように俺はできていない",
        artist: "SION",
        genres: ["rock"],
    },
    {
        id: "Vs5NViM8TSY",
        name: "八月、某、月明かり",
        artist: "ヨルシカ",
        genres: ["rock", "recommended"],
    },
    {
        id: "9lVPAWLWtWc",
        name: "花に亡霊",
        artist: "ヨルシカ",
        genres: ["rock"],
    },
    {
        id: "KTZ-y85Erus",
        name: "だから僕は音楽を辞めた",
        artist: "ヨルシカ",
        genres: ["rock"],
    },
    {
        id: "fCNciU0b0ns",
        name: "【おちゃめ機能】しぐまのが吹っ切れた",
        artist: "しぐまの",
        genres: ["vtuber"],
    },
    {
        id: "nBYM6Z9NMMg",
        name: "Divide & Conquer",
        artist: "Michael Romeo",
        genres: ["heavy-metal"],
    },
    {
        id: "lDK9QqIzhwk",
        name: "Livin' On A Prayer",
        artist: "Bon Jovi",
        genres: ["rock"],
    },
    {
        id: "wp3uuq-jfa8",
        name: "Boy",
        artist: "THE ALFEE",
        genres: ["rock"],
    },
    {
        id: "Lw5o2pSrVbQ",
        name: "オリオンをなぞる",
        artist: "UNISON SQUARE GARDEN",
        genres: ["rock", "anime"],
    },
    {
        id: "ERLEeGVWYxg",
        name: "シュガーソングとビターステップ",
        artist: "UNISON SQUARE GARDEN",
        genres: ["rock", "anime"],
    },
    {
        id: "_4BLiOP1aaY",
        name: "Ray",
        artist: "BUMP OF CHICKEN",
        genres: ["rock", "anime"],
    },
    {
        id: "2N4tXf3Ensw",
        name: "Blind and Frozen",
        artist: "BEAST IN BLACK",
        genres: ["rock"],
    },
    {
        id: "7TpSiqDD8k4",
        name: "神一重",
        artist: "LAST ALLIANCE",
        genres: ["rock"],
    },
    {
        id: "RwWhVuFZ4Eg",
        name: "シンデレラケージ",
        artist: "岸田教団＆THE明星ロケッツ",
        genres: ["rock"],
    },
    {
        id: "odrH8ShNi0A",
        name: "Don't Cry",
        artist: "Asia",
        genres: ["rock"],
    },
    {
        id: "iywaBOMvYLI",
        name: "Toxicity",
        artist: "System of a Down",
        genres: ["heavy-metal"],
    },
    {
        id: "zUzd9KyIDrM",
        name: "B.Y.O.B.",
        artist: "System of a Down",
        genres: ["heavy-metal"],
    },
    {
        id: "CSvFpBOe8eY",
        name: "Chop Suey!",
        artist: "System of a Down",
        genres: ["heavy-metal"],
    },
    {
        id: "5vBGOrI6yBk",
        name: "Sugar",
        artist: "System of a Down",
        genres: ["heavy-metal"],
    },
    {
        id: "LoheCz4t2xc",
        name: "Hypnotize",
        artist: "System of a Down",
        genres: ["heavy-metal"],
    },
    {
        id: "7VYcZIcO-kI",
        name: "畢生よ Live Version",
        artist: "花譜",
        genres: ["rock", "vtuber"],
    },
    {
        id: "LU7eA3KpnRE",
        name: "不可解 -Filmed by Observers-",
        artist: "花譜",
        genres: ["rock", "vtuber"],
    },
    {
        id: "bmptCjSFEfg",
        name: "危ノーマル",
        artist: "花譜",
        genres: ["rock", "vtuber"],
    },
    {
        id: "v9uRKXJeYfI",
        name: "畢生よ",
        artist: "花譜",
        genres: ["rock", "vtuber"],
    },
    {
        id: "Soy4jGPHr3g",
        name: "テトリス",
        artist: "柊マグネタイト",
        genres: ["pop"],
    },
    {
        id: "vK1CzLBEAkA",
        name: "代替嬉々",
        artist: "花譜",
        genres: ["rock"],
    },
] as const satisfies SongBase[];

// 登録されている曲のidだけを許す型（"kKOkybfh9bE" | "L72R8VFVNEY" | ...）
export type Id = (typeof songList)[number]["id"];

export type Song = SongBase & { id: Id };

export const songs: readonly Song[] = songList;

export const playlistIds = ["sayuri"] as const;
export type PlaylistId = (typeof playlistIds)[number];

export type Playlist = {
    name: string;
    songs: Id[];
};

export const playlists = {
    sayuri: {
        name: "さユり",
        songs: [
            "kKOkybfh9bE",
            "L72R8VFVNEY",
            "9LhUlEeeSF0",
            "M1ajQuujwKk",
            "PgRd17Qvji4",
            "0q6c0AKDKU4",
            "EzgE7CbTs3o",
        ],
    },
} as const satisfies Record<PlaylistId, Playlist>;
