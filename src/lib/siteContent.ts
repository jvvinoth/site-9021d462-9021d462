// Site content and data for 滋賀県アパレルショップ

export const siteContent = {
  meta: {
    title: '滋賀県アパレルショップ',
    description: '滋賀から届ける、everyday elegance。タイムレスなデザインと上質な素材で、あなたの日常に洗練を。流行に左右されない、本当に長く着られる服だけを。',
    lang: 'ja',
  },

  header: {
    logo: '滋賀アパレル',
    nav: [
      { label: 'ホーム', href: '#hero' },
      { label: 'コレクション', href: '#featured' },
      { label: '商品一覧', href: '#products' },
      { label: 'ブランド', href: '#philosophy' },
      { label: 'お問い合わせ', href: '#contact' },
    ],
  },

  hero: {
    badge: '2024 Spring Collection',
    headline: '流行に左右されない、<br/>本当に長く着られる服だけを。',
    subtext: '滋賀から届ける、everyday elegance。タイムレスなデザインと上質な素材で、あなたの日常に洗練を。',
    primaryCta: '新着アイテムを見る',
    secondaryCta: 'コレクション一覧',
    heroImage: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80',
  },

  featured: {
    overline: '今季のおすすめ',
    heading: 'Featured Selection',
    products: [
      {
        id: 1,
        name: 'リネンブレンドシャツ',
        category: 'Tops',
        price: '¥18,000',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 2,
        name: 'ウールカシミヤニット',
        category: 'Knitwear',
        price: '¥24,000',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 3,
        name: 'テーパードチノパンツ',
        category: 'Bottoms',
        price: '¥16,500',
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 4,
        name: 'レザートートバッグ',
        category: 'Accessories',
        price: '¥32,000',
        image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  products: {
    heading: 'すべてのアイテム',
    filters: ['すべて', 'レディース', 'メンズ', 'アクセサリー', '新着'],
    items: [
      {
        id: 5,
        name: 'オーガニックコットンTシャツ',
        category: 'Tops',
        price: '¥8,500',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
        tags: ['レディース', '新着'],
      },
      {
        id: 6,
        name: 'ウールコート',
        category: 'Outerwear',
        price: '¥48,000',
        image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=800&q=80',
        tags: ['レディース'],
      },
      {
        id: 7,
        name: 'シルクスカーフ',
        category: 'Accessories',
        price: '¥12,000',
        image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
        tags: ['アクセサリー'],
      },
      {
        id: 8,
        name: 'デニムジャケット',
        category: 'Outerwear',
        price: '¥22,000',
        image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
        tags: ['メンズ', '新着'],
      },
      {
        id: 9,
        name: 'カシミヤストール',
        category: 'Accessories',
        price: '¥28,000',
        image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80',
        tags: ['アクセサリー'],
      },
      {
        id: 10,
        name: 'レザーベルト',
        category: 'Accessories',
        price: '¥9,800',
        image: 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?auto=format&fit=crop&w=800&q=80',
        tags: ['アクセサリー', 'メンズ'],
      },
      {
        id: 11,
        name: 'リネンワンピース',
        category: 'Dresses',
        price: '¥26,000',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
        tags: ['レディース', '新着'],
      },
      {
        id: 12,
        name: 'コットンシャツドレス',
        category: 'Dresses',
        price: '¥19,500',
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
        tags: ['レディース'],
      },
      {
        id: 13,
        name: 'メリノウールセーター',
        category: 'Knitwear',
        price: '¥21,000',
        image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
        tags: ['メンズ'],
      },
      {
        id: 14,
        name: 'シルクブラウス',
        category: 'Tops',
        price: '¥24,500',
        image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80',
        tags: ['レディース', '新着'],
      },
      {
        id: 15,
        name: 'ウールトラウザー',
        category: 'Bottoms',
        price: '¥28,000',
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
        tags: ['メンズ'],
      },
      {
        id: 16,
        name: 'レザーグローブ',
        category: 'Accessories',
        price: '¥15,500',
        image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80',
        tags: ['アクセサリー'],
      },
    ],
  },

  philosophy: {
    overline: 'Our Philosophy',
    heading: '時を超える価値を、<br/>日常に',
    body: [
      'トレンドは移り変わりますが、本当に良いものは時を超えて愛され続けます。私たちは流行を追いかけるのではなく、10年後も着続けられる普遍的なデザインと、触れるたびに心地よさを感じる上質な素材にこだわります。',
      '滋賀の静かな環境の中で、一つひとつ丁寧に選び抜かれたアイテムたち。それは単なる服ではなく、あなたの日常に寄り添い、共に歳を重ねていくパートナーです。',
      'Everyday elegance — それは特別な日のためではなく、日々の暮らしの中で感じる洗練された心地よさ。私たちはそんな価値を、滋賀からお届けします。',
    ],
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
  },

  contact: {
    overline: 'Get in Touch',
    heading: 'お問い合わせ',
    subtext: 'ご質問やご相談がございましたら、お気軽にお問い合わせください。オンラインストアでのご注文も承っております。',
    form: {
      namePlaceholder: 'お名前',
      emailPlaceholder: 'メールアドレス',
      messagePlaceholder: 'メッセージをご記入ください',
      submitButton: '送信する',
    },
    info: [
      {
        label: '営業時間',
        value: '10:00 - 18:00（水曜定休）',
      },
      {
        label: 'メール',
        value: 'info@shiga-apparel.jp',
      },
      {
        label: '所在地',
        value: '滋賀県大津市',
      },
    ],
  },

  footer: {
    tagline: '滋賀から届ける、everyday elegance',
    sections: [
      {
        title: 'ショップ',
        links: [
          { label: '新着アイテム', href: '#featured' },
          { label: 'すべての商品', href: '#products' },
          { label: 'ブランドストーリー', href: '#philosophy' },
        ],
      },
      {
        title: 'サポート',
        links: [
          { label: 'お問い合わせ', href: '#contact' },
          { label: '配送について', href: '#' },
          { label: '返品・交換', href: '#' },
        ],
      },
      {
        title: 'フォロー',
        links: [
          { label: 'Instagram', href: '#' },
          { label: 'Facebook', href: '#' },
          { label: 'Twitter', href: '#' },
        ],
      },
    ],
    copyright: '© 2024 滋賀県アパレルショップ. All rights reserved.',
  },
} as const;

export type SiteContent = typeof siteContent;
