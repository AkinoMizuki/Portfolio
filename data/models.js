// 項目をコピーして追加できます。末尾のカンマも残してください。
const models = [
  {
    "title": "CNC Z軸",
    "category": "機器・小物・風景",
    "description": "小型CNC用のZ軸をVRにて確認",
    "images": [
      "CNC_Z軸.png",
      "CNC_Z軸_2.png"
    ]
  },
  {
    "title": "PC-8001",
    "category": "機器・小物・風景",
    "description": "持っているPC-8001をフォトグラメトリにて3D化したものになります",
    "images": [
      "PC-8001.png"
    ]
  },
  {
    "title": "多機能コメントビュアー",
    "category": "機器・小物・風景",
    "description": "プラットフォーム向けの「VirtualCast」のコメントビュアー本体です",
    "images": [
      "コメントビューアー.png"
    ]
  },
  {
    "title": "256アバターたまこ",
    "category": "衣装・アバター",
    "description": "blenderの練習で256ポリゴン256pixのアバターになります",
    "images": [
      "256たまこ.png"
    ]
  },
  {
    "title": "256アバターゆめみちゃん",
    "category": "衣装・アバター",
    "description": "blenderの練習で256ポリゴン256pixのアバターになります",
    "images": [
      "256ゆめみ.png"
    ]
  },
  {
    "title": "256アバターのAlicia",
    "category": "衣装・アバター",
    "description": "blenderの練習で256ポリゴン256pixのアバターになります",
    "images": [
      "256アリシア.png"
    ]
  },
  {
    "title": "タイマー本体",
    "category": "機器・小物・風景",
    "description": "残り時間を表示操作するコンソールモデルです",
    "images": [
      "タイマー.png"
    ]
  },
  {
    "title": "はやぶさ2",
    "category": "天文・宇宙",
    "description": "はやぶさ2を公開情報から原寸でモデリングしています。",
    "images": [
      "はやぶさ2.png",
      "はやぶさ2_2.png"
    ],
    "featured": 3
  },
  {
    "title": "MINERVA-II1",
    "category": "天文・宇宙",
    "description": "公開情報から原寸でモデリングしたものになります",
    "images": [
      "MINERVA-II1.png"
    ]
  },
  {
    "title": "MINERVA-II2",
    "category": "天文・宇宙",
    "description": "公開情報から原寸でモデリングしたものになります",
    "images": [
      "MINERVA-II2.png"
    ]
  },
  {
    "title": "グリッドドーム",
    "category": "天文・宇宙",
    "description": "プラネタリウムにて360°の角度や座標位置を確認するため各グリッドの3Dモデルになります",
    "images": [
      "Grid@2x.png"
    ]
  },
  {
    "title": "ボクセルはやぶさ2",
    "category": "天文・宇宙",
    "description": "ボクセルで「はやぶさ2」を作成",
    "images": [
      "はやぶさ2_ボクセル.png"
    ]
  },
  {
    "title": "Pro Pen2",
    "category": "機器・小物・風景",
    "description": "Wacom Pro Pen 2を原寸でモデリングをしたものになります",
    "images": [
      "ペン.png"
    ]
  },
  {
    "title": "Xperia1 II",
    "category": "機器・小物・風景",
    "description": "Xperia1 IIの原寸でモデリングしたものになります",
    "images": [
      "Xperia1II@2x.png"
    ]
  },
  {
    "title": "256ポリゴンももか",
    "category": "衣装・アバター",
    "description": "blender練習で256ポリゴン256pixのアバターになります",
    "images": [
      "256_Momoka.png"
    ]
  },
  {
    "title": "ダイバージェンスメーター",
    "category": "機器・小物・風景",
    "description": "シュタインズ・ゲート作中のダイバージェンスメーターの実機を2016年に作り、それを3Dモデル化したものになります",
    "images": [
      "ダイバージェンスメーター_2.png"
    ]
  },
  {
    "title": "ほしのゆめみ衣装",
    "category": "衣装・アバター",
    "description": "「ももか」ちゃん用に「ほしのゆめみ」の衣装をモデリングしたものになります",
    "images": [
      "ゆめみ衣装.png"
    ]
  },
  {
    "title": "All SkyAll",
    "category": "天文・宇宙",
    "description": "ヒッパルコス星表からblenderのPythonを使用し自動モデリングしたものになり、このポートフォリオの壁紙にも使用しています",
    "images": [
      "AllSky@2x.png"
    ]
  },
  {
    "title": "プラネタリウム用のプロジェクター",
    "category": "天文・宇宙",
    "description": "Vケット5ブースへ出展したオブジェクト用のものになります",
    "images": [
      "プロジェクター.png"
    ]
  },
  {
    "title": "UniversaRium9",
    "category": "天文・宇宙",
    "description": "名古屋市科学館に導入されているUniversaRium9のスターボールのみになります",
    "images": [
      "UniversaRium9.png"
    ]
  },
  {
    "title": "ツヴァイフォーム衣装",
    "category": "衣装・アバター",
    "description": "「ももか」ちゃん用にプリズマ☆イリヤの衣装「ツヴァイフォーム」になります",
    "images": [
      "ツヴァイフォーム.png"
    ]
  },
  {
    "title": "ツヴァイフォームのスティック",
    "category": "衣装・アバター",
    "description": "「ツヴァイフォーム」時のスティックになります",
    "images": [
      "ツヴァイフォーム_スティック.png"
    ]
  },
  {
    "title": "満天NAGOYAの衣装",
    "category": "衣装・アバター",
    "description": "名古屋のLEDドームの「満天NAGOYA」の衣装を「ももか」ちゃん用に制作したものになります",
    "images": [
      "満天名古屋衣装.png"
    ]
  },
  {
    "title": "本影と半影モデル",
    "category": "天文・宇宙",
    "description": "太陽から来る光の地球と月の影を計算し日食や月食の3Dシミュレーション用に作成したものになります",
    "images": [
      "影モデル.png"
    ]
  },
  {
    "title": "和室",
    "category": "機器・小物・風景",
    "description": "年末の宴会用に作成した大広間のになります",
    "images": [
      "Ozashiki1@2x.png",
      "Ozashiki2@2x.png",
      "Ozashiki3@2x.png"
    ]
  },
  {
    "title": "九十九トッカ2.0衣装",
    "category": "衣装・アバター",
    "description": "「九十九トッカ2.0」を「ももか」ちゃん用に作成したものになります",
    "images": [
      "九十九トッカ2.0.png"
    ],
    "links": [
      [
        "動画を見る",
        "https://www.youtube.com/watch?v=3InokUAb9GY"
      ]
    ]
  },
  {
    "title": "H3ロケット",
    "category": "天文・宇宙",
    "description": "公開情報から原寸でモデリングしたものになります",
    "images": [
      "H3.png"
    ]
  },
  {
    "title": "Movable Launcher",
    "category": "天文・宇宙",
    "description": "公開情報から原寸でモデリングしたものになります",
    "images": [
      "ドーリー.png"
    ]
  },
  {
    "title": "H3発射台",
    "category": "天文・宇宙",
    "description": "公開情報から原寸でモデリングしたものになります",
    "images": [
      "H3発射台.png",
      "H3_Set@2x.png"
    ]
  },
  {
    "title": "256ポリゴン可憐",
    "category": "衣装・アバター",
    "description": "blenderの練習で256ポリゴン256pixのアバターになります",
    "images": [
      "256可憐.png"
    ],
    "links": [
      [
        "動画を見る",
        "https://www.youtube.com/watch?v=ax35a6vlL18"
      ]
    ]
  },
  {
    "title": "河骨の花",
    "category": "機器・小物・風景",
    "description": "依頼品で河骨の花のモデルになります",
    "images": [
      "Kouhone@2x.png"
    ]
  },
  {
    "title": "星座線",
    "category": "天文・宇宙",
    "description": "日本の星座線をヒッパルコス番号で手動で結びPythonにてモデリングしました",
    "images": [
      "line@2x.png"
    ]
  },
  {
    "title": "星座境界線",
    "category": "天文・宇宙",
    "description": "星座境界線の座標で手動で結びPythonにてモデリングしました、ポリゴンで作ることにより画像だと発生する極座標の歪みが無い線画描けます",
    "images": [
      "line2@2x.png"
    ]
  },
  {
    "title": "ポンプ",
    "category": "機器・小物・風景",
    "description": "マリオシャンシャインのポンプです",
    "images": [
      "Pomp@2x.png"
    ]
  },
  {
    "title": "扉",
    "category": "機器・小物・風景",
    "description": "移動用ポータルとしてモデリングしたものになります",
    "images": [
      "Portal@2x.png"
    ]
  },
  {
    "title": "α7SII",
    "category": "機器・小物・風景",
    "description": "カメラをフォトグラメトリしたものになります",
    "images": [
      "a2ii@2x.png"
    ]
  },
  {
    "title": "80cm望遠鏡",
    "category": "天文・宇宙",
    "description": "名古屋科学館で稼働している80cmカセグレン望遠鏡のフォトグラメトリになります",
    "images": [
      "Houennkyou@2x.png"
    ]
  },
  {
    "title": "65cm望遠鏡",
    "category": "天文・宇宙",
    "description": "名古屋科学館で引退し展示中のカセグレン望遠鏡のフォトグラメトリになります",
    "images": [
      "Houennkyou2@2x.png"
    ]
  },
  {
    "title": "ZeissIV",
    "category": "天文・宇宙",
    "description": "名古屋科学館で引退し展示中の48年間稼働してきて動態保存されている「Zeiss IV型」のフォトグラメトリになります",
    "images": [
      "ZeissIV@2x.png"
    ],
    "featured": 1
  },
  {
    "title": "宇推くりあ衣装",
    "category": "衣装・アバター",
    "description": "「宇推くりあ」を「ももか」ちゃん用に作成したものになります",
    "images": [
      "curia@2x.png"
    ],
    "links": [
      [
        "動画を見る",
        "https://www.youtube.com/watch?v=64x_DV1rY18"
      ]
    ]
  },
  {
    "title": "【ファンVCI】ペンライトセット2023",
    "category": "機器・小物・風景",
    "description": "「MIKU LAND 2023 New Beginning」のロゴなどを使ったペンライトセットになります。",
    "images": [
      "Akino_Thumbnail_Frame_@2x.png"
    ]
  },
  {
    "title": "ミクランド衣装2023",
    "category": "衣装・アバター",
    "description": "「ミクランド2023」の衣装を「ももか」ちゃん用に作成したものになります",
    "images": [
      "mikuland2023@2x.png"
    ]
  },
  {
    "title": "ミクランド衣装2023",
    "category": "衣装・アバター",
    "description": "「ももか」ちゃん用に作った「ミクランド2023」の衣装を「舞夜」ちゃん対応したものになります",
    "images": [
      "mikuland2023_Maya@2x.png"
    ]
  },
  {
    "title": "プラネタリウム用のUserコンソール",
    "category": "天文・宇宙",
    "description": "プラネタリウムのコンソールになります",
    "images": [
      "Userコンソール.png"
    ]
  },
  {
    "title": "パーティション",
    "category": "機器・小物・風景",
    "description": "仕切りを作るために作成しました",
    "images": [
      "パーティション.png"
    ]
  },
  {
    "title": "ラーメンセット",
    "category": "機器・小物・風景",
    "description": "ラーメン、餃子、替え玉のフォトグラメトリになります",
    "images": [
      "ラーメン.png"
    ]
  },
  {
    "title": "大井川鉄道のC11",
    "category": "機器・小物・風景",
    "description": "大井川鉄道 C11のフォトグラメトリになります",
    "images": [
      "C11.png"
    ]
  },
  {
    "title": "愛知県",
    "category": "機器・小物・風景",
    "description": "国土地理院で公開されている愛知県の高さ情報から作成",
    "images": [
      "愛知県.png"
    ]
  },
];
