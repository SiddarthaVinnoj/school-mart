import ProductCard from '../components/ProductCard';
import { HiFilter } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productApi';

const Bags = () => {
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

  const bagsProducts = products.filter((product) => {
    const categoryName =
      typeof product.category === 'object'
        ? product.category?.name
        : product.category;
    return categoryName === 'Bags';
  });

  const filteredBags = bagsProducts;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Bags & Accessories
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Durable and Stylish School Bags & Essentials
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
        ) : filteredBags.length === 0 ? (
          <div className="text-center py-12 text-gray-600">No bags found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredBags.map((bag) => (
              <ProductCard key={bag._id || bag.id} product={bag} colorScheme="orange" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bags;
