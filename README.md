# 滋賀県アパレルショップ

高品質でタイムレスなファッションアイテムを提供する滋賀県のアパレルショップのマーケティングサイト。

## ✨ 特徴

- 🎨 **洗練されたデザイン**: エディトリアルスタイルの美しいレイアウト
- 📱 **完全レスポンシブ**: モバイルファーストのアプローチ
- ⚡ **高速パフォーマンス**: Vite + Reactによる最適化
- 🎭 **スムーズなアニメーション**: スクロール連動のリビールエフェクト
- 🎯 **アクセシビリティ**: セマンティックHTMLと適切なARIAラベル

## 🚀 技術スタック

- **フレームワーク**: Vite + React 18 + TypeScript
- **スタイリング**: Tailwind CSS
- **アイコン**: Lucide React
- **フォント**: Cormorant Garamond (見出し) + Inter (本文)

## 📦 セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションプレビュー
npm run preview
```

## 🎨 デザインシステム

### カラーパレット

- **Primary**: #2C2416 (深い温かみのあるチャコール)
- **Secondary**: #6B5D4F (温かみのあるトープ)
- **Accent**: #B8956A (ソフトゴールド)
- **Background**: #FAF8F5 (温かみのあるオフホワイト)
- **Surface**: #F0EDE7 (ライトウォームグレー)

### タイポグラフィ

- **見出し**: Cormorant Garamond (エレガントなセリフ体)
- **本文**: Inter (読みやすいサンセリフ体)

## 📁 プロジェクト構造

```
src/
├── components/          # UIコンポーネント
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── FeaturedProducts.tsx
│   ├── ProductGrid.tsx
│   ├── PhilosophySection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── lib/                # データとユーティリティ
│   └── siteContent.ts  # サイトコンテンツとデータ
├── App.tsx             # メインアプリケーション
├── main.tsx            # エントリーポイント
└── index.css           # グローバルスタイル
```

## 🎯 セクション構成

1. **Hero** - ブランドステートメントとCTA
2. **Featured Products** - 注目の4アイテム
3. **Product Grid** - フィルター可能な全商品カタログ
4. **Philosophy** - ブランドストーリーと哲学
5. **Contact** - お問い合わせフォームと情報
6. **Footer** - ナビゲーションとソーシャルリンク

## 🔧 カスタマイズ

サイトコンテンツを変更するには `src/lib/siteContent.ts` を編集してください。
すべてのコピー、価格、画像URLが一箇所で管理されています。

カラーテーマを変更するには:
- `src/index.css` の `:root` カスタムプロパティ
- `tailwind.config.js` の `theme.extend.colors`

## 📱 レスポンシブブレークポイント

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 デプロイ

### Vercel (推奨)

```bash
npm run build
# distフォルダをデプロイ
```

Vercelでは自動的にビルド設定が検出されます。

## 📝 ライセンス

© 2024 滋賀県アパレルショップ. All rights reserved.

---

**Built with MonstarX** 🚀
