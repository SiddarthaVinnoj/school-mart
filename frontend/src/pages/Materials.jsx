import ProductCard from '../components/ProductCard';
import { HiFilter } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productApi';

const Materials = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await getProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const materialsProducts = products.filter((product) => {
    const categoryName =
      typeof product.category === 'object'
        ? product.category?.name
        : product.category;
    return categoryName === 'Materials';
  });

  const filteredMaterials = materialsProducts;

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Study Materials
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive guides for High School & Competitive Exams
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between mb-8 bg-white p-4 rounded-xl shadow-md">
          <div className="flex items-center space-x-2 text-gray-700">
            <HiFilter className="text-xl" />
            <span className="font-semibold">Showing live products from API</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-600">Loading products...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">{error}</div>
        ) : filteredMaterials.length === 0 ? (
          <div className="text-center py-12 text-gray-600">No study materials found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredMaterials.map((material) => (
              <ProductCard key={material._id || material.id} product={material} colorScheme="purple" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
