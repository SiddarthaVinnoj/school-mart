import { FaShoppingCart, FaStar, FaHeart } from 'react-icons/fa';
import { HiFilter } from 'react-icons/hi';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import QuickViewModal from '../components/QuickViewModal';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { getProducts } from '../api/productApi';

const DEFAULT_IMAGE_PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48cmVjdCB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSIyNSIgeT0iMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgSGVsdmV0aWNhLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOThBMzVBIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbmFzZT0ibWlkZGxlIj5JTUw8L3RleHQ+PC9zdmc+';

const Books = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [allBooks, setAllBooks] = useState([]);

  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await getProducts();

      const books = data.filter(
        (item) => item.category?.name === 'Books'
      );

      setAllBooks(books);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredBooks =
    selectedFilter === 'All'
      ? allBooks
      : allBooks.filter(
          (book) =>
            book.category?.name === selectedFilter
        );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Books Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our extensive collection of textbooks, notebooks, and
            reference materials
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between mb-8 bg-white p-4 rounded-xl shadow-md">
          <div className="flex items-center space-x-2 text-gray-700">
            <HiFilter className="text-xl" />
            <span className="font-semibold">Filter by:</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
            {['All', 'Books'].map((filter) => (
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredBooks.map((book) => (
            <div
              key={book._id}
              onMouseEnter={() => setHoveredId(book._id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-72 overflow-hidden bg-gray-100">
                <ImageWithSkeleton
                  src={
                    book.images?.[0] ||
                    DEFAULT_IMAGE_PLACEHOLDER
                  }
                  alt={book.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  skeletonClassName="w-full h-72"
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                    hoveredId === book._id
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                ></div>

                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {book.category?.name}
                </div>

                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110">
                  <FaHeart />
                </button>

                <button
                  onClick={() => setQuickViewProduct(book)}
                  className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    hoveredId === book._id
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                >
                  Quick View
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(book.rating || 0)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-sm text-gray-600">
                    (0)
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {book.name}
                </h3>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-2xl font-bold text-blue-600">
                    ₹{book.price}
                  </span>

                  <button
                    onClick={() => addToCart(book)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transform hover:scale-110 transition-all duration-300"
                  >
                    <FaShoppingCart className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-10">
            <h3 className="text-xl font-semibold text-gray-600">
              No products found
            </h3>
          </div>
        )}
      </div>

      <QuickViewModal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </div>
  );
};

export default Books;