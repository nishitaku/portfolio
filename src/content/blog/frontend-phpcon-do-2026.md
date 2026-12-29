---
title: |
  フロントエンド・PHPカンファレンス北海道2026で初登壇してきた #frontend_phpcon_do
description: フロントエンド・PHPカンファレンス北海道2026での初登壇を振り返ります。登壇直前の機材チェックや15分間の発表、参加したセッションの感想をまとめました。
pubDate: 2026-06-18T15:41:10.272Z
heroImage: frontend-phpcon-do-2026.png
tags:
  - イベント
---


6/6に開催された[フロントエンド・PHPカンファレンス北海道2026](https://frontend-php-con.hokkaido.jp/)で、人生初のカンファレンス登壇をしてきた。

結果から言うと、緊張したけれど最高だった。

<img
  src="https://lh3.googleusercontent.com/pw/AP1GczNLD4yHSuhEOBL6_Gju1rZhBO8xg-7GVrM1cVSSFO-o7AyZgN9sxjlL5T_qs9nss09NiVz45u7eS1labGToos1gPBlPqWsGea6fgC0cMKnJqt5TLOS0=w2400"
  alt="フロントエンド・PHPカンファレンス北海道2026"
  style="display: block; width: 80%; margin-inline: auto;"
/>

今年はどこかで登壇したいなーと思っていて、最初はやはり主戦場のフロントエンドがよさそうだったので、CfPを出してみたところ、ありがたいことに採択していただけた。

人生初登壇が、まさか北海道になるとは思っていなかったが。

---

## 前日

名古屋空港から丘珠空港へ。初めて名古屋空港を利用したが、セントレアより近くて便利。あと駐車場が安い。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">いきます<a href="https://x.com/hashtag/frontend_phpcon_do?src=hash&amp;ref_src=twsrc%5Etfw">#frontend_phpcon_do</a> <a href="https://t.co/zLfj5RXmMD">pic.twitter.com/zLfj5RXmMD</a></p>&mdash; nishitaku@フリーランスエンジニア (@nishitaku_dev) <a href="https://x.com/nishitaku_dev/status/2062752886359302299?ref_src=twsrc%5Etfw">June 5, 2026</a></blockquote> <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

札幌到着後、レンタカーを借りて小樽へ。回転寿司で北海道のポテンシャルの高さを感じて、その日は小樽駅近くの旅館に宿泊。

---

## 当日

朝、小樽駅から札幌の会場へ向かった。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">札幌向かいます<a href="https://x.com/hashtag/frontend_phpcon_do?src=hash&amp;ref_src=twsrc%5Etfw">#frontend_phpcon_do</a> <a href="https://t.co/f30cQ5cM8n">pic.twitter.com/f30cQ5cM8n</a></p>&mdash; nishitaku@フリーランスエンジニア (@nishitaku_dev) <a href="https://x.com/nishitaku_dev/status/2063047935148118471?ref_src=twsrc%5Etfw">June 5, 2026</a></blockquote> <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

海岸沿いを走る電車からの車窓が素晴らしくて、北海道に来たことを実感させてくれた。曇天だったのが少し残念。札幌駅は人が多かった。街全体がコンパクトにまとまっていて、名古屋みたいな印象を受けた。

---

## 午前中のセッション

緊張していたので、オープニング後は一人でコーヒーを飲みながら気持ちを整えていた。

### 代数的データ型って何が嬉しいの？

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/f85e1c42-0592-4f5f-a493-e0757412e0a5" height="155"></iframe>

直積型、列挙型、直和型はちゃんと理解してなかったので、改めて勉強になった。脳死で直積型にするんじゃなくて、直和型にできないか立ち止まって考えたい。

『booleanはたいてい「別の型」の成れの果て』という言葉が印象に残った。`is~`は安易に増えがちだから、気をつけたい。

### 自分の登壇

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/ec06b282-aa73-4b24-8873-cbae649ba0ca" height="155"></iframe>

普段からAngularの開発で使っているSignalsについて語ることにした。内部仕様にも興味があったため、TC39のプロポーザルとpolyfillの実装を読んで、理解したことを共有しようと思った。

実は、登壇内容そのものよりも不安だったのが機材周りだった。手元のPCの画面をちゃんと投影できるのか、スピーカーノートを表示しながら登壇資料を別ディスプレイに映せるのかなど、開始直前までずっと気になっていた。

接続確認の時間に試してみたところ問題なく動作し、一安心。スタッフの方々もとても親切で、丁寧にサポートしてくださったおかげで落ち着いて登壇に臨むことができた。

Signals使ってる人〜で誰も手を挙げなかったときはどうなることかと思ったが、概ね練習通りに話すことができた。15分ジャストに調整して、最後にAngularの話もしっかり盛り込めて、満足のいく登壇ができた。

### Ask the speaker

[Natsuki](https://x.com/natch_engr)さんともう一人（名前忘れてしまった・・・）が話しかけてくれて、ReactやVueとの違いなどについて議論できた。みんなが使ってるReactは、フロントエンド界隈では共通言語になりがちなので、使わないにしても、最低限キャッチアップしておきたい。

---

## ランチマッチング

人見知りなのでとてもありがたい企画。一人で昼食を食べることになってしまうので、全カンファレンスで導入してほしい。

[ま@め](https://x.com/ma_me)さんと[そーだい](https://x.com/soudai1025)さんと一緒に、近くのイオンでうどんを食べた。

そーだいさんは、今回の登壇資料を作るときに、ブログ記事を参考にさせていただいてたので、名前を聞いて驚いた。登壇資料の作り方などで盛り上がった。

普段、SNSや記事でしか知らない著名人に、直接会うことができるのがオフラインカンファレンスの醍醐味だと感じた。

---

## 午後のセッション

### ヘッドレスリッチテキストエディター Tiptap によるエディター開発の裏側

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/04d23e5f-03f6-43c1-a494-57863384b828" height="155"></iframe>

スライドは[こちら](https://speakerdeck.com/miyabin4113/hetudoresuritutitekisutoedeita-tiptapwoyong-ita-edeitakai-fa-noli-ce)。

Tiptapが内部で呼び出しているProseMirrorは使ってるので、興味があって聞いた。多機能で便利なのはいいんだが、独自の概念や構造を理解する必要があって、苦労していた。セッションでも、学習コストが高い、テストが難しいといった話があって、めっちゃ共感した。`DOMPurify`知らなかったので、勉強になった。

### CSS Grid Level 3 グリッドレーンのデモと、Web標準の行方

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/1d31fcaa-b35a-4cdc-952b-523d3f8b9738" height="155"></iframe>

Pinterestの段々になってるレイアウトはメイソンリーって言うらしい。他で見かける機会はあまりなかったけど、流行っていたのか。CSSでできることが増えるのは良き。どんどんJSの仕事を奪ってほしい。自分はGridすら使いこなせてないので、もっとCSS頑張りたい。

### AI時代のUIはどこへ行く？その2！

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/3435cc2a-90b6-4f28-8394-1d0665001020" height="155"></iframe>

スライドは[こちら](https://speakerdeck.com/yusukebe/aishi-dai-nouihadokohexing-ku-sono2)。

Generative UIは聞いたことがあったけど、MCP AppsとかA2UIとか色々あって難しいなーと感じていたので、体系的に分類できるというのは、とても勉強になった。デモを見ていて、スケルトンローダーめっちゃ体験いいなと感じた。AngularでもSuspense使いたいなーと思ったら、TwoGateさんがつくってくれてた[@twogate/ngx-suspense](https://www.npmjs.com/package/@twogate/ngx-suspense)。ありがてぇ

あと、自分で登壇したからこそわかるが、登壇全体の完成度が高くて、格の違いを感じた。スライドとトークのバランスや、時折見せるユーモア、スムーズなデモ、聞いている人を飽きさせない工夫が満載で、こんな登壇ができるようになりたいな、と思った。

### React、まだ楽しくて草

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/dc9f3913-18c4-4b7a-b8bd-7f4d8f1f8404" height="155"></iframe>

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">つよつよエンジニアすぎて草<a href="https://x.com/hashtag/frontend_phpcon_do?src=hash&amp;ref_src=twsrc%5Etfw">#frontend_phpcon_do</a> <a href="https://x.com/hashtag/prtimes_room?src=hash&amp;ref_src=twsrc%5Etfw">#prtimes_room</a></p>&mdash; nishitaku@フリーランスエンジニア (@nishitaku_dev) <a href="https://x.com/nishitaku_dev/status/2063163209289490581?ref_src=twsrc%5Etfw">June 6, 2026</a></blockquote> <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

自分もAngularの第一人者になれるよう頑張りたい。

### TipTapと向き合いつつ考えるRTEとコンテンツモデル

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/568399f1-4826-4f7f-8ea3-5287b57ead7e" height="155"></iframe>

本日二つ目のTipTapセッション。RTEで生成された情報がページ構造を破壊してしまうケースがある、というのは新しい視点で勉強になった。例えば、「見出し１」で生成された情報は、RTEのコンテンツスコープ内ではh1なのかもしれないが、ページ全体だとそうではない、みたいな話だと理解した。

### LT

自分の知らないLTで驚いた。LT自体の内容も当然おもしろいのだが、なんでもありというか、5分間怒涛の勢いでしゃべりたおす感じとかを、エンタメとしてカンファレンスの最後を締めくくるイベントになっていて、会場全体が盛り上がって最高の雰囲気になっていた。

どれも面白かったが、一番印象に残っているのがこのセッションだった。

<iframe class="hatenablogcard border-none w-full" src="https://hatenablog-parts.com/embed?url=https://fortee.jp/frontend-phpcon-do-2026/proposal/77172968-2ab4-419b-a9eb-95080beabd75" height="155"></iframe>

PHPカンファレンスとの合同だったからこそ得られた知見。

---

## 懇親会

クロージングのあとは、すすきのの懇親会会場へ移動。自分の登壇の一つ前のセッションだった[kajitack](https://x.com/kajitack)さんと、Ask the speakerで話しかけていただいた[Natsuki](https://x.com/natch_engr)さんがいたので話しかけて、その流れで、他のPHPerとの0次会にご一緒させていただいた。

新潟から来た[あくしも](https://x.com/akshimo)さん、や福井出身の[せり。](https://x.com/power3goople6)さんには、勝手に親近感がわいていた。

[shogogg](https://x.com/shogogg)さんとはジンギスカン食べながら少しお話しさせていただいた。みんなが知らないニッチなテーマで話すのも、カンファレンスの醍醐味だと。できるだけ多くの人が知ってるテーマにしていた自分には目から鱗だった。今度はAngularで登壇したい。

Tiptapの登壇をしていた[どうけ](https://x.com/doke)さんともお話できて、有意義な時間になった。

<img
  src="https://lh3.googleusercontent.com/pw/AP1GczNxMpN23s3UUAKs6ocX1-dqW2SeatBuRWrBBLUs5wCP9twcD8dRvWa19Ufp7tLGLcHvm-mC40X4aU4lABpfx2pS2YsF1nt-eDz9BDhQUAlqLT543_Ol=w2400"
  alt="ジンギスカン羊々亭札幌本店"
  style="display: block; width: 80%; margin-inline: auto;"
/>

---

## さいごに

思いがけず、遠い北の地での初登壇となったが、満足のいく結果となり、とても嬉しい。とはいえ、他の人の登壇をきいて、自分の未熟さを知る機会にもなり、もっと登壇スキルを磨いていきたいと思った。

PHPerがたくさんいたのもよかった。何もわからないからこそ、知ろうとすることが話しかけるきっかけになった。

普段、自宅でリモートワークしているとなかなか気づかないが、日本にはこんなにもたくさんのエンジニアがいて、その一人一人が毎日何かと戦ってるんだと知って、感慨深かった。

貴重な機会をいただき、スタッフ、スピーカー、スポンサー、参加者の皆さんには感謝しかない。

初登壇は終わったが、またどこかで登壇したい。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">神威岬に寄ったあとニセコに移動して、ラフティング、温泉、ジンギスカン、スープカレー、乗馬など満喫して、最後に丘珠ラーメン食べて帰宅。最高のカンファレンス旅行になりました！<br> <a href="https://x.com/hashtag/frontend_phpcon_do?src=hash&amp;ref_src=twsrc%5Etfw">#frontend_phpcon_do</a> <a href="https://t.co/R6UQcepI0C">pic.twitter.com/R6UQcepI0C</a></p>&mdash; nishitaku@フリーランスエンジニア (@nishitaku_dev) <a href="https://x.com/nishitaku_dev/status/2064502818044825911?ref_src=twsrc%5Etfw">June 10, 2026</a></blockquote> <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>
