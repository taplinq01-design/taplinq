/* Pizza Studio SOBO digital menu. Edit prices/dishes here; the page picks them up automatically.
   Section photos: /public/pizza-studio-sobo/menu/<section id>.webp (menu photos + free Unsplash photos for dough balls, garlic bread, labneh).
   Content follows the printed menu (The Bestsellers PDF); only obvious spelling slips were tidied. */

export type Dish = { name: string; price?: number; desc?: string };
export type Section = {
  id: string;
  title: string;
  /** short line under the title, shown inside the opened section */
  intro?: string;
  /** shown after the dishes (e.g. "Served with") */
  footnote?: string;
  /** one price for the whole group (dishes then show no price) */
  groupPrice?: number;
  items: Dish[];
};

export const MENU: Section[] = [
  {
    id: 'bestseller',
    title: 'The Bestseller',
    items: [
      { name: 'The Studio Margherita', price: 220, desc: 'Classic Neapolitan pizza with San Marzano tomato sauce, mozzarella cheese, basil, and an extra virgin olive oil drizzle.' },
      { name: 'Studio Spice Supremo', price: 320, desc: 'San Marzano tomato sauce, mozzarella, jalapeños, bell peppers, red paprika, onions, finished with a spicy dip and EVOO drizzle for a bold spicy bite.' },
      { name: 'Cine Masala Mix', price: 300, desc: 'San Marzano tomato sauce, mozzarella, Indian-spiced paneer, capsicum, onions, black olives, and an EVOO drizzle. A perfect Indo-Italian fusion.' },
      { name: 'Funky Frame Farmhouse', price: 300, desc: 'San Marzano tomato sauce, mozzarella, onions, corn, capsicum, cherry tomatoes, black olives, fresh basil, and an EVOO drizzle.' },
      { name: 'Blockbuster BBQ Paneer', price: 340, desc: 'San Marzano tomato sauce with a BBQ sauce base, topped with smoky BBQ paneer, bell peppers, onions, finished with BBQ sauce and an EVOO drizzle.' },
    ],
  },
  {
    id: 'traditional',
    title: 'The Traditional',
    items: [
      { name: 'Classico Buffalina', price: 290, desc: 'San Marzano tomato sauce, fresh mozzarella cheese, basil leaves, EVOO drizzle.' },
      { name: 'Studio Signature Pizza', price: 360, desc: 'San Marzano sauce, burrata cheese, basil leaves, EVOO drizzle.' },
      { name: 'Paneer Premiere', price: 300, desc: 'San Marzano tomato sauce, tandoori paneer, onion, bell peppers, cilantro, chipotle drizzle, EVOO drizzle.' },
      { name: 'Cheesy Clapboard', price: 310, desc: 'Cream cheese sauce, mozzarella, processed cheese, cheese blend drizzle, EVOO drizzle.' },
      { name: 'Rolling Camera Corn', price: 270, desc: 'San Marzano tomato sauce, golden corn, mozzarella, jalapeño, chilli flakes, EVOO drizzle.' },
    ],
  },
  {
    id: 'panuzzo',
    title: 'Panuzzo Collection',
    intro: 'Wood-fired Neapolitan sandwich crafted with freshly baked pizza dough, filled with premium ingredients.',
    items: [
      { name: 'Director’s Caprese', price: 220, desc: 'A timeless Italian classic. Fresh mozzarella slices, house-made sun-dried tomato pesto, juicy tomato slices, fresh basil leaves, finished with extra virgin olive oil and a balsamic glaze.' },
      { name: 'Studio Bollywood Blockbuster', price: 240, desc: 'An Indian twist with bold, comforting flavours. Creamy makhani sauce, mozzarella, tandoori paneer, onions, and capsicum, finished with a drizzle of extra virgin olive oil.' },
      { name: 'Studio Cheese Chilli Corn', price: 230, desc: 'Simple, cheesy, and packed with a spicy kick. Melted mozzarella, sweet golden corn, jalapeños, and a touch of chilli oil for the perfect balance of heat and creaminess.' },
      { name: 'Studio Signature Panuzzo', price: 280, desc: 'The star of the show. Creamy burrata paired with basil pesto, jalapeños, fresh capsicum, finished with extra virgin olive oil and a balsamic glaze for a rich, indulgent bite.' },
    ],
  },
  {
    id: 'wedges',
    title: 'Wood-Fire Potato Wedges',
    footnote: 'Portion: 8–10 wedges per serving',
    items: [
      { name: 'Salted Wedges', price: 140, desc: 'Golden wood-fired potato wedges tossed with salt, herbs, and served with a signature dip.' },
      { name: 'Peri-Peri Wedges', price: 160, desc: 'Wood-fired potato wedges coated in smoky peri-peri seasoning for a spicy, bold kick. Served with a signature dip.' },
    ],
  },
  {
    id: 'hot-selling',
    title: 'Hot Selling Items',
    items: [
      { name: 'Studio Signature Pomodoro Dough Balls', price: 230, desc: 'Six golden wood-fired dough balls tossed in house-made sun-dried tomato pesto, and herbs for a bold Mediterranean flavour.' },
    ],
  },
  {
    id: 'dough-balls',
    title: 'Studio Dough Balls',
    items: [
      { name: 'Studio Garlic Dough Balls', price: 160, desc: 'Freshly baked Neapolitan dough balls tossed in roasted garlic butter, parsley, and herbs. Served with Pizza Studio signature dip.' },
      { name: 'Peri Peri Labneh Balls', price: 190, desc: 'Soft wood-fired dough balls coated in spicy peri-peri butter, herbs, and finished with a touch of chilli flakes.' },
      { name: 'Studio Click Dough Balls', price: 180, desc: 'Freshly baked dough balls filled with molten mozzarella, tossed in house sauce and topped with chopped basil.' },
      { name: 'Veggie Burst Dough Balls', price: 200, desc: 'Wood-fired dough balls stuffed with mozzarella, bell peppers, onions, sweet corn, jalapeños, and Italian herbs.' },
    ],
  },
  {
    id: 'garlic-bread',
    title: 'Studio Garlic Bread',
    items: [
      { name: 'Classic Studio Garlic Bread', price: 160, desc: 'Toasted artisan bread finished with garlic herb butter, and fresh parsley.' },
      { name: 'Cheesy Spotlight Garlic Bread', price: 180, desc: 'Our signature garlic bread loaded with melted mozzarella, garlic butter, herbs.' },
      { name: 'Farm Garlic Bread', price: 200, desc: 'Garlic bread topped with mozzarella, bell peppers, onions, sweet corn, jalapeños, olives, and Italian herbs.' },
    ],
  },
  {
    id: 'labneh',
    title: 'Artisan Labneh & Sourdough',
    intro: 'Select any one, ₹220. Two handcrafted labneh balls served with two toasted sesame or plain sourdough slices, finished with extra virgin olive oil.',
    groupPrice: 220,
    footnote: 'Served with: 2 toasted sesame or plain sourdough slices · 2 handcrafted labneh balls · extra virgin olive oil',
    items: [
      { name: 'Mediterranean Za’atar Labneh', desc: 'Creamy labneh coated with za’atar, toasted sesame, and a drizzle of extra virgin olive oil.' },
      { name: 'Tuscan Sun Labneh', desc: 'Labneh rolled in sun-dried tomatoes, oregano, roasted garlic, and olive oil.' },
      { name: 'Peri Studio Labneh', desc: 'Creamy labneh finished with Pizza Studio’s spicy peri-peri seasoning and Italian herbs.' },
      { name: 'Olive Garden Labneh', desc: 'Labneh coated with chopped black olives, oregano, herbs, and extra virgin olive oil.' },
      { name: 'Jalapeño Ball', desc: 'Labneh coated with chopped jalapeño, oregano, herbs, and extra virgin olive oil.' },
    ],
  },
  {
    id: 'calzones',
    title: 'Wood Fired Calzones',
    items: [
      { name: 'Stuffed Stellar Calzone', price: 190, desc: 'A folded Neapolitan pocket stuffed with mozzarella, fresh vegetables, Pizza Studio signature sauce, herbs, and baked until golden.' },
      { name: 'Cheesy Onion Fold Calzone', price: 170, desc: 'Wood-fired calzone filled with caramelized onions, mozzarella, herbs, and garlic butter for a rich, cheesy finish.' },
    ],
  },
  {
    id: 'pesto',
    title: 'Pesto Collection',
    items: [
      { name: 'Studio Shot Pesto', price: 290, desc: 'Fresh basil pesto, mozzarella, bell peppers, cherry tomatoes, finished with our signature spicy drizzle and extra virgin olive oil.' },
      { name: 'Verdura Pomodoro Pesto', price: 350, desc: 'Sun-dried tomato pesto, mozzarella, bell peppers, cherry tomatoes, black olives, and an extra virgin olive oil drizzle.' },
      { name: 'Burrata Pomodoro Pesto', price: 380, desc: 'Rich sun-dried tomato pesto topped with creamy burrata cheese, finished with an extra virgin olive oil drizzle for a luxurious finish.' },
    ],
  },
];
