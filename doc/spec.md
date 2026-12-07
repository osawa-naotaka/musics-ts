## 保有データ

- 楽曲（リスト）
  - jsonで外部化想定
- 規定プレイリスト
  - jsonで外部化想定
- お気に入り動画リスト
- ユーザープレイリスト

## 状態

- ジャンルフィルタセレクタ
- ユーザープレイリスト
- プレイリスト表示ステート
- プレイリスト再生ステート
- プレイリスト現在再生中楽曲
- 動画プレイヤー表示/not
- 動画プレイヤー現在再生中楽曲
- 動画プレイヤー動作ステート


# イベント
- ジャンルボタンクリック(動画絞り込み)
- 動画サムネイルのクリック
- 動画プレイヤーのステート変化
- 動画プレイヤーのバックドロップ/closeボタンクリック
- ハンバーガーメニュークリック（プレイリスト表示/隠し）
- プレイリスト再生/停止/前/後ボタン押下
- プレイリストにドラッグ＆ドロップ

## シーケンス

### ジャンルフィルタクリック
動画の絞り込み




### サムネイルクリック

動画を再生する

1. .card button.clickでコールバック呼び出し
   クロージャにidがある。topic "play_single"をpublish 
2. ViewModel

### お気に入りクリック


### アーティスト名クリック

- そのアーティストの動画だけ表示される
- まとめてプレイリストに追加、ボタン

## 状態の変更ルール

状態（`state.ts` の `State`）を書き換えるのは、`state.ts` の `buildState` だけ。

- UIのハンドラは、イベントを発行するだけにする。値はクロージャから読まず、packet に載せる。
  - `selector_changed: { type: "filter" | "kind" | "dir"; id }`（判別可能ユニオン型）
  - `search_changed: { text }`
  - `add_favorite` / `remove_favorite` / `play_single` / `play_playlist` / `play_index` / `play_ended` / `player_closed`
- `buildState` がそれらを購読して `State` を更新する。表示に影響する変更のあとは `update_songs` を発行する。
- 描画側（`builder.ts`）は、状態を読むだけ。イベントを購読して、DOMやプレイヤーを操作する。
- **購読は登録順に呼ばれる。** `buildState` を、`build*` より先に呼ぶこと（`main.ts` で保証している）。そうしないと、描画側が古い状態を読む。
- 初期状態（URLの `?filter=`）も、`selector_changed` を発行して反映する。
- `update_songs` は「状態が変わったので、曲一覧を描き直す」という意味のイベント。

| 状態 | 変更するイベント |
|---|---|
| `selector` | `selector_changed` |
| `search` | `search_changed` |
| `favorite` | `add_favorite` / `remove_favorite`（`localStorage` にも保存） |
| `videoState` | `play_single` / `play_playlist` / `play_index` / `play_ended` / `player_closed` |
