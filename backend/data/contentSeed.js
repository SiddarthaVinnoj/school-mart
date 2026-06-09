const Feature = require('../models/Feature');
const Testimonial = require('../models/Testimonial');
const Faq = require('../models/Faq');

const features = [
  {
    title: 'Fast Delivery',
    description: 'Get your orders delivered within 2-3 business days',
    iconName: 'FaShippingFast',
    color: 'blue',
    order: 0,
  },
  {
    title: 'Secure Payment',
    description: '100% secure payment with multiple payment options',
    iconName: 'FaShieldAlt',
    color: 'green',
    order: 1,
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock customer support for all your queries',
    iconName: 'FaHeadset',
    color: 'purple',
    order: 2,
  },
  {
    title: 'Best Prices',
    description: 'Competitive pricing with regular discounts and offers',
    iconName: 'FaMoneyBillWave',
    color: 'orange',
    order: 3,
  },
  {
    title: 'Easy Returns',
    description: 'Hassle-free 7-day return policy on all products',
    iconName: 'FaUndo',
    color: 'red',
    order: 4,
  },
  {
    title: 'Quality Assured',
    description: 'All products are verified and quality checked',
    iconName: 'FaAward',
    color: 'indigo',
    order: 5,
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Class 12 Student',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    rating: 5,
    text: 'SchoolMart has been a lifesaver! I found all my textbooks and study materials in one place. The quality is excellent and delivery was super fast.',
    order: 0,
  },
  {
    name: 'Rahul Verma',
    role: 'Parent',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    text: 'As a parent, I appreciate the organized categories and quality products. My kids love their new school bags and art supplies from here!',
    order: 1,
  },
  {
    name: 'Anjali Patel',
    role: 'JEE Aspirant',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    rating: 5,
    text: 'The study materials section is amazing! Found all the reference books I needed for JEE preparation at competitive prices.',
    order: 2,
  },
];

const faqs = [
  {
    question: 'What products are available on SchoolMart?',
    answer:
      'We offer a comprehensive range of educational products including notebooks, textbooks, reference books, study materials for competitive exams, stationery items, art supplies, school bags, backpacks, lunch boxes, water bottles, and various other educational accessories. Our catalog is organized by class levels (elementary to high school) and academic streams to help you find exactly what you need.',
    order: 0,
  },
  {
    question: 'Can I filter products by class or stream?',
    answer:
      'Absolutely! Our platform is intelligently organized by class levels (1st to 12th grade) and academic streams (Science, Commerce, Arts). You can easily navigate through categories, apply filters, and use our search functionality to find products specific to your educational requirements. This makes shopping quick and efficient.',
    order: 1,
  },
  {
    question: 'Are study materials downloadable?',
    answer:
      'Currently, we focus on physical products that are delivered to your doorstep. However, we are working on introducing digital downloadable study materials, e-books, and online resources in the near future. Stay tuned to our website and subscribe to our newsletter for updates on new features and product launches.',
    order: 2,
  },
  {
    question: 'Is this platform suitable for all students?',
    answer:
      'Yes! SchoolMart caters to students of all levels - from elementary school children to high school students, as well as those preparing for competitive exams like JEE, NEET, and other entrance tests. We also serve parents looking for quality educational materials and institutions requiring bulk orders.',
    order: 3,
  },
  {
    question: 'How do I contact support?',
    answer:
      'We offer multiple ways to reach our dedicated support team. You can contact us through our Contact page form, email us at info@schoolmart.com or support@schoolmart.com, call us at +1 234 567 8900, or use our live chat feature available on the website. Our support team is available Monday to Friday, 9 AM to 6 PM, and Saturday 10 AM to 4 PM.',
    order: 4,
  },
  {
    question: 'What are your delivery and return policies?',
    answer:
      'We offer fast delivery within 2-3 business days for most locations. Shipping is free on orders above $50. We have a hassle-free 7-day return policy - if you\'re not satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange. Products must be in original condition with tags intact.',
    order: 5,
  },
  {
    question: 'Do you offer discounts for students?',
    answer:
      'Yes! We regularly offer student discounts, seasonal sales, and special promotions. Students can get up to 50% off on selected items. We also have a loyalty program where you earn points on every purchase that can be redeemed for discounts on future orders. Sign up for our newsletter to stay updated on the latest deals and offers.',
    order: 6,
  },
];

const seedHomepageData = async () => {
  try {
    const featureCount = await Feature.countDocuments();
    if (featureCount === 0) {
      await Feature.insertMany(features);
    }

    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      await Testimonial.insertMany(testimonials);
    }

    const faqCount = await Faq.countDocuments();
    if (faqCount === 0) {
      await Faq.insertMany(faqs);
    }
  } catch (error) {
    console.error('Homepage seed error:', error);
  }
};

module.exports = { seedHomepageData };
