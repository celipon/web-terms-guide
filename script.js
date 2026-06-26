const termCategories = [
  {
    id: "internet-basics",
    eyebrow: "Internet Basics",
    title: "インターネットの基礎",
    description: "Webページにアクセスするときの土台になる用語から確認しましょう。",
    terms: [
      {
        name: "IP",
        summary: "インターネット上の機器やサーバーを識別するための番号。",
        meaning: "IPは、インターネット上でコンピューターやサーバーを見分けるための番号です。Webサイトを置いているサーバーにもIPアドレスがあり、通信するときの接続先として使われます。",
        why: "ブラウザやサーバーが正しい相手と通信するために必要です。人はドメイン名を使うことが多いですが、コンピューター同士は最終的にIPアドレスを手がかりに接続します。",
        relations: "IPはドメインやDNSと強く関係します。DNSはドメイン名をIPアドレスに変換し、その接続先へHTTPやHTTPSで通信します。",
        example: "ユーザーが example.com にアクセスすると、DNSが対応するIPアドレスを調べます。そのIPアドレスのサーバーへブラウザがリクエストを送り、Webページが表示されます。",
        nextTerms: ["ドメイン"],
      },
      {
        name: "ドメイン",
        summary: "Webサイトの場所を人が読みやすい名前で表したもの。",
        meaning: "ドメインは、example.com のようにWebサイトの場所を分かりやすい名前で表したものです。本来インターネット上の場所はIPアドレスという数字で扱われますが、ドメインがあることで人が覚えやすくなります。",
        why: "ユーザーがWebサイトにアクセスしやすくするために必要です。会社名やサービス名に近いドメインを使うことで、サイトの信頼感や覚えやすさにもつながります。",
        relations: "ドメインはDNSによってIPアドレスに変換されます。その後、ブラウザはHTTPやHTTPSを使ってサーバーと通信します。",
        example: "ユーザーがブラウザに example.com と入力すると、DNSが接続先を探し、サーバーからWebページが返ってきます。企業サイトやブログ、ECサイトなどで必ず使われます。",
        nextTerms: ["DNS"],
      },
      {
        name: "DNS",
        summary: "ドメイン名をIPアドレスに変換する仕組み。",
        meaning: "DNSは、ドメイン名とIPアドレスを対応させる仕組みです。人が覚えやすいドメインを、コンピューターが接続先として使えるIPアドレスへ変換します。",
        why: "ブラウザが正しいサーバーへ接続するために必要です。DNSがないと、ドメインを入力してもどのサーバーに行けばよいか分かりません。",
        relations: "DNSはドメインと深く関係します。DNSで接続先が分かったあと、HTTPやHTTPSでサーバーと通信します。",
        example: "example.com にアクセスすると、まずDNSが接続先のIPアドレスを調べます。その後、ブラウザがそのサーバーへページのデータをリクエストします。",
        nextTerms: ["HTTP"],
      },
      {
        name: "HTTP",
        summary: "ブラウザとサーバーが情報をやり取りするためのルール。",
        meaning: "HTTPは、ブラウザとサーバーがWebページのデータをやり取りするための通信ルールです。ブラウザが「このページをください」と頼み、サーバーがHTMLや画像などを返します。",
        why: "Webページを表示するための共通ルールとして必要です。ルールが決まっているから、さまざまなブラウザやサーバーが同じように通信できます。",
        relations: "HTTPはDNSで見つけたサーバーに対して使われます。HTTPSはHTTPに暗号化を加えた安全な通信です。HTML、CSS、JavaScriptもHTTPで取得されます。",
        example: "ニュースサイトを開くと、ブラウザはHTTPリクエストを送り、記事ページのHTML、CSS、画像などを受け取って表示します。",
        nextTerms: ["HTTPS"],
      },
      {
        name: "HTTPS",
        summary: "HTTPの通信を暗号化して安全性を高めた仕組み。",
        meaning: "HTTPSは、HTTPの通信を暗号化して安全にした仕組みです。通信内容を第三者に読み取られにくくし、接続先のWebサイトが本物か確認する助けにもなります。",
        why: "ログイン情報、問い合わせ内容、購入情報などを安全に扱うために必要です。現在の公開サイトでは、個人情報を扱わないページでもHTTPSを使うことが一般的です。",
        relations: "HTTPSはHTTPを土台にし、SSL / TLSによって暗号化します。ドメイン、DNS、Webサーバーの設定とも関係します。",
        example: "ECサイトでクレジットカード情報を入力するとき、URLが https:// で始まっていれば通信が暗号化されています。ブラウザの鍵マークも目印です。",
        nextTerms: ["ローカルホスト"],
      },
      {
        name: "ローカルホスト",
        summary: "自分のパソコン自身を指す開発用の接続先。",
        meaning: "ローカルホストは、自分のパソコン自身を表す名前です。Web制作では、公開前のサイトやアプリを自分のパソコン上で動かして確認するときによく使います。",
        why: "本番公開する前に、安全に動作確認をするために必要です。インターネット上に公開しなくても、ブラウザで開いて表示や動きをチェックできます。",
        relations: "ローカルホストは開発環境と関係します。ローカルホストで確認したものを、ステージング環境でさらに確認し、最後に本番環境へデプロイします。",
        example: "開発中に http://localhost:3000 をブラウザで開き、作成中の画面や検索機能、ボタンの動作を確認することがあります。",
        nextTerms: ["開発環境"],
      },
      {
        name: "開発環境",
        summary: "制作中のサイトやアプリを作業・確認するための環境。",
        meaning: "開発環境は、WebサイトやWebアプリを作っている途中で使う環境です。自分のパソコンや開発用サーバーで、コードを書いたり動作を確認したりします。",
        why: "本番サイトに影響を出さずに作業するために必要です。失敗してもユーザーには見えない場所で試せるため、安心して修正や検証ができます。",
        relations: "開発環境ではローカルホストを使うことが多いです。作ったものはGitで管理し、ステージング環境や本番環境へ進めます。",
        example: "新しい検索機能を作るとき、まず開発環境でコードを書き、ブラウザで動きを確認します。問題がなければ次の確認環境へ進めます。",
        nextTerms: ["ステージング環境"],
      },
      {
        name: "ステージング環境",
        summary: "本番公開前に最終確認をするための環境。",
        meaning: "ステージング環境は、本番環境に近い状態で公開前の確認をするための環境です。ユーザーには見せず、関係者だけが確認することが多いです。",
        why: "本番公開前に、表示崩れ、リンク切れ、フォーム送信、データ連携などを確認するために必要です。開発環境では気づけない問題を見つけやすくなります。",
        relations: "ステージング環境は開発環境と本番環境の間にあります。デプロイの流れ、環境変数、Webサーバー設定とも関係します。",
        example: "キャンペーンページを公開する前に、ステージング環境で社内確認を行い、文章や画像、フォームの動きをチェックしてから本番公開します。",
        nextTerms: ["本番環境"],
      },
      {
        name: "本番環境",
        summary: "実際のユーザーがアクセスする公開中の環境。",
        meaning: "本番環境は、実際のユーザーがアクセスする公開中のサイトやアプリの環境です。会社サイト、ECサイト、予約システムなど、外部の人が使う場所を指します。",
        why: "完成したWebサイトやWebアプリをユーザーに届けるために必要です。本番環境では安全性、表示速度、安定性、正しいデータ管理が特に重要になります。",
        relations: "本番環境はデプロイ先であり、ドメイン、DNS、HTTPS、Webサーバー、CDN、アクセス解析などと関係します。開発環境やステージング環境とは設定を分けます。",
        example: "企業サイトの https://example.com は本番環境です。ユーザーが実際に閲覧し、問い合わせフォームを送信するため、ミスがないよう慎重に運用します。",
        nextTerms: ["静的コンテンツ"],
      },
    ],
  },
  {
    id: "content",
    eyebrow: "Content",
    title: "コンテンツ",
    description: "Webサイトで表示される中身の種類と管理方法を学びましょう。",
    terms: [
      {
        name: "静的コンテンツ",
        summary: "誰が見ても基本的に同じ内容が表示されるコンテンツ。",
        meaning: "静的コンテンツは、あらかじめ作られたHTML、CSS、画像、PDFなどのファイルをそのまま配信するものです。見る人や時間によって内容が変わりにくいのが特徴です。",
        why: "表示が速く、仕組みもシンプルなので、会社案内、ブログ記事、資料ページなどに向いています。サーバーの負荷も比較的軽くできます。",
        relations: "SSGは静的コンテンツを事前に作る考え方です。CDNやキャッシュと組み合わせると、さらに高速に配信できます。",
        example: "会社の概要ページや利用規約ページは、更新頻度が低く、多くの人に同じ内容を見せるため、静的コンテンツとして公開されることがよくあります。",
        nextTerms: ["動的コンテンツ"],
      },
      {
        name: "動的コンテンツ",
        summary: "ユーザーや状況に応じて内容が変わるコンテンツ。",
        meaning: "動的コンテンツは、ユーザー、時間、検索条件、ログイン状態などに応じて表示内容が変わるコンテンツです。サーバーやJavaScriptがデータを使って画面を作ります。",
        why: "ユーザーごとに必要な情報を出し分けるために必要です。ログイン後のマイページ、検索結果、ショッピングカートなどは動的な仕組みで作られます。",
        relations: "CSRやSSRは動的コンテンツの表示方法と関係します。CMSやデータベースから取得した内容を画面に表示することもあります。",
        example: "ECサイトで商品を検索すると、入力したキーワードに合う商品だけが表示されます。この検索結果ページは動的コンテンツの代表例です。",
        nextTerms: ["CMS"],
      },
      {
        name: "CMS",
        summary: "専門知識が少なくてもWebサイトの内容を管理できる仕組み。",
        meaning: "CMSは、記事や画像などのコンテンツを管理するためのシステムです。管理画面から文章を入力したり画像を追加したりして、Webサイトを更新できます。",
        why: "HTMLを直接編集しなくてもサイトを更新できるため、運用がしやすくなります。担当者が記事を追加するブログやニュースサイトで特に便利です。",
        relations: "CMSで管理した内容は、静的コンテンツとして生成されたり、動的コンテンツとして表示されたりします。SSG、SSR、SEOとも関係します。",
        example: "WordPressのようなCMSでは、管理画面からお知らせ記事を投稿すると、Webサイト側に新しい記事ページが表示されます。",
        nextTerms: ["HTML"],
      },
    ],
  },
  {
    id: "web-production",
    eyebrow: "Web Production",
    title: "Web制作",
    description: "画面を作るときによく使う基本用語を確認しましょう。",
    terms: [
      {
        name: "HTML",
        summary: "Webページの文章や構造を作るための言語。",
        meaning: "HTMLは、Webページの内容と構造を表すための言語です。見出し、段落、画像、リンク、リスト、フォームなど、ページに何があるのかをブラウザに伝えます。",
        why: "ブラウザや検索エンジンがページの中身を理解するために必要です。正しいHTMLを書くと、読みやすさやアクセシビリティにもつながります。",
        relations: "HTMLはCSSで見た目を整え、JavaScriptで動きを加えます。HTTPやHTTPSで取得され、ブラウザでレンダリングされます。",
        example: "ブログ記事では、タイトルをh1、本文をp、画像をimg、リンクをaタグで表します。ブラウザはそのHTMLを読み取ってページとして表示します。",
        nextTerms: ["CSS"],
      },
      {
        name: "CSS",
        summary: "Webページの見た目を整えるための言語。",
        meaning: "CSSは、HTMLで作った要素の見た目を整えるための言語です。文字色、余白、背景、レイアウト、カードの形、レスポンシブ対応などを指定できます。",
        why: "情報を読みやすく、使いやすく見せるために必要です。同じHTMLでも、CSSによって印象や操作のしやすさが大きく変わります。",
        relations: "CSSはHTMLに対して見た目を与えます。JavaScriptでクラスを付け替えると、CSSのスタイルを切り替えて開閉表示や強調表示を作れます。",
        example: "このサイトでは、用語カードの白い背景、青い見出し、グレーの説明文、余白やグリッド配置をCSSで指定しています。",
        nextTerms: ["JavaScript"],
      },
      {
        name: "JavaScript",
        summary: "Webページに動きや操作性を加えるための言語。",
        meaning: "JavaScriptは、Webページに動きや操作性を加えるためのプログラミング言語です。クリック、入力、検索、表示の切り替えなどを作れます。",
        why: "静的なページを使いやすいアプリのようにするために必要です。HTMLとCSSだけでは難しいリアルタイム検索やカードの開閉を実装できます。",
        relations: "JavaScriptはHTMLを生成・変更し、CSSクラスを切り替えて見た目を変えます。フレームワークはJavaScript開発を効率化します。",
        example: "このサイトでは、用語データの配列からカードを自動生成し、検索ボックスに入力された文字に合わせてカードを絞り込んでいます。",
        nextTerms: ["フレームワーク"],
      },
      {
        name: "フレームワーク",
        summary: "開発に必要な仕組みをまとめた便利な土台。",
        meaning: "フレームワークは、Webアプリを作るためによく使う仕組みをまとめた開発の土台です。画面の部品化、データ管理、ページ遷移などを効率よく扱えます。",
        why: "規模が大きいWebアプリを整理して作るために必要です。決まった書き方に沿って開発できるため、チーム開発もしやすくなります。",
        relations: "多くのフロントエンドフレームワークはJavaScriptを土台にしています。CSR、SSR、SSG、ISRのようなレンダリング方式とも関係します。",
        example: "React、Vue、Next.jsなどを使うと、ヘッダーや用語カードのような部品を再利用しながらECサイトや管理画面を作れます。",
        nextTerms: ["CSR"],
      },
    ],
  },
  {
    id: "rendering",
    eyebrow: "Rendering",
    title: "レンダリング",
    description: "Webページがどこで、どのタイミングで作られるのかを学びましょう。",
    terms: [
      {
        name: "CSR",
        summary: "ブラウザ側でJavaScriptを使って画面を作る方法。",
        meaning: "CSRはClient Side Renderingの略で、ブラウザ側でJavaScriptを動かして画面を作る方法です。最初に少ないHTMLを受け取り、その後にデータを取得して画面を組み立てます。",
        why: "ページ遷移や操作をアプリのように滑らかにしたいときに必要です。ユーザーの操作に合わせて画面を細かく変えやすくなります。",
        relations: "CSRはJavaScriptやフレームワークと深く関係します。SSRやSSGとは、画面を作る場所やタイミングが違います。",
        example: "管理画面で一覧を絞り込んだり、地図アプリで表示範囲を変えたりするとき、CSRによって画面が動的に更新されます。",
        nextTerms: ["SSR"],
      },
      {
        name: "SSR",
        summary: "サーバー側でHTMLを作ってからブラウザへ返す方法。",
        meaning: "SSRはServer Side Renderingの略で、サーバー側でHTMLを作ってブラウザに返す方法です。ブラウザは受け取ったHTMLをすぐに表示できます。",
        why: "初期表示を速くしたい場合や、検索エンジンに内容を伝えやすくしたい場合に役立ちます。ユーザーごとに内容が変わるページにも向いています。",
        relations: "SSRは動的コンテンツ、Webサーバー、HTTP / HTTPSと関係します。CSRよりサーバーの処理が増えることがあります。",
        example: "ログイン状態に応じて表示が変わるマイページや、検索結果ページをサーバーで作って返す場合にSSRが使われます。",
        nextTerms: ["SSG"],
      },
      {
        name: "SSG",
        summary: "公開前にHTMLを作っておく方法。",
        meaning: "SSGはStatic Site Generationの略で、サイトを公開する前にHTMLを作っておく方法です。アクセス時にはできあがった静的ファイルを配信します。",
        why: "表示が速く、サーバーの処理も少なくできるため、更新頻度が低いページに向いています。セキュリティ面でも比較的シンプルに運用できます。",
        relations: "SSGは静的コンテンツ、ビルド、CDN、キャッシュと相性が良いです。SSRとはHTMLを作るタイミングが違います。",
        example: "ブログ、ドキュメントサイト、会社案内ページなどは、ビルド時にHTMLを作ってCDNから配信することがあります。",
        nextTerms: ["ISR"],
      },
      {
        name: "ISR",
        summary: "静的ページを必要に応じて作り直す方法。",
        meaning: "ISRはIncremental Static Regenerationの略で、静的ページを使いながら、必要なタイミングで新しいページに作り直す方法です。",
        why: "静的コンテンツの速さを活かしつつ、内容の更新にも対応するために必要です。大量のページがあるサイトでも効率よく更新できます。",
        relations: "ISRはSSGを発展させた考え方です。CMS、キャッシュ、CDN、ビルドとも関係します。",
        example: "商品ページが何千件もあるECサイトで、アクセスされたページだけを一定時間ごとに作り直すような使い方があります。",
        nextTerms: ["Git"],
      },
    ],
  },
  {
    id: "development",
    eyebrow: "Development",
    title: "開発",
    description: "WebサイトやWebアプリを作って公開する流れに関わる用語を学びましょう。",
    terms: [
      {
        name: "Git",
        summary: "ファイルの変更履歴を記録して管理する仕組み。",
        meaning: "Gitは、コードやファイルの変更履歴を記録して管理するための仕組みです。いつ、誰が、どこを変更したかを追いやすくなります。",
        why: "間違えた変更を戻したり、複数人で安全に開発したりするために必要です。Web制作でもWebアプリ開発でも基本の道具です。",
        relations: "Gitで管理したコードは、ビルドやデプロイの流れにつながります。チーム開発ではGitHubなどのサービスもよく使われます。",
        example: "新しい機能を作る前にブランチを作り、作業後にレビューしてから本番用のコードに取り込む、という流れで使われます。",
        nextTerms: ["ビルド"],
      },
      {
        name: "ビルド",
        summary: "公開しやすい形にファイルを変換・整理する作業。",
        meaning: "ビルドは、開発中のコードをブラウザやサーバーで動かしやすい形に変換する作業です。ファイルをまとめたり、軽くしたり、静的ページを生成したりします。",
        why: "開発しやすい書き方と、本番で速く安定して動く形は違うことが多いため必要です。公開前の準備として重要です。",
        relations: "ビルドはフレームワーク、SSG、ISR、環境変数、デプロイと関係します。Gitに保存されたコードからビルドすることが多いです。",
        example: "Next.jsのサイトでは、公開前にビルドを実行して、必要なHTMLやJavaScriptファイルを生成します。",
        nextTerms: ["デプロイ"],
      },
      {
        name: "デプロイ",
        summary: "作ったサイトやアプリを公開環境へ反映すること。",
        meaning: "デプロイは、作成したWebサイトやWebアプリをユーザーがアクセスできる場所へ配置し、公開する作業です。",
        why: "開発したものを実際に使える状態にするために必要です。デプロイしない限り、ユーザーはサイトを見ることができません。",
        relations: "デプロイはGit、ビルド、Webサーバー、CDN、環境変数と関係します。公開後はアクセス解析やSEOの確認も行います。",
        example: "GitHubにコードを送ると、自動でビルドされ、VercelやNetlifyなどに公開される流れはデプロイの一例です。",
        nextTerms: ["環境変数"],
      },
      {
        name: "環境変数",
        summary: "環境ごとに変わる設定値をコードの外で管理する仕組み。",
        meaning: "環境変数は、APIキー、接続先URL、公開環境と開発環境の違いなどをコードの外で管理するための設定値です。",
        why: "秘密情報をコードに直接書かないため、また環境ごとの設定を切り替えやすくするために必要です。",
        relations: "環境変数はビルドやデプロイのときに使われます。CMS、アクセス解析、メールサーバーなど外部サービスの設定にも関係します。",
        example: "問い合わせフォームからメールを送るアプリでは、メールサービスのAPIキーを環境変数に入れて安全に扱います。",
        nextTerms: ["Webサーバー"],
      },
    ],
  },
  {
    id: "infrastructure",
    eyebrow: "Infrastructure",
    title: "インフラ・運用",
    description: "Webサイトを公開し、速く安全に運用するための用語を学びましょう。",
    terms: [
      {
        name: "Webサーバー",
        summary: "ブラウザからのリクエストに応じてWebページを返すサーバー。",
        meaning: "Webサーバーは、ブラウザから届いたリクエストに応じてHTML、CSS、画像などを返す役割を持つサーバーです。",
        why: "Webサイトをインターネット上で公開するために必要です。ユーザーがアクセスしたときに、正しいファイルやデータを返します。",
        relations: "WebサーバーはHTTP / HTTPSで通信します。ドメイン、DNS、SSL / TLS、CDNとも関係します。",
        example: "会社サイトにアクセスすると、WebサーバーがトップページのHTMLや画像をブラウザへ返します。",
        nextTerms: ["HTTP / HTTPS"],
      },
      {
        name: "HTTP / HTTPS",
        summary: "Webサーバーとブラウザが通信するときの基本ルールと安全な通信。",
        meaning: "HTTP / HTTPSは、Webサーバーとブラウザがデータをやり取りする通信の仕組みです。HTTPSはHTTPを暗号化して安全にしたものです。",
        why: "サイトを表示し、フォーム送信やログインを安全に行うために必要です。運用ではHTTPS化がほぼ必須です。",
        relations: "HTTP / HTTPSはWebサーバー、SSL / TLS、CDN、キャッシュと関係します。基礎用語のHTTP、HTTPSを運用面から見た言葉です。",
        example: "問い合わせフォームの送信内容はHTTPSで暗号化されてサーバーへ送られます。静的ファイルもHTTP / HTTPSで配信されます。",
        nextTerms: ["SSL / TLS"],
      },
      {
        name: "SSL / TLS",
        summary: "HTTPSの暗号化を支える仕組み。",
        meaning: "SSL / TLSは、通信を暗号化して安全にするための仕組みです。現在は主にTLSが使われますが、まとめてSSL / TLSと呼ばれることが多いです。",
        why: "通信内容の盗み見や改ざんを防ぎ、ユーザーが安心してサイトを使えるようにするために必要です。",
        relations: "SSL / TLSはHTTPSを支えます。ドメインに対して証明書を設定し、WebサーバーやCDNで使われます。",
        example: "独自ドメインのサイトを公開するとき、SSL証明書を設定すると https:// でアクセスできるようになります。",
        nextTerms: ["CDN"],
      },
      {
        name: "CDN",
        summary: "世界中のサーバーから近い場所のデータを配信する仕組み。",
        meaning: "CDNはContent Delivery Networkの略で、画像、CSS、JavaScriptなどをユーザーに近いサーバーから配信する仕組みです。",
        why: "表示速度を上げ、元のサーバーへの負荷を減らすために必要です。多くのユーザーがアクセスするサイトで特に役立ちます。",
        relations: "CDNは静的コンテンツ、キャッシュ、HTTPS、SSGと相性が良いです。Webサーバーの前段で使われることがあります。",
        example: "海外からも見られるサービスでは、画像やJavaScriptをCDNから配信し、ユーザーの近くから速く読み込めるようにします。",
        nextTerms: ["キャッシュ"],
      },
      {
        name: "キャッシュ",
        summary: "一度取得したデータを再利用して表示を速くする仕組み。",
        meaning: "キャッシュは、一度取得したデータを保存しておき、次回以降に再利用する仕組みです。ブラウザ、CDN、サーバーなどさまざまな場所で使われます。",
        why: "ページ表示を速くし、通信量やサーバー負荷を減らすために必要です。ただし古い内容が残ることもあるため、更新管理も大切です。",
        relations: "キャッシュはCDN、SSG、ISR、HTTP / HTTPSのヘッダー設定と関係します。静的コンテンツの配信でもよく使われます。",
        example: "一度見たサイトのロゴ画像が次回すぐ表示されるのは、ブラウザが画像をキャッシュしているためです。",
        nextTerms: ["メールサーバー"],
      },
      {
        name: "メールサーバー",
        summary: "メールの送信や受信を担当するサーバー。",
        meaning: "メールサーバーは、メールを送ったり受け取ったりするためのサーバーです。Webサイトでは問い合わせフォームや通知メールで関係します。",
        why: "ユーザーへの確認メール、管理者への通知、パスワード再設定メールなどを送るために必要です。",
        relations: "メールサーバーはドメイン設定やDNSと関係します。環境変数でメールサービスの設定値を管理することもあります。",
        example: "問い合わせフォームを送信すると、サイト管理者に通知メールが届き、ユーザーにも受付完了メールが送られることがあります。",
        nextTerms: ["アクセス解析"],
      },
      {
        name: "アクセス解析",
        summary: "サイトに来た人の行動を調べる仕組み。",
        meaning: "アクセス解析は、Webサイトにどれくらい人が来たか、どのページが見られたか、どこから来たかなどを調べる仕組みです。",
        why: "サイトを改善するために必要です。よく見られているページや離脱が多いページを知ることで、内容や導線を見直せます。",
        relations: "アクセス解析はSEO、デプロイ後の運用、JavaScriptの計測タグと関係します。環境変数で計測IDを管理することもあります。",
        example: "Google Analyticsなどを入れると、検索から来た人が多いのか、スマートフォン利用者が多いのかを確認できます。",
        nextTerms: ["SEO"],
      },
      {
        name: "SEO",
        summary: "検索エンジンに見つけてもらいやすくするための考え方。",
        meaning: "SEOはSearch Engine Optimizationの略で、検索エンジンにページ内容を正しく理解してもらい、検索結果に表示されやすくするための工夫です。",
        why: "検索からサイトに来てもらうために必要です。良い内容を書くだけでなく、HTMLの構造、表示速度、スマートフォン対応なども大切です。",
        relations: "SEOはHTML、SSR、SSG、CMS、アクセス解析、キャッシュ、CDNと関係します。ページの内容と技術面の両方が影響します。",
        example: "記事ページで分かりやすいタイトルを付け、見出しを整理し、表示速度を改善すると、検索エンジンにもユーザーにも伝わりやすくなります。",
        nextTerms: ["ドメイン", "DNS", "HTML"],
      },
    ],
  },
];

