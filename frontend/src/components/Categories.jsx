import { Link } from 'react-router-dom';
import { FaBook, FaGraduationCap, FaPalette, FaSchool, FaBoxOpen } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { getCategories } from '../api/categoryApi';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const { data } = await getCategories();
        setCategories(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load categories.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (loading || categories.length === 0) {
      return;
    }

    const targetSlug = sessionStorage.getItem('lastClickedCategory');
    if (!targetSlug) {
      return;
    }

    const targetElement = document.getElementById(`category-card-${targetSlug}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      sessionStorage.removeItem('lastClickedCategory');
    }
  }, [loading, categories]);

  const categoryMeta = {
    Books: { icon: FaBook, color: 'blue' },
    Materials: { icon: FaGraduationCap, color: 'purple' },
    Supplies: { icon: FaPalette, color: 'green' },
    Bags: { icon: FaSchool, color: 'orange' },
  };

  const normalizeCategoryName = (name) =>
    name
      .toString()
      .trim()
      .toLowerCase()
      .replace(/\s*&\s*/g, ' and ')
      .replace(/\s*\/\s*/g, ' ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const categoryImageMap = {
    books:
      'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=400&fit=crop',
    stationery:
      'https://images.unsplash.com/photo-1607083206968-13ec69f13d10?w=400&h=400&fit=crop',
    'school-bags':
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    'art-supplies':
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop',
    uniforms:
      'https://images.unsplash.com/photo-1434856103304-d2b3ad36b116?w=400&h=400&fit=crop',
    'sports-equipment':
      'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop',
    'lunch-boxes':
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=400&fit=crop',
    'calculators-and-tools':
      'https://images.unsplash.com/photo-1569017143520-fee877da57c3?w=400&h=400&fit=crop',
    'computer-accessories':
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop',
    'jee-neet-preparation':
      'https://images.unsplash.com/photo-1434330693215-b1e1d1ee9bfe?w=400&h=400&fit=crop',
  };

  const categoryOverrideImageMap = {
    books:
      'https://plus.unsplash.com/premium_photo-1669652639337-c513cc42ead6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stationery:
      'https://plus.unsplash.com/premium_photo-1664303228218-c7eedbffe762?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    uniforms:
      'https://img.magnific.com/free-vector/hand-drawn-school-uniform-element-collection_23-2149846999.jpg?semt=ais_hybrid&w=740&q=80',
    'sports-equipment':
      'https://plus.unsplash.com/premium_photo-1682435566673-cedb75cd7459?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'calculators-and-tools':
      'https://images.unsplash.com/photo-1648201188793-418f2b9b4b32?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'jee-neet-preparation':
      'https://play-lh.googleusercontent.com/cI4CCe5bIBJoL0LgAHACfjke1AJQKrTQpAuwo_o31T_arWr967x8khWsl4xKdwyVvYE',
  };

  const alternateCategoryImageMap = {
    books:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    stationery:
      'https://images.unsplash.com/photo-1496318447583-f524534e9ce1?w=400&h=400&fit=crop',
    'school-bags':
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=400&fit=crop',
    'art-supplies':
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop',
    uniforms:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=400&fit=crop',
    'sports-equipment':
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
    'lunch-boxes':
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop',
    'calculators-and-tools':
      'https://images.unsplash.com/photo-1584697964405-ec5159074e21?w=400&h=400&fit=crop',
    'computer-accessories':
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop',
    'jee-neet-preparation':
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop',
  };

  const DEFAULT_IMAGE_PLACEHOLDER =
    'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDAwIDMwMCI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSIyMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwsSGVsdmV0aWNhLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjQwIiBmaWxsPSIjNzc3IiB0ZXh0LWFuY2hvcj0ibWFkbWxlIj5DYXRlZ29yeSBJbWFnZTwvdGV4dD48L3N2Zz4=';

  const categoryCards = categories.map((category) => {
    const meta = categoryMeta[category.name] || {
      icon: FaBoxOpen,
      color: 'blue',
    };
    const Icon = meta.icon;
    const color = meta.color;

    // Create slug: convert to lowercase, replace spaces and special chars with hyphens
    const slug = category.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // Replace any non-alphanumeric with hyphen
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

    const normalizedName = normalizeCategoryName(category.name);
    const mappedFallback =
      categoryImageMap[normalizedName] ||
      categoryImageMap[slug] ||
      DEFAULT_IMAGE_PLACEHOLDER;

    const overrideImage =
      categoryOverrideImageMap[normalizedName] ||
      categoryOverrideImageMap[slug] ||
      null;

    const imageSource =
      overrideImage ||
      category.image?.trim() ||
      mappedFallback;

    const fallbackImage =
      category.image?.trim()
        ? mappedFallback
        : DEFAULT_IMAGE_PLACEHOLDER;

    const alternateImage =
      alternateCategoryImageMap[normalizedName] ||
      alternateCategoryImageMap[slug] ||
      null;

    return {
      title: category.name,
      description: category.description || 'Explore this category',
      image: imageSource,
      placeholderImage: mappedFallback,
      fallbackImage,
      alternateImage,
      link: `/${slug}`,
      slug,
      Icon,
      color,
      items: 'Explore products',
    };
  });

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <section id="categories" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of educational products, carefully curated for students of all levels
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-600">Loading categories...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categoryCards.map((category, index) => {
              const Icon = category.Icon;
              return (
                <Link
                  key={index}
                  id={`category-card-${category.slug}`}
                  to={category.link}
                  onClick={() => sessionStorage.setItem('lastClickedCategory', category.slug)}
                  className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      onError={(e) => {
                        if (
                          e.currentTarget.src !== category.fallbackImage &&
                          category.fallbackImage
                        ) {
                          e.currentTarget.src = category.fallbackImage;
                          return;
                        }

                        if (
                          e.currentTarget.src !== category.alternateImage &&
                          category.alternateImage
                        ) {
                          e.currentTarget.src = category.alternateImage;
                          return;
                        }

                        e.currentTarget.onerror = null;
                        e.currentTarget.src = DEFAULT_IMAGE_PLACEHOLDER;
                      }}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    
                    {/* Icon Badge */}
                    <div className={`absolute top-4 right-4 bg-gradient-to-r ${colorClasses[category.color]} p-3 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform duration-300`}>
                      <Icon className="text-white text-2xl" />
                    </div>

                    {/* Items Count */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
                      {category.items}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    
                    {/* CTA */}
                    <div className="flex items-center text-blue-600 font-semibold group-hover:text-purple-600 transition-colors">
                      <span>Explore Now</span>
                      <HiArrowRight className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>

                  {/* Hover Border Effect */}
                  <div className={`absolute inset-0 border-4 border-transparent group-hover:border-gradient-to-r ${colorClasses[category.color]} rounded-2xl transition-all duration-300 pointer-events-none`}></div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;
