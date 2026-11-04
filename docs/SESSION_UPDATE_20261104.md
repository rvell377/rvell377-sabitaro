# 独立公開準備

- 正本: C:/wanwan/mmm-website/sabitaro_v011
- 実行用ファイルを新規フォルダへ抽出。元プロジェクトは変更なし。
- MMMへの戻り先を https://mmm2025.netlify.app/ に変更。
- 公開ホストから localhost:3000 に報告しないよう制限。フォームは維持。
- Node検証スクリプト、公開ファイル抽出スクリプト、Pagesワークフローを追加。
- 変更前ファイルは back_ups/20261104_standalone/ に保存。
- リポジトリ作成・GitHub Pages公開・MMMリンク切り替えは未完了。

## 検証結果

- npm run check: HTML内の27個のローカル参照、BGM参照、JS構文、MMM戻り先、公開/ローカル報告分岐が合格。
- npm run build: distへの公開用ファイル抽出成功。
- Edgeの隔離プロファイルで /sabitaro/ 配下から起動。画像欠落・未捕捉例外なし。
- クリック数0→1、sbt3形式書き出し→読み込み成功。設定とクリック数を復元。
- 明示的モバイルモードで390px幅、body幅390px。
- ゲーム画面タイトルv0.1.7、内部セーブバージョン0.1.6.09は正本と同じ。
- MMMの更新案は隣接する sabitaro-mmm-migration/wakatuya.html。公開後に適用する。

## 公開完了

- 実リポジトリ名: rvell377/rvell377-sabitaro
- URL: https://rvell377.github.io/rvell377-sabitaro/
- GitHub Actions run 41777713337 が成功し、Pages公開済み。
- 公開URLを隔離Edgeで検証し、起動・画像・クリック・sbt3セーブ復元・390pxモバイル表示が正常。未捕捉例外なし。
- C:/wanwan/mmm-website/wakatuya.html のゲームリンクを新URLへ変更し、旧版セーブ書き出しリンクも併設。
- MMM側のバックアップ: 一時バックup/20261104_sabitaro_github_pages/wakatuya.html
- MMM側のNetlify再デプロイは未実施。
