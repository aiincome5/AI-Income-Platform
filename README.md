# 残土BANK OKINAWA

沖縄県限定の残土マッチングサービス。残土を処分したい会社と、残土が欲しい企業・農家・地主・個人をマッチングします。

## 技術スタック

- Next.js 16 (App Router / Turbopack) + TypeScript
- Tailwind CSS v4
- Prisma 6 + PostgreSQL
- 認証: bcryptjs + JWT（jose）による Cookie セッション（自前実装）
- 画像アップロード: Vercel Blob（`BLOB_READ_WRITE_TOKEN` 未設定時はローカルの `/public/uploads` に自動フォールバック）
- Google Maps JavaScript API（`@googlemaps/js-api-loader`）。APIキー未設定時は簡易表示にフォールバック
- PWA対応（manifest.webmanifest / Service Worker）

## ローカルセットアップ

PostgreSQLが必要です（ローカルにインストールするか、Neon等の無料DBを利用してください）。

```bash
npm install
cp .env.example .env   # DATABASE_URL・JWT_SECRET 等を設定
npx prisma migrate dev
npm run dev
```

http://localhost:3000 で確認できます。

## 環境変数

`.env.example` を参照してください。

- `DATABASE_URL`: PostgreSQL接続文字列
- `JWT_SECRET`: セッション署名用シークレット（本番では必ず変更）
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps JavaScript API キー（任意。未設定でも動作します）
- `NEXT_PUBLIC_SITE_URL`: OGP・サイトマップ生成用のサイトURL
- `BLOB_READ_WRITE_TOKEN`: Vercel Blobのトークン（任意。未設定時はローカル保存にフォールバック）

## Vercelへのデプロイ手順

1. **GitHubリポジトリをVercelにインポート**
   - https://vercel.com/new でこのリポジトリを選択してインポートします（Next.jsは自動検出されます）。

2. **Vercel Postgresを作成**
   - プロジェクトの `Storage` タブから `Postgres` を作成し、プロジェクトに接続します（無料枠あり）。
   - 接続すると `POSTGRES_PRISMA_URL` などの環境変数が自動追加されます。この値を `DATABASE_URL` としてプロジェクトの環境変数にも設定してください（`Settings > Environment Variables`）。

3. **Vercel Blobを作成**
   - `Storage` タブから `Blob` ストアを作成しプロジェクトに接続します（無料枠あり）。
   - 接続すると `BLOB_READ_WRITE_TOKEN` が自動的に環境変数へ追加されます。

4. **残りの環境変数を設定**
   - `JWT_SECRET`: 長いランダム文字列を設定（例: `openssl rand -base64 32`）
   - `NEXT_PUBLIC_SITE_URL`: 発行された本番URL（例: `https://your-app.vercel.app`）
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: 任意（地図機能を使う場合）

5. **デプロイ**
   - 上記を設定後、Deployを実行してください。ビルド時に `prisma generate && prisma migrate deploy && next build` が自動実行され、マイグレーションが適用されます。

以降は `claude/okinawa-soil-matching-gev36n`（またはマージ先のブランチ）にpushするたびに自動で再デプロイされます。

## 主な機能

- TOPページ（ファーストビュー・最新投稿・地図・利用方法・料金・お問い合わせ）
- 残土の投稿（住所・地図・数量・土質・写真最大10枚・搬出期限・備考）
- 検索（地図・市町村・数量・土質・投稿日）
- 投稿詳細（写真ギャラリー・地図・チャット・お気に入り・通報）
- チャット（投稿者・利用者間のみ、画像送信、日程調整）
- マイページ（投稿管理・お気に入り・チャット一覧・プロフィール変更）
- レスポンシブ対応 / PWA対応
- SEO対応（メタデータ・sitemap.xml・robots.txt・構造化データ）

## ビルド

```bash
npm run build
npm start
```
