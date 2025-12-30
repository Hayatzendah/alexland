export const categories = [
  {
    id: 'frozen-fruits',
    name: 'Frozen Fruits',
    slug: 'frozen-fruits',
    description: 'Premium IQF frozen fruits maintaining natural flavor and nutrients.',
    icon: '🧊🍓',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80',
    color: '#D67030',
  },
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    slug: 'fresh-fruits',
    description: 'Farm-fresh seasonal fruits exported with care and precision.',
    icon: '🍊🍇',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800&q=80',
    color: '#224434',
  },
  {
    id: 'frozen-vegetables',
    name: 'Frozen Vegetables',
    slug: 'frozen-vegetables',
    description: 'Flash-frozen vegetables preserving taste, texture, and nutrition.',
    icon: '🥦❄️',
    image: 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?w=800&q=80',
    color: '#5E7267',
  },
  {
    id: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    slug: 'fresh-vegetables',
    description: 'Premium fresh vegetables exported with care and quality assurance.',
    icon: '🥬🥕',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
    color: '#224434',
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    slug: 'french-fries',
    description: 'Golden par-fried potatoes ready for final preparation.',
    icon: '🍟',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80',
    color: '#BA5A28',
  },
  {
    id: 'dried-fruits',
    name: 'Dried Fruits',
    slug: 'dried-fruits',
    description: 'Premium dried fruits with natural flavor and extended shelf life.',
    icon: '🍇🌞',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
    color: '#D67030',
  },
];

export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id);
};

export const getCategoryBySlug = (slug) => {
  return categories.find(cat => cat.slug === slug);
};