const categoryCards = document.querySelectorAll(".category-card");
const flowChart = document.querySelector(".flow-chart");
const termsContainer = document.querySelector("#termsContainer");
const termSearch = document.querySelector("#termSearch");
const noResults = document.querySelector("#noResults");
const allTermNames = termCategories.flatMap((category) => category.terms.map((term) => term.name));

categoryCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
});

const createTextElement = (tagName, className, text) => {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
};

const createSectionHeading = (category) => {
  const heading = document.createElement("div");
  heading.className = "section-heading";

  const eyebrow = createTextElement("p", "eyebrow", category.eyebrow);
  const title = createTextElement("h2", "", category.title);
  const description = createTextElement("p", "", category.description);
  const titleId = `${category.id}-title`;

  title.id = titleId;
  heading.append(eyebrow, title, description);

  return { heading, titleId };
};

const createDetailBlock = (title, text) => {
  const block = document.createElement("section");
  block.className = "term-detail-block";

  const heading = createTextElement("h4", "", title);
  const paragraph = createTextElement("p", "", text);
  block.append(heading, paragraph);

  return block;
};

const createNextTermsBlock = (nextTerms) => {
  const block = document.createElement("section");
  block.className = "term-detail-block next-terms-block";

  const heading = createTextElement("h4", "", "次に読むと理解が深まる用語");
  const flow = document.createElement("div");
  flow.className = "next-terms-flow";

  nextTerms.forEach((termName, index) => {
    const isAddedTerm = allTermNames.includes(termName);
    const item = createTextElement(isAddedTerm ? "button" : "span", "next-term", termName);

    if (isAddedTerm) {
      item.type = "button";
      item.dataset.nextTerm = termName;
      item.setAttribute("aria-label", `${termName}のカードへ移動`);
    }

    flow.append(item);

    if (index < nextTerms.length - 1) {
      const arrow = createTextElement("span", "next-term-arrow", "↓");
      arrow.setAttribute("aria-hidden", "true");
      flow.append(arrow);
    }
  });

  block.append(heading, flow);
  return block;
};

