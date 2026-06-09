import { FaShoppingCart, FaStar, FaHeart } from 'react-icons/fa';
import { HiFilter } from 'react-icons/hi';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import QuickViewModal from '../components/QuickViewModal';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { getProducts } from '../api/productApi';
import { getCategories } from '../api/categoryApi';

const DEFAULT_IMAGE_PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48cmVjdCB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSIyNSIgeT0iMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgSGVsdmV0aWNhLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOThBMzVBIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbmFzZT0ibWlkZGxlIj5JTUw8L3RleHQ+PC9zdmc+';

const ShopCategory = () => {
  const { categorySlug } = useParams();
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [categoryDescription, setCategoryDescription] = useState('');
  const [filterOptions, setFilterOptions] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();

  const slugifyCategory = (name) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const slugToName = (slug) => {
    // Fallback mapping for any category labels that need special casing
    const nameMap = {
      'jee-neet-preparation': 'JEE/NEET Preparation',
      'computer-accessories': 'Computer Accessories',
      'lunch-boxes': 'Lunch Boxes',
      'sports-equipment': 'Sports Equipment',
    };

    if (nameMap[slug]) {
      return nameMap[slug];
    }

    return slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  useEffect(() => {
    fetchData();
  }, [categorySlug]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const { data: categoriesData } = await getCategories();
      const currentCategory = categoriesData.find(
        (cat) => slugifyCategory(cat.name) === categorySlug
      );
      const categoryDisplayName = currentCategory
        ? currentCategory.name
        : slugToName(categorySlug);

      setCategoryName(categoryDisplayName);
      setCategoryDescription(currentCategory?.description || '');

      const { data: productsData } = await getProducts();

      const filteredProducts = productsData.filter((item) => {
        const itemCategoryName = item.category?.name || item.category || '';
        return (
          itemCategoryName === categoryDisplayName ||
          itemCategoryName === currentCategory?.name ||
          (itemCategoryName && slugifyCategory(itemCategoryName) === categorySlug)
        );
      });

      setAllProducts(filteredProducts);

      const filters = ['All'];
      if (filteredProducts.some((product) => product.stock > 0)) {
        filters.push('In Stock');
      }
      if (filteredProducts.some((product) => product.stock === 0)) {
        filters.push('Out of Stock');
      }
      if (filteredProducts.some((product) => product.featured)) {
        filters.push('Featured');
      }
      if (filteredProducts.length > 0) {
        filters.push('Price: Low to High', 'Price: High to Low');
      }
      setFilterOptions(filters);

      setSelectedFilter('All');
      setError(null);
    } catch (err) {
      console.error('Error fetching products or categories:', err);
      setError('Failed to load products. Please try again.');
      setAllProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = (() => {
    switch (selectedFilter) {
      case 'In Stock':
        return allProducts.filter((product) => product.stock > 0);
      case 'Out of Stock':
        return allProducts.filter((product) => product.stock === 0);
      case 'Featured':
        return allProducts.filter((product) => product.featured);
      case 'Price: Low to High':
        return [...allProducts].sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'Price: High to Low':
        return [...allProducts].sort((a, b) => (b.price || 0) - (a.price || 0));
      default:
        return allProducts;
    }
  })();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {categoryName} Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {categoryDescription || `Explore our extensive collection of ${categoryName.toLowerCase()}`}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded-lg">
            {error}
          </div>
        )}

        {/* Filter Section */}
        {allProducts.length > 0 && (
          <div className="flex flex-wrap items-center justify-between mb-8 bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center space-x-2 text-gray-700">
              <HiFilter className="text-xl" />
              <span className="font-semibold">Filter by:</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedFilter === filter
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                onMouseEnter={() => setHoveredId(product._id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Image Section */}
                <div className="relative h-72 overflow-hidden bg-gray-100">
                  <ImageWithSkeleton
                    src={
                      product.images?.[0] ||
                      DEFAULT_IMAGE_PLACEHOLDER
                    }
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    skeletonClassName="w-full h-72"
                  />

                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                      hoveredId === product._id ? 'opacity-100' : 'opacity-0'
                    }`}
                  ></div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.category?.name || 'Product'}
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <FaHeart />
                  </button>

                  {/* Quick View Button */}
                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      hoveredId === product._id
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    }`}
                  >
                    Quick View
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${
                            i < Math.floor(product.rating || 0)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(0)</span>
                  </div>

                  {/* Product Name */}
                  <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>

                  {/* Description */}
                  {product.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  {/* Price & Add to Cart */}
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-blue-600">
                        ₹{product.price}
                      </span>
                      {product.discountPrice && product.discountPrice > 0 && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.discountPrice}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transform hover:scale-110 transition-all duration-300"
                    >
                      <FaShoppingCart className="text-lg" />
                    </button>
                  </div>

                  {/* Stock Status */}
                  {product.stock && (
                    <p className="text-xs text-gray-500 mt-2">
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <h3 className="text-xl font-semibold text-gray-600">
              No products found in {categoryName}
            </h3>
            <p className="text-gray-500 mt-2">
              Products will appear here once they are added by the admin.
            </p>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </div>
  );
};

export default ShopCategory;
