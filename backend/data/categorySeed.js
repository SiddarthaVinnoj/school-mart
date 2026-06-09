const Category = require('../models/Category');

const categories = [
  {
    name: 'Books',
    description: 'Textbooks, reference books, and study materials for all classes',
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=400&fit=crop',
  },
  {
    name: 'Stationery',
    description: 'Pens, pencils, notebooks, and writing supplies',
    image: 'https://images.unsplash.com/photo-1607083206968-13ec69f13d10?w=400&h=400&fit=crop',
  },
  {
    name: 'School Bags',
    description: 'Backpacks, bags, and carriers for students',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
  },
  {
    name: 'Art Supplies',
    description: 'Colors, paints, brushes, sketching materials and craft supplies',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop',
  },
  {
    name: 'Uniforms',
    description: 'School uniforms, dress materials, and accessories',
    image: 'https://images.unsplash.com/photo-1434856103304-d2b3ad36b116?w=400&h=400&fit=crop',
  },
  {
    name: 'Sports Equipment',
    description: 'Sports gear, athletic wear, and exercise equipment',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop',
  },
  {
    name: 'Lunch Boxes',
    description: 'Lunch containers, water bottles, and food carriers',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=400&fit=crop',
  },
  {
    name: 'Calculators & Tools',
    description: 'Scientific calculators, geometry tools, and mathematical instruments',
    image: 'https://images.unsplash.com/photo-1569017143520-fee877da57c3?w=400&h=400&fit=crop',
  },
  {
    name: 'Computer Accessories',
    description: 'USB drives, cables, earphones, and computer peripherals',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop',
  },
  {
    name: 'JEE/NEET Preparation',
    description: 'Study materials and reference books for competitive exams',
    image: 'https://images.unsplash.com/photo-1434330693215-b1e1d1ee9bfe?w=400&h=400&fit=crop',
  },
];

const seedCategories = async () => {
  try {
    const existingCount = await Category.countDocuments();

    if (existingCount === 0) {
      await Category.insertMany(categories);
      console.log('Categories seeded successfully:', categories.map(c => c.name));
    } else {
      console.log(`Categories already exist (${existingCount}). Seed skipped.`);
    }
  } catch (error) {
    console.error('Category seed error:', error);
  }
};

module.exports = { seedCategories };