const createTermCard = (term) => {
  const card = document.createElement("article");
  card.className = "term-card";
  card.dataset.termName = term.name;
  card.dataset.searchText = term.name.toLowerCase();

  const toggle = document.createElement("button");
  toggle.className = "term-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");

  const textWrap = document.createElement("span");
  const name = createTextElement("span", "term-name", term.name);
  const summary = createTextElement("span", "term-summary", term.summary);
  textWrap.append(name, summary);

  const mark = createTextElement("span", "toggle-mark", "+");
  mark.setAttribute("aria-hidden", "true");
  toggle.append(textWrap, mark);

  const detail = document.createElement("div");
  detail.className = "term-detail";
  detail.hidden = true;
  detail.append(
    createDetailBlock("意味", term.meaning),
    createDetailBlock("なぜ必要なのか", term.why),
    createDetailBlock("他の用語とのつながり", term.relations),
    createDetailBlock("実際のWebサイトではどう使われるか", term.example),
    createNextTermsBlock(term.nextTerms)
  );

  card.append(toggle, detail);
  return card;
};

const matchesSearchText = (termName, searchText) => {
  const normalizedTermName = termName.toLowerCase();
  const isShortAlphabetQuery = /^[a-z]{1,2}$/.test(searchText);

  if (isShortAlphabetQuery) {
    return normalizedTermName
      .split(/[\s/・]+/)
      .some((part) => part.startsWith(searchText));
  }

  return normalizedTermName.includes(searchText);
};

