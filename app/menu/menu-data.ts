/*
 * Crave Crumbs menu, copied from the printed menu cards (prices in ₹).
 * Photos are cut from those cards (public/menu/). Swap in real dish photos when the shop sends them.
 */

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  desc: string;
  img: string;
  /** true when the photo is a stand-in (no photo of this exact dish yet) */
  art?: boolean;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  /** short label for the bottom bar */
  short: string;
  title: string;
  kicker: string;
  blurb: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: 'fries',
    short: 'Fries',
    title: 'Loaded Fries',
    kicker: 'CRUNCH',
    blurb: 'Hot, crispy and loaded with goodness.',
    items: [
      {
        id: 'classic-fries',
        name: 'The Crispy Classic Fries',
        price: 50,
        desc: 'Golden, crispy, lightly salted. The one that started it all.',
        img: '/menu/fry-cut.webp',
        art: true,
      },
      {
        id: 'wafer-bag',
        name: 'Wafer Bag',
        price: 50,
        desc: 'A bag of thin, crunchy wafers. Perfect for sharing (or not).',
        img: '/menu/logo.webp',
        art: true,
      },
      {
        id: 'peri-crunch',
        name: 'Peri Crunch',
        price: 150,
        desc: 'Crispy fries and crunchy bites tossed in a fiery peri peri kick.',
        img: '/menu/fries-nuggets.webp',
      },
      {
        id: 'melting-cheese',
        name: 'Melting Cheeses Bowl',
        price: 150,
        desc: 'A bowl of fries drowned in rich, melting cheese sauce.',
        img: '/menu/fries-cheese.webp',
      },
      {
        id: 'tandoori-twist',
        name: 'Tandoori Twist',
        price: 150,
        desc: 'Loaded fries with a smoky tandoori twist and creamy drizzle.',
        img: '/menu/fries-bowl.webp',
      },
      {
        id: 'masala-blaze',
        name: 'Masala Blaze Crumbs Special',
        price: 200,
        desc: 'Our signature loaded bowl: masala-spiced, cheesy and fully stacked.',
        img: '/menu/fries-bowl.webp',
        tag: 'House special',
      },
    ],
  },
  {
    id: 'bowls',
    short: 'Bowls',
    title: 'Crave Bowls',
    kicker: 'SWEET',
    blurb: 'Chocolate dessert bowls, all at ₹130.',
    items: [
      {
        id: 'cocoa-velvet',
        name: 'Cocoa Velvet Bowl',
        price: 130,
        desc: 'Smooth, velvety cocoa layered with chocolate crunch.',
        img: '/menu/bowl-pearls.webp',
      },
      {
        id: 'melted-magic',
        name: 'Melted Magic Bowl',
        price: 130,
        desc: 'Warm melted chocolate swirled with white chocolate.',
        img: '/menu/bowl-cherry.webp',
      },
      {
        id: 'nutte-delight',
        name: 'Nutte Delight Bowl',
        price: 130,
        desc: 'For the hazelnut-chocolate lovers. Rich, nutty, gooey.',
        img: '/menu/bowl-sprinkle.webp',
      },
      {
        id: 'kitkat-break',
        name: 'KitKat Break Bowl',
        price: 130,
        desc: 'Chocolate bowl loaded with KitKat chunks and choco balls.',
        img: '/menu/bowl-kitkat.webp',
      },
      {
        id: 'oreo-madness',
        name: 'Oreo Madness Bowl',
        price: 130,
        desc: 'Cookies-and-cream chaos with crushed Oreos on top.',
        img: '/menu/bowl-oreo.webp',
      },
    ],
  },
  {
    id: 'signature',
    short: 'Signature',
    title: 'Signature Bowls',
    kicker: 'PREMIUM',
    blurb: 'Our biggest, most loaded dessert bowls.',
    items: [
      {
        id: 'almond-cocoa',
        name: 'Almond Cocoa Dream',
        price: 200,
        desc: 'Dark cocoa bowl finished with roasted almond crunch.',
        img: '/menu/bowl-cherry.webp',
      },
      {
        id: 'kunafa-paradise',
        name: 'Crunchy Kunafa Paradise',
        price: 200,
        desc: 'Crispy kunafa crunch meets creamy chocolate.',
        img: '/menu/bowl-pearls.webp',
      },
      {
        id: 'tira-crunch',
        name: 'The Tira Crunch Bowl',
        price: 200,
        desc: 'A tiramisu-inspired bowl with coffee notes and crunch.',
        img: '/menu/bowl-kitkat.webp',
      },
      {
        id: 'ferrero-royale',
        name: 'Ferrero Royale',
        price: 250,
        desc: 'Hazelnut, chocolate and golden-wrapper indulgence.',
        img: '/menu/bowl-pearls.webp',
      },
      {
        id: 'chocolate-overload',
        name: 'Chocolate Overload',
        price: 250,
        desc: 'Chocolate on chocolate on chocolate. You were warned.',
        img: '/menu/bowl-oreo.webp',
      },
      {
        id: 'crave-special',
        name: "Crave Crumb's Special",
        price: 250,
        desc: 'The house favourite: everything we love in one bowl.',
        img: '/menu/bowl-sprinkle.webp',
        tag: 'House special',
      },
    ],
  },
];

export const ALL_ITEMS = MENU.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id })));
