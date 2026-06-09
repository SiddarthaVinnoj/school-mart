import ProductCard from '../components/ProductCard';
import { HiFilter } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productApi';

const Supplies = () => {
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

  const suppliesProducts = products.filter((product) => {
    const categoryName =
      typeof product.category === 'object'
        ? product.category?.name
        : product.category;
    return categoryName === 'Supplies';
  });

  const filteredSupplies = suppliesProducts;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
            Art & Supplies
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stationery and Art Materials for Creative Learning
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
        ) : filteredSupplies.length === 0 ? (
          <div className="text-center py-12 text-gray-600">No supplies found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredSupplies.map((supply) => (
              <ProductCard key={supply._id || supply.id} product={supply} colorScheme="green" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Supplies;
