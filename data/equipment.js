// 項目をコピーして追加できます。末尾のカンマも残してください。
const equipment = [
  {
    "title": "現開発PCスペック",
    "lines": [
      "CPU : Ryzen9 5950x",
      "RAM : 80GB",
      "GPU : GeForce 3080ti",
      "VRAM : 12GB"
    ]
  },
  {
    "title": "新開発PCスペック",
    "lines": [
      "CPU : Ryzen9 9950x",
      "RAM : 96GB",
      "GPU : GeForce 5080",
      "VRAM : 16GB"
    ]
  },
  {
    "title": "検証用PC",
    "lines": [
      "CPU : Ryzen9 3950x",
      "RAM : 32GB",
      "GPU : GeForce 1080",
      "VRAM : 8GB"
    ]
  },
  {
    "title": "移動VR用ノートPCスペック",
    "lines": [
      "CPU : Intel i9-10980HK",
      "RAM : 32GB",
      "GPU : GeForce 2070 Super",
      "VRAM : 8GB"
    ]
  },
  {
    "title": "Server",
    "lines": [
      "富士通 PRIMERGY RX300 S7 : 1台",
      "CPU : Xeon E5-2630 0 : 2個",
      "RAM : 96GB"
    ]
  },
  {
    "title": "持ち出し用インフォメーションディスプレイ",
    "lines": [
      "SHARP : PN-R603(60V型) : 1枚"
    ]
  },
  {
    "title": "VR機器",
    "lines": [
      "=== ヘッドマウントディスプレイ ===",
      "・HTC Vive Pro eye",
      "・HTC Vive Pro",
      "・HTC Vive Cosmos",
      "・Bigscreen Beyond",
      "・Bigscreen Beyond 2e",
      "・Oculus Quest",
      "=== コントローラー ===",
      "・HTC VIVEコントローラー (2018) : 14本",
      "・HTC VIVE Cosmosコントローラー : 1セット",
      "・VALVE INDEXコントローラー : 1セット",
      "・Oculus Questコントローラー : 1セット",
      "=== ベースステーション ===",
      "・HTC Viveベースステーション2.0 : 6台",
      "=== トラッカー ===",
      "・HTC VIVE フェイシャルトラッカー : 2台",
      "・HTC VIVE トラッカー (2018) : 10台",
      "・HTC VIVE トラッカー3.0 : 1台",
      "・SONY mocopi : 1セット",
      "・SONY mocopi レシーバー : 1個"
    ]
  },
  {
    "title": "音響機器",
    "lines": [
      "=== ミキサー ===",
      "・YAMAHA QL1 : 1台",
      "・YAMAHA M3000A-32 : 1台",
      "・YAMAHA MG124CX : 1台",
      "・YAMAHA AG03MK2 : 1台",
      "・PHONIC MM1002 : 1台",
      "=== マルチトラックレコーダー ===",
      "・YAMAHA MD4S : 1台",
      "=== エフェクター ===",
      "・SONY R7(Reverb) : 1枚",
      "・YAMAHA GQ1031BⅡ(EQ32) : 1枚",
      "・YAMAHA GQ1031C(EQ32) : 1枚",
      "・BEHRINGER MULTICOM PRO MDX4400 : 1枚",
      "・Roland VT4 : 1台",
      "=== ステージ I/O ===",
      "・YAMAHA Rio-3224D : 1台",
      "=== パワーアンプ ===",
      "・YAMAHA P2050 : 1台",
      "・YAMAHA P1000S : 1台",
      "=== パワードスピーカー ===",
      "・YAMAHA DXR12 : 2本",
      "・YAMAHA MPS3 : 2本",
      "=== マイク ===",
      "・SHURE MS58 : 2本",
      "・SHURE MS58S : 1本",
      "・SEIDE Pro-38S : 1本",
      "・SHURE SVX4 SVX1 PGA31TQG : 1本",
      "・SHURE CVL-B/C-TQG : 1本",
      "・SEIDE PC-VT2000 : 1本",
      "=== モニターヘッドホン ===",
      "・SONY MDR-CD900ST : 1個",
      "・SHURE SRH440 : 1個",
      "=== イヤモニ ===",
      "・SHURE P3TJR112GR-JB : 1台"
    ]
  },
  {
    "title": "測定機器",
    "lines": [
      "=== デジタルオシロスコープ ===",
      "・Tektronix : TDS 540B (500MHz 2GS/s)",
      "・SEEED STUDIO : DSO Nano (1MHz)",
      "=== アナログオシロスコープ ===",
      "・IWATSU : SS-7810 (100MHz)",
      "・TORIO(テクシオ・テクノロジー) : CS-1577 (30MHz)",
      "=== 電子負荷 ===",
      "・KIKUSUI : PLZ205W (200w)",
      "=== 携帯用電力計 ===",
      "・YOKOGAWA : 単相電力計2041",
      "=== ファンクションジェネレータ ===",
      "・IWATSU : FG-350",
      "=== マルチメーター ===",
      "・ADVANTEST : R6441B",
      "・Linkman : LDM86D",
      "・Sanwa : PC20TK",
      "・OHM : TDR-201",
      "=== ネットアナライザー ===",
      "・NanoVNA V2",
      "=== サーモグラフィー ===",
      "・HIKMICRO : Mini2",
      "=== 安定化電源 ===",
      "・KIKUSUI : PAD55-20L",
      "・ALIENTEK : DP100",
      "=== 実体顕微鏡 ===",
      "・Nikon : SMZ-1B"
    ]
  },
  {
    "title": "工作機",
    "lines": [
      "=== バンドソー ===",
      "・RYOBI : TBS-80",
      "=== 卓上ボール盤 ===",
      "・新興製作所 : SDP-13E",
      "=== PCBカッター ===",
      "・HOZAN K-110"
    ]
  },
  {
    "title": "天文・撮影カメラ",
    "lines": [
      "=== 望遠鏡 ===",
      "・MAGELLAN : WHITEY DOB 200mm / 1200mm",
      "=== アイピース ===",
      "・Vixen : SLV 25mm",
      "・Vixen : SLV 20mm",
      "・Vixen : SSW 14mm",
      "・Vixen : SSW 10mm",
      "・Vixen : SSW 7mm",
      "・Vixen : SSW 5mm",
      "・Vixen : SSW 3.5mm",
      "=== カメラ ===",
      "・SONY : α7SII",
      "・Nikon : F",
      "・JVC : GZ-E345-T FullHD",
      "・GoPro : HERO5",
      "=== レンズ ===",
      "・NIKKOR : 24mm F2",
      "・NIKKOR-S : 50mm F1.4",
      "・NIKKOR・C : 43-86mm F3.5",
      "・SONY : SEL24105G",
      "・SONY : SEL70300G",
      "・NIKKOR : 80-200mm F1.8",
      "・Tokina : 400mm F5.6"
    ]
  },
];
