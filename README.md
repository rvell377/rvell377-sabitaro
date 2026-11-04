# 超次元・錆び落とし職人・錆太郎

Team MMM のブラウザ向けインクリメンタルゲーム。

- 公開予定: https://rvell377.github.io/rvell377-sabitaro/ （公開完了までは利用できません）
- MMM: https://mmm2025.netlify.app/
- ご意見・バグ報告: https://forms.gle/bXgWwMnuK3eFLrjA9

## 開発と公開

Node.js 22以降で `npm run check`、`npm run build` を実行します。npm install は不要です。
`dist/` が公開用ファイルです。ローカルでHTTPサーバーを使って配信してください。
セーブ圧縮用の lz-string 1.5.0 は、従来どおり cdnjs から読み込みます。

GitHub リポジトリ `rvell377/rvell377-sabitaro` を作成し、本プロジェクトを main ブランチに push します。
Settings → Pages → Source を **GitHub Actions** に設定し、Publish game ワークフローを実行します。
以降 main への push で検証と公開が走ります。
バックアップや内部資料は公開成果物に含めません。

## セーブ移行

移転によりオリジンが変わるため、旧サイトの保存データは自動では引き継がれません。
旧ゲームの設定で「セーブ書き出し」を行い、文字列を安全に保存して、新サイトの「セーブ読み込み」で復元してください。
新サイトでの復元確認が終わるまで旧データを削除しないでください。
保存キーとセーブ処理は元版を維持しています。

## 移行元

2026-11-04 に `C:/wanwan/mmm-website/sabitaro_v011` から実行用ファイルを抽出しました。
Downloads/mac 側の旧コピーは使用していません。ゲームバランスは変更していません。
変更は MMM の戻り先を絶対URLにすることと、ローカル報告サーバーへの送信を開発ホストに限ることです。
公開サイトでは従来の Google フォームをご利用ください。

## MMM側の切り替え

新サイトの動作・セーブ復元を確認後、MMM の `wakatuya.html` のゲームリンクを
`https://rvell377.github.io/rvell377-sabitaro/` に変更します。
旧 `sabitaro_v011/` はセーブ書き出しのため当面残します。
MMMサイト自体は別の Netlify デプロイが必要です。
