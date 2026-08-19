# Music Panel — Cloudflare完成版

Cloudflare Pages + Pages Functions + D1 + R2 を使う構成です。

## 仕様
- 共有パスワード：文字列に `33` または `Rewrite` を含むものを許可
- MP3をR2へ保存
- 曲・場面名をD1へ保存
- PC/スマホで同じ曲一覧を共有
- ループ再生
- フェードアウト後に次曲
- 同一曲の再押下を無視
- 連打による二重再生を防止
- 緊急停止
- 音量・フェード時間調整
- 管理画面からMP3追加・場面名変更・削除

## 公開前に必要な設定
1. Cloudflareアカウントを作成
2. Pagesプロジェクトを作成し、このフォルダをGit連携またはWranglerでデプロイ
3. D1データベース `music-panel` を作成し、schema.sqlを実行
4. R2バケット `music-panel-audio` を作成
5. wrangler.toml の database_id を作成したD1のIDに変更
6. PagesのFunctionsからD1 binding `DB` とR2 binding `AUDIO` が設定されていることを確認
7. デプロイ

### 注意
この実装のパスワード条件は、指定どおり「33」または「Rewrite」を含む文字列をすべて許可します。
これは強固な個別パスワード認証ではなく、共有用の簡易ゲートです。条件そのものを知っている人は入れます。