const renderTermCategories = () => {
  termCategories.forEach((category, index) => {
    const section = document.createElement("div");
    section.className = index === 0 ? "term-section" : "terms-area";

    const { heading, titleId } = createSectionHeading(category);
    section.setAttribute("aria-labelledby", titleId);
    section.append(heading);

    const grid = document.createElement("div");
    grid.className = "term-grid";

    category.terms.forEach((term) => {
      grid.append(createTermCard(term));
    });

    section.append(grid);

    termsContainer.append(section);
  });
};

const updateSearchResults = () => {
  const searchText = termSearch.value.trim().toLowerCase();
  const termCards = document.querySelectorAll(".term-card");
  const termSections = document.querySelectorAll("#termsContainer > .term-section, #termsContainer > .terms-area");
  let visibleCount = 0;

  termCards.forEach((card) => {
    const searchableText = card.dataset.searchText;
    const isMatch = matchesSearchText(searchableText, searchText);

    card.hidden = !isMatch;

    if (isMatch) {
      visibleCount += 1;
    }
  });

  termSections.forEach((section) => {
    const cards = section.querySelectorAll(".term-card");

    if (cards.length === 0) {
      return;
    }

    const hasVisibleCard = Array.from(cards).some((card) => !card.hidden);
    section.hidden = !hasVisibleCard;
  });

  noResults.hidden = visibleCount > 0;
};

