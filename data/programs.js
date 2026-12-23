// 項目をコピーして追加できます。末尾のカンマも残してください。
const programs = [
  {
    "title": "VirtualCastJsonEditor",
    "category": "ツール・VR",
    "description": "VirtualCastのconfig.jsonをローカルで管理するエディターです。ブラウザやDiscordをドラッグ＆ドロップでホワイトボードに追加でき、Slide4VRと連携してPDFの変換・登録や設定の切り替えができます。",
    "images": [
      "VCJE_.png"
    ],
    "links": [
      [
        "配布先",
        "https://hyoudoukan.booth.pm/items/1168800"
      ]
    ]
  },
  {
    "title": "Unity_VRM_Move_Test00",
    "category": "ゲーム",
    "description": "UnityのチュートリアルにVRMを取り入れ、IISでの配信を試したゲームです。",
    "images": [
      "Unity_VRM_Move_Test00.png"
    ],
    "links": [
      [
        "「チュートリアルゲーム」ページへ",
        "TutorialGame.html"
      ]
    ]
  },
  {
    "title": "Android_9Axis",
    "category": "センサー",
    "description": "Androidの各センサーから傾きを計算し、オフセットとともにVRMアバターの動きに反映するテストアプリです。（非公開）",
    "images": [
      "Android_9Axis.jpg"
    ]
  },
  {
    "title": "STM23_AccelerGyro",
    "category": "センサー",
    "description": "ポケット型の傾き計測デバイス用に開発したPCソフトです。ジャイロや加速度などのセンサーを選んで、ログと傾き、向きを表示できます。（客先納品済み）",
    "images": [
      "STM23_AccelerGyro.png"
    ]
  },
  {
    "title": "ObliqueMeter",
    "category": "センサー",
    "description": "Android端末のセンサーを使って、STM23_AccelerGyroの基本機能を再現しました。（客先納品済み）",
    "images": [
      "ObliqueMeter.jpg"
    ]
  },
  {
    "title": "UniVRM_Test",
    "category": "ツール・VR",
    "description": "Final IKを使い、VR空間でVRMの動きを確認するためのテストです。（非公開）",
    "images": [
      "VR_IK@2x.png"
    ]
  },
  {
    "title": "PlanetsClock",
    "category": "ツール・VR",
    "description": "VirtualCast向けに制作した時計をもとに、360°カメラを使ったアナログ天文時計を作りました。Windows 10で仕事中に使える、インストール不要の時計が出発点です。",
    "images": [
      "PlanetsClock.jpg"
    ],
    "links": [
      [
        "GitHub",
        "https://github.com/AkinoMizuki/PlanetsClock"
      ],
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.Hyoudoukan.PlanetsClock"
      ],
      [
        "PC版 公開先",
        "https://hyoudoukan.booth.pm/items/3650876"
      ],
      [
        "動画を見る",
        "https://www.youtube.com/watch?v=jQafXHs2XtY"
      ]
    ],
    "featured": 2
  },
  {
    "title": "HPを「ためる」",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムの初参加作品。お題「ためる」に合わせて、HPをためるゲームを作りました。",
    "images": [
      "Hp@2x.png"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_tameru"
      ]
    ]
  },
  {
    "title": "Reを求めて",
    "category": "ゲーム",
    "description": "お題「Re」で制作したUnity 1週間ゲームジャム参加作品。VRM 1.0の読み込みに対応しています。",
    "images": [
      "Re.webp"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_re"
      ]
    ]
  },
  {
    "title": "つたえる",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムのお題「つたえる」で制作。締め切りまで実質4時間の中、mocopiでモーションを収録しました。",
    "images": [
      "Tsutaeru@2x.png"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_tsutaeru"
      ]
    ]
  },
  {
    "title": "振るい落とされるな",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムのお題「ふる」で制作。名華祭17の直前に、限られた時間で仕上げました。",
    "images": [
      "furu_@2x.gif"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_furu"
      ]
    ]
  },
  {
    "title": "1Button",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムのお題「1ボタン」で制作。名華祭17の直前に、限られた時間で仕上げました。",
    "images": [
      "button_@2x.gif"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_1button"
      ]
    ]
  },
  {
    "title": "レターパックで現金送れ",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムのお題「おくる」で制作。締め切りまで実質4時間の中、mocopiでモーションを収録しました。",
    "images": [
      "okure.gif"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_okure"
      ]
    ]
  },
  {
    "title": "指定の場所に連れていく",
    "category": "ゲーム",
    "description": "Unity 1週間ゲームジャムのお題「かわる」で制作。締め切りまで実質4時間の中、mocopiでモーションを収録しました。",
    "images": [
      "kawaru.gif"
    ],
    "links": [
      [
        "「unityroom」投稿作品",
        "https://unityroom.com/games/akino_unity1week_kawaru"
      ]
    ]
  },
];
