export type MenuItem = {
  id: string
  name: string
  category: 'Mains' | 'Salads' | 'Drinks'
  priceUZS: number
  prepMinutes: number
  description: string
}

// Teaching data. Prices are whole Uzbek sums.
export const menu: MenuItem[] = [
  { id: 'plov', name: 'Tashkent Plov', category: 'Mains', priceUZS: 55000, prepMinutes: 60,
    description: 'Rice cooked with tender beef, yellow carrots and chickpeas, finished with a whole head of roasted garlic.' },
  { id: 'shashlik', name: 'Lamb Shashlik', category: 'Mains', priceUZS: 48000, prepMinutes: 25,
    description: 'Charcoal-grilled lamb skewers served with sliced onions and fresh herbs.' },
  { id: 'manti', name: 'Manti', category: 'Mains', priceUZS: 42000, prepMinutes: 40,
    description: 'Hand-folded dumplings filled with beef and onion, steamed and served with sour cream and dill.' },
  { id: 'achichuk', name: 'Achichuk', category: 'Salads', priceUZS: 22000, prepMinutes: 10,
    description: 'Thin slices of ripe tomato, sweet onion and fresh basil. A traditional accompaniment to plov.' },
  { id: 'spring', name: 'Spring Salad', category: 'Salads', priceUZS: 25000, prepMinutes: 12,
    description: 'Cool cucumber, crisp radishes and dill in a light yogurt dressing.' },
  { id: 'tea', name: 'Green Tea', category: 'Drinks', priceUZS: 12000, prepMinutes: 5,
    description: 'Loose-leaf green tea brewed to order and served in a traditional ceramic teapot.' },
]
export const money = (amount: number) => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' UZS'