renderTermCategories();

const openTermCard = (termName) => {
  const targetCard = document.querySelector(`[data-term-name="${termName}"]`);

  if (!targetCard) {
    return;
  }

  termSearch.value = "";
  updateSearchResults();

  const targetToggle = targetCard.querySelector(".term-toggle");
  const targetDetail = targetCard.querySelector(".term-detail");
  const targetMark = targetCard.querySelector(".toggle-mark");

  targetToggle.setAttribute("aria-expanded", "true");
  targetDetail.hidden = false;
  targetCard.classList.add("is-open");
  targetMark.textContent = "-";
  targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
  targetToggle.focus({ preventScroll: true });
};

flowChart.addEventListener("click", (event) => {
  const flowCard = event.target.closest("[data-flow-term]");

  if (!flowCard) {
    return;
  }

  openTermCard(flowCard.dataset.flowTerm);
});

termsContainer.addEventListener("click", (event) => {
  const nextTerm = event.target.closest("[data-next-term]");

  if (nextTerm) {
    openTermCard(nextTerm.dataset.nextTerm);
    return;
  }

  const toggle = event.target.closest(".term-toggle");

  if (!toggle) {
    return;
  }

  const card = toggle.closest(".term-card");
  const detail = card.querySelector(".term-detail");
  const mark = toggle.querySelector(".toggle-mark");
  const isOpen = toggle.getAttribute("aria-expanded") === "true";

  toggle.setAttribute("aria-expanded", String(!isOpen));
  detail.hidden = isOpen;
  card.classList.toggle("is-open", !isOpen);
  mark.textContent = isOpen ? "+" : "-";
});

termSearch.addEventListener("input", updateSearchResults);
