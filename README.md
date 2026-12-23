# 氷堂館 | 瑞姫 亞希乃

[トップページ](https://akinomizuki.github.io/Portfolio/) · [作品一覧](https://akinomizuki.github.io/Portfolio/Works.html)

HTML、CSS、JavaScriptだけで構成したポートフォリオです。通常の更新にビルドやパッケージのインストールは不要です。

## 作品を追加する

1. 画像を [images](images) に置きます。ファイル名は拡張子の大文字・小文字まで合わせます。
2. [プログラム](data/programs.js) または [モデリング](data/models.js) を開きます。
3. 先頭の `const ... = [` の次の行に、下の例をコピーして書き換えます。末尾のカンマも残します。

```js
  {
    "title": "新しい作品",
    "category": "天文・宇宙",
    "description": "ここに作品の説明を書きます。",
    "images": ["sample.jpg", "sample-detail.jpg"],
    "links": [["作品サイト", "https://example.com/"]],
    "featured": 1
  },
```

- 先頭の画像が一覧に表示されます。画像は最低1枚必要です。複数ある場合は詳細画面に順番に並びます。
- リンクが不要なら `links` の行を削除します。カテゴリは自由に追加でき、検索用のボタンも自動で増えます。
- トップに載せる作品だけに `featured` を付けます。数字の小さい順に表示します。入れ替えるときは旧作品からこの行を削除します。
- 作品一覧にはデータの記載順で表示されます。文章を改行するときは `\n` を使います。

## ほかの更新箇所

| 変更内容 | ファイル |
| --- | --- |
| 氏名・自己紹介・アバター | [profile.js](data/profile.js) |
| イベント履歴 | [events.js](data/events.js) の先頭に新しい記録を追加。上から3件がホームに表示されます |
| 外部サービス | [activities.js](data/activities.js) |
| 配信・展示写真 | [reports.js](data/reports.js) |
| 機材 | [equipment.js](data/equipment.js) |
| 背景の星空 | [Body.png](images/Body.png) |
| 配色・レイアウト | [style.css](style.css) の先頭に共通色があります |
| メニュー・表示処理 | [site.js](site.js) |
| WebGL | Game 内のビルド一式 |

## 確認と公開

通常ページは index.html を直接開いて確認できます。WebGLはHTTP配信が必要です。Pythonがある場合はリポジトリ直下で `python -m http.server 8000 --bind 127.0.0.1` を実行し、[ローカル確認](http://127.0.0.1:8000/) を開きます。

GitHub Pages で公開するときは Settings → Pages → Deploy from a branch で main と /(root) を指定します。公開リポジトリでは画像や編集履歴も閲覧可能です。
