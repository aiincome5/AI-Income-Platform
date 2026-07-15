# 残土BANK OKINAWA

沖縄県限定の残土マッチングサービス。残土を処分したい会社と、残土が欲しい企業・農家・地主・個人をマッチングします。

## 技術スタック

- Next.js 16 (App Router / Turbopack) + TypeScript
- Tailwind CSS v4
- Prisma 6 + SQLite（本番は `DATABASE_URL` を変更すれば PostgreSQL 等に切替可能）
- 認証: bcryptjs + JWT（jose）による Cookie セッション（自前実装）
- Google Maps JavaScript API（`@googlemaps/js-api-loader`）。APIキー未設定時は簡易表示にフォールバック
- PWA対応（manifest.webmanifest / Service Worker）

## セットアップ

```bash
npm install
cp .env.example .env   # JWT_SECRET 等を設定
npx prisma migrate dev
npm run dev
```

http://localhost:3000 で確認できます。

## 環境変数

`.env.example` を参照してください。

- `DATABASE_URL`: Prisma接続文字列（デフォルトはSQLite）
- `JWT_SECRET`: セッション署名用シークレット（本番では必ず変更）
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps JavaScript API キー（任意。未設定でも動作します）
- `NEXT_PUBLIC_SITE_URL`: OGP・サイトマップ生成用のサイトURL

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
