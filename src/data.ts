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
    comment?: string;
};

// 配列の並び順が「追加順」（先頭が古い）になる
const songList = [
    {
        id: "kKOkybfh9bE",
        name: "平行線",
        artist: "さユり",
        genres: ["anime", "pop"],
    },
    {
        id: "L72R8VFVNEY",
        name: "酸欠少女",
        artist: "さユり",
        genres: ["pop"],
    },
    {
        id: "9LhUlEeeSF0",
        name: "来世で会おう",
        artist: "さユり",
        genres: ["pop", "anime", "recommended"],
        comment: "Keyの新作ゲームのED曲です、と言っても通じそうかも？サビがエモすぎて号泣します。",
    },
    {
        id: "M1ajQuujwKk",
        name: "それは小さな光のような",
        artist: "さユり",
        genres: ["pop", "anime"],
    },
    {
        id: "PgRd17Qvji4",
        name: "アノニマス",
        artist: "さユり",
        genres: ["pop", "anime"],
    },
    {
        id: "0q6c0AKDKU4",
        name: "ミカヅキ",
        artist: "さユり",
        genres: ["pop", "anime"],
    },
    {
        id: "EzgE7CbTs3o",
        name: "航海の歌",
        artist: "さユり",
        genres: ["pop"],
    },
    {
        id: "PWbg7ShjOPk",
        name: "エイトビート・バーサーカー",
        artist: "岸田教団＆THE明星ロケッツ",
        genres: ["anime", "rock", "recommended"],
        comment: "岸田教団はわりと好き嫌いがあるんだけど、これは完全にヒット。PVもかわいくて良い。",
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
        genres: ["heavy-metal", "prog-metal"],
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
        genres: ["heavy-metal", "prog-metal"],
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
        comment:
            "ちょっと全盛期よりはまったり気味なんだけど、それでも彼らなりのうらぶれたメロディが強烈でとても良い。メロコアはあんま聞かないんだけど、彼らは特別かな。",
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
        genres: ["pop", "anime"],
    },
    {
        id: "Jj1_mfUzjOs",
        name: "UNDEAD",
        artist: "YOASOBI",
        genres: ["pop", "anime", "recommended"],
        comment:
            "YOASOBIはよく知らなかったりするんだけど、この曲は本当に大好きになりました。英語版と両方好きかも。シャフト的なPVも良いよね。アンデット！",
    },
    {
        id: "tEelcVZ4Q7Y",
        name: "UNDEAD (English Version)",
        artist: "YOASOBI",
        genres: ["pop", "anime"],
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
        genres: ["pop"],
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
        genres: ["pop", "anime"],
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
        genres: ["pop", "anime"],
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
        genres: ["heavy-metal"],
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
        genres: ["pop", "anime"],
    },
    {
        id: "ZGGwnnz0f-I",
        name: "吹雪",
        artist: "西沢幸奏",
        genres: ["pop", "anime"],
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
        genres: ["pop", "recommended"],
    },
    {
        id: "9lVPAWLWtWc",
        name: "花に亡霊",
        artist: "ヨルシカ",
        genres: ["pop"],
    },
    {
        id: "KTZ-y85Erus",
        name: "だから僕は音楽を辞めた",
        artist: "ヨルシカ",
        genres: ["pop"],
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
        comment: "",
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
        genres: ["pop", "vtuber"],
    },
    {
        id: "LU7eA3KpnRE",
        name: "不可解 -Filmed by Observers-",
        artist: "花譜",
        genres: ["pop", "vtuber"],
    },
    {
        id: "bmptCjSFEfg",
        name: "危ノーマル",
        artist: "花譜",
        genres: ["pop", "vtuber"],
    },
    {
        id: "v9uRKXJeYfI",
        name: "畢生よ",
        artist: "花譜",
        genres: ["pop", "vtuber"],
    },
    {
        id: "Soy4jGPHr3g",
        name: "テトリス",
        artist: "柊マグネタイト",
        genres: ["pop"],
        comment:
            "テトリスはやっぱ時代を超えた名曲だ...楽曲選択の時点で勝利しているのに、さらに歌詞が勢いとテンポで押すタイプで、何度もリピートしたくなる。",
    },
    {
        id: "vK1CzLBEAkA",
        name: "代替嬉々",
        artist: "花譜",
        genres: ["pop"],
        comment: "花譜は早口がいいよね。結構力強く歌うのが好み。",
    },
    {
        id: "fOHhkOa7A7U",
        name: "The Passage",
        artist: "Lunatic Soul",
        genres: ["heavy-metal", "prog-metal", "recommended"],
        comment: "Riversideのボーカルのプロジェクトらしい。フォーク。ストリングスがすごく心地よい。",
    },
    {
        id: "ZsaTPrnafRs",
        name: "Navvie",
        artist: "Lunatic Soul",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "fZ-bkM0wMRU",
        name: "イカロスと終の方舟",
        artist: "LAST ALLIANCE",
        genres: ["rock"],
    },
    {
        id: "u1jMMmmSDRg",
        name: "砂上の朝焼け",
        artist: "曇ヶ原",
        genres: ["rock"],
        comment:
            "プログレだけど、フォークな雰囲気があるのが特徴なバンドで、この曲はその特徴そのものの楽曲。途中のインプロヴィゼーションがめっちゃ盛り上がる。CD版よりいいかも。ビジュアルもかなり最高で痺れる！",
    },
    {
        id: "X-QSvgIzeXI",
        name: "3472-1",
        artist: "曇ヶ原",
        genres: ["rock"],
    },
    {
        id: "OpyXnaGcOXY",
        name: "Echo Of You",
        artist: "Asia",
        genres: ["rock"],
    },
    {
        id: "xxQmtk_mZaE",
        name: "The Traveller (Into The Light)",
        artist: "Asia",
        genres: ["rock"],
    },
    {
        id: "Kbc9UZIQoy4",
        name: "Live in Zurich 1970",
        artist: "Emerson, Lake & Palmer",
        thumbnail: "hqdefault",
        genres: ["rock"],
        comment:
            "ELPのライブ、なのだけど、ELPの曲じゃない、冒頭のRondoが一番このみかもしれない。みんな若くて恰好いい！やばい！",
    },
    {
        id: "8RTLNiCWPKQ",
        name: "FIRE BIRD",
        artist: "Roselia",
        genres: ["heavy-metal"],
        comment: "頭振れ！わかりやすい疾走曲。Roseliaはこういう外連味のある曲がすごく良い。",
    },
    {
        id: "6Ba8yghj_NY",
        name: "負け犬にアンコールはいらない / 言って。",
        artist: "ヨルシカ",
        genres: ["pop"],
        comment: "1stはタイトル曲がとても好み。こういう爽快なロックのヨルシカが好みだな。歌詞もいいよね。",
    },
    {
        id: "EekwZFw-vgo",
        name: "キズナミュージック♪",
        artist: "Poppin'Party",
        genres: ["pop"],
        comment: "ぽぴぱの5人の絆を歌った曲。エンディング！って感じがして、勝手にうるっと涙が出そうになる。",
    },
    {
        id: "pSlgdHm_2XU",
        name: "二重の虹（ダブル レインボウ）",
        artist: "Poppin'Party",
        genres: ["pop", "recommended"],
        comment:
            "心機一転！という気持ちにあふれた曲。爽快なメロディ、鍵盤も綺麗にノリよく響いて明るい気持ちになれる。やっぱぽぴぱはこういうのがいいよな。",
    },
    {
        id: "Lx3Hwij-a94",
        name: "R",
        artist: "Roselia",
        genres: ["heavy-metal"],
    },
    {
        id: "Xirl1wx2_bg",
        name: "LOUDER",
        artist: "Roselia",
        genres: ["heavy-metal"],
    },
    {
        id: "LZ5XWyC5i6A",
        name: "One Second",
        artist: "Paradise Lost",
        genres: ["heavy-metal"],
        comment:
            "アルバムOne Secondはあんまり聞いてないんだけど、冒頭のこの曲はすごく気に入って繰り返しきいてる。これは前作よりの曲で、やっぱり凍えそうな音が最高にクール。",
    },
    {
        id: "ahIs4GX4yos",
        name: "Say Just Words",
        artist: "Paradise Lost",
        genres: ["heavy-metal"],
        comment:
            "これも、アルバムOne Secondの中ではかなりリピートしてる。これは前作とはちょっと変わって、ひやっとした感覚は減って、その代わりに躍動感が産まれている気がする。",
    },
    {
        id: "ipLpGsY5wJs",
        name: "Forever Failure",
        artist: "Paradise Lost",
        genres: ["heavy-metal"],
    },
    {
        id: "iZDyvuLN7fk",
        name: "The Last Time",
        artist: "Paradise Lost",
        genres: ["heavy-metal"],
    },
    {
        id: "VGMo9RV5Ye0",
        name: "Enchantment",
        artist: "Paradise Lost",
        genres: ["heavy-metal"],
        comment:
            "Draconian Timeはいいアルバムでした、ゴシックメタルと言えばこれだなぁ。凍えそうな音が最高である。鬱の時に聞くともっと良いかも",
    },
    {
        id: "F_6IjeprfEs",
        name: "Roots Bloody Roots",
        artist: "Sepultura",
        genres: ["heavy-metal"],
        comment:
            "Rootsも好きなアルバムだよ。冒頭にいい曲があると思わず気に入っちゃうんだよな。こういう絶曲ボーカルはとてもいい！前作よりももっと土着なドラムを聞くとノリノリになれるね。",
    },
    {
        id: "Q_WHGV5bejk",
        name: "Territory",
        artist: "Sepultura",
        genres: ["heavy-metal"],
    },
    {
        id: "6ODNxy3YOPU",
        name: "Refuse/Resist",
        artist: "Sepultura",
        genres: ["heavy-metal"],
        comment:
            "Sepulturaはこのアルバム(Chaos A.D.)を一番繰り返して聴いたかな。土着！って感じのドラムがとても良いよね。",
    },
    {
        id: "0K4J90s1A2M",
        name: "Slave New World",
        artist: "Sepultura",
        genres: ["heavy-metal"],
    },
    {
        id: "LqcenqDUA60",
        name: "The Bard's Song - In The Forest (Revisited)",
        artist: "BLIND GUARDIAN",
        genres: ["heavy-metal"],
        comment:
            "吟遊詩人の歌、だね。フォークというかケルティックというか。フォークやられると思わず気に入っちゃうんだよな。",
    },
    {
        id: "p4YdAcszobQ",
        name: "Somewhere Far Beyond - Revisited",
        artist: "BLIND GUARDIAN",
        genres: ["heavy-metal", "recommended"],
        comment:
            "ちょっと長めの曲だけど一気に聞けてしまう。当時のドイツのパワーメタルといえばこれ！ギターの音がちょっと軽いんだけど、それもなんだか味わいがある。そして疾走感。これはリレコーディング版。",
    },
    {
        id: "U9KcDdExPIM",
        name: "El Odio Part 1",
        artist: "TOUNDRA",
        genres: ["heavy-metal"],
    },
    {
        id: "quVd3UwVIMg",
        name: "Ever-Frost",
        artist: "SENTENCED",
        thumbnail: "hqdefault",
        genres: ["heavy-metal"],
    },
    {
        id: "brY1RhXBOG0",
        name: "ゆうやみずかん",
        artist: "団地ノ宮",
        genres: ["pop"],
        comment: "ピアノメインでシンプルに歌う、夕暮れを思わせるメロディが良い。寂寥感がある。",
    },
    {
        id: "B-7-cRPNZ-o",
        name: "Of Empires Forlorn",
        artist: "While Heaven Wept",
        genres: ["heavy-metal"],
    },
    {
        id: "EQzqeTQXxYA",
        name: "Vessel",
        artist: "While Heaven Wept",
        genres: ["heavy-metal"],
    },
    {
        id: "iT41yvRKYvA",
        name: "Reminiscence Of Strangers / Lifelines Lost",
        artist: "While Heaven Wept",
        genres: ["heavy-metal"],
    },
    {
        id: "rEeiRXOlWUE",
        name: "Starmachine2000",
        artist: "Wintergatan",
        genres: ["pop"],
    },
    {
        id: "IvUU8joBb1Q",
        name: "Marble Machine",
        artist: "Wintergatan",
        genres: ["pop"],
    },
    {
        id: "QaW5K85UDR0",
        name: "MEGA MAN 2",
        artist: "Wintergatan",
        genres: ["pop"],
    },
    {
        id: "yMABvUMzBEQ",
        name: "誇り高きアイドル",
        artist: "mona（CV：夏川椎菜）",
        genres: ["pop"],
    },
    {
        id: "4MoRLTAJY_0",
        name: "藍二乗",
        artist: "ヨルシカ",
        genres: ["pop"],
        comment:
            "このアルバム（だから僕は音楽を辞めた）はすごく良い出来で、中でもこの曲は1、2位を争う名曲。疾走感がいいよね。歌詞の言葉選びも面白くて、またこれもテンポよく歌うのでノリノリになってしまう。",
    },
    {
        id: "NqPiy6ca0i0",
        name: "運命の華",
        artist: "トゲナシトゲアリ",
        genres: ["rock", "recommended"],
        comment:
            "トゲナシトゲアリの楽曲の中で一番好きかも。人生のエンディングにかけてほしい一曲。トゲナシトゲアリにしてはちょっと珍しい明るさがあるね。",
    },
    {
        id: "egoue2V-TAk",
        name: "ダレモ",
        artist: "トゲナシトゲアリ",
        genres: ["rock"],
    },
    {
        id: "YI1_I_2MTDk",
        name: "爆ぜて咲く",
        artist: "トゲナシトゲアリ",
        genres: ["rock"],
    },
    {
        id: "kBaxWv9LzbM",
        name: "羽が生えた理由",
        artist: "クズミミズク",
        genres: ["rock"],
    },
    {
        id: "oDHwwDAFjN4",
        name: "泥中のフィロソフィー",
        artist: "クズミミズク",
        genres: ["rock"],
    },
    {
        id: "eFNLm380Uzg",
        name: "Cobra",
        artist: "TOUNDRA",
        genres: ["heavy-metal"],
    },
    {
        id: "WEXD58lB3MI",
        name: "The Strangers We Are",
        artist: "THE HALO EFFECT",
        genres: ["heavy-metal"],
    },
    {
        id: "kr_gROZmTtA",
        name: "Pareidolia",
        artist: "HAKEN",
        genres: ["heavy-metal", "prog-metal"],
    },
    {
        id: "yYzVCJRJhow",
        name: "Opaline",
        artist: "KATATONIA",
        genres: ["heavy-metal"],
        comment: "Katatoniaはかなり好きで、この曲もお気に入り。冷たいゴシックメタルで、メロディが秀逸すぎる。",
    },
    {
        id: "jUHrVfeIw44",
        name: "Paragraph One",
        artist: "Opeth",
        genres: ["heavy-metal", "prog-metal"],
        comment:
            "近年のOpethの中でもこの曲が収録されているアルバムはすごく出来がよくてほくほくしてます。Deliveranceの頃を思い出すかな？",
    },
    {
        id: "LTXrp2tAazo",
        name: "Live at the Biscuit Factory",
        artist: "Dvne",
        genres: ["heavy-metal"],
        comment:
            "うますぎておしっこもらしちゃった。ライブでもアルバムの良さは失われていない。演奏はかなり繊細で、とにかくすごい（語彙）",
    },
    {
        id: "xjmXEJXInag",
        name: "Pleroma",
        artist: "Dvne",
        genres: ["heavy-metal"],
        comment:
            "Voidkindはアルバム通して名曲揃いで、これもとても良い。ほの暗さと絶望的なメロディ、ひやりとするギター、全てが揃っていて素晴らしい。",
    },
    {
        id: "bQlboFvHGQ4",
        name: "Stellar Tombs",
        artist: "DRACONIAN",
        genres: ["heavy-metal"],
    },
    {
        id: "Wul2yeGo3Wk",
        name: "Firelights",
        artist: "SWALLOW THE SUN",
        genres: ["heavy-metal"],
    },
] as const satisfies SongBase[];

// 登録されている曲のidだけを許す型（"kKOkybfh9bE" | "L72R8VFVNEY" | ...）
export type Id = (typeof songList)[number]["id"];

export type Song = SongBase & { id: Id };

export const songs: readonly Song[] = songList;

export type PlaylistBase = {
    id: string;
    name: string;
    songs: Id[];
};

export const playlistList = [
    {
        id: "sayuri",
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
] as const satisfies PlaylistBase[];

export type PlaylistId = (typeof playlistList)[number]["id"];
export type Playlist = PlaylistBase & { id: PlaylistId };
export const playlists: readonly Playlist[] = playlistList;
