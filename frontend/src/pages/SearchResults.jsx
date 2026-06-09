import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../api/productApi';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const queryParam = params.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await getProducts();
        setProducts(data || []);
        setError(null);
      } catch (err) {
        console.error('Search load error:', err);
        setError('Unable to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const normalizedQuery = queryParam.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    if (!normalizedQuery) return [];

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.description,
        product.category?.name || product.category,
        product.level,
        product.type,
        Array.isArray(product.tags) ? product.tags.join(' ') : '',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [products, normalizedQuery]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Search Results
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Search products across all categories by name, description, or category.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="mb-10">
          <div className="max-w-2xl mx-auto relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type a product name, category, or keyword..."
              className="w-full pl-14 pr-40 py-4 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {loading ? (
          <div className="text-center py-16 text-gray-600">Loading products...</div>
        ) : error ? (
          <div className="text-center py-16 text-red-600">{error}</div>
        ) : !normalizedQuery ? (
          <div className="text-center py-16 text-gray-600">
            Enter a search term to find products.
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-gray-600">
            No products matched "{queryParam}". Try different keywords.
          </div>
        ) : (
          <>
            <div className="mb-8 text-center text-gray-700">
              Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} for "{queryParam}"
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                  colorScheme="blue"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
