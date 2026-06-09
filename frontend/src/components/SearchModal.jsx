import { useState } from 'react';
import { HiX, HiSearch } from 'react-icons/hi';
import { FaBook, FaGraduationCap, FaPalette, FaSchool } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const SearchModal = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const categories = [
    { icon: FaBook, text: 'Textbooks', link: '/books' },
    { icon: FaGraduationCap, text: 'JEE/NEET Preparation', link: '/jee-neet-preparation' },
    { icon: FaPalette, text: 'Art Supplies', link: '/art-supplies' },
    { icon: FaSchool, text: 'School Bags', link: '/school-bags' },
  ];

  if (!isOpen) return null;

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative min-h-screen flex items-start justify-center p-4 pt-20">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl transform transition-all">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h3 className="text-xl font-bold text-gray-800">Search Products</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <HiX className="text-2xl text-gray-600" />
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="p-6 border-b">
            <div className="relative">
              <HiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, categories, keywords..."
                className="w-full pl-12 pr-28 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          <div className="p-6">
            <p className="text-sm text-gray-600">
              Choose a category or search by product name.
            </p>
          </div>

          <div className="px-6 pb-6">
            <h4 className="text-sm font-semibold text-gray-600 mb-3">Browse Categories</h4>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={index}
                    to={item.link}
                    onClick={onClose}
                    className="flex items-center space-x-3 p-4 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors group"
                  >
                    <Icon className="text-blue-600 text-xl group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 font-medium">{item.text}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
