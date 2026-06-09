import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaBook, FaShoppingBag, FaPaintBrush, FaClipboard } from 'react-icons/fa';
import CategoryModal from '../components/CategoryModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../api/categoryApi';
import { toastUtils } from '../utils/toast';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [modalMode, setModalMode] = useState('add');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await getCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching categories:', err);
      const errorMsg = err.response?.data?.message || 'Unable to load categories';
      setError(errorMsg);
      toastUtils.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case 'FaBook': return FaBook;
      case 'FaShoppingBag': return FaShoppingBag;
      case 'FaPaintBrush': return FaPaintBrush;
      case 'FaClipboard': return FaClipboard;
      default: return FaBook;
    }
  };

  const handleAddCategory = () => {
    setModalMode('add');
    setSelectedCategory(null);
    setShowCategoryModal(true);
  };

  const handleEditCategory = (category) => {
    setModalMode('edit');
    setSelectedCategory(category);
    setShowCategoryModal(true);
  };

  const handleDeleteClick = (category) => {
    setSelectedCategory(category);
    setShowDeleteModal(true);
  };

  const handleSaveCategory = async (categoryData) => {
    try {
      if (modalMode === 'add') {
        const { data } = await createCategory(categoryData);
        setCategories((prev) => [...prev, data]);
        toastUtils.categoryAdded();
      } else {
        const { data } = await updateCategory(categoryData._id, categoryData);
        setCategories((prev) => prev.map((c) => (c._id === data._id ? data : c)));
        toastUtils.categoryUpdated();
      }
      setShowCategoryModal(false);
      setSelectedCategory(null);
      setError(null);
    } catch (err) {
      console.error('Error saving category:', err);
      const errorMsg = err.response?.data?.message || 'Unable to save category';
      setError(errorMsg);
      toastUtils.error(errorMsg);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteCategory(selectedCategory._id);
      setCategories((prev) => prev.filter((c) => c._id !== selectedCategory._id));
      setShowDeleteModal(false);
      setSelectedCategory(null);
      setError(null);
      toastUtils.categoryDeleted();
    } catch (err) {
      console.error('Error deleting category:', err);
      const errorMsg = err.response?.data?.message || 'Unable to delete category';
      setError(errorMsg);
      toastUtils.error(errorMsg);
    }
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Categories</h1>
          <p className="text-gray-600 mt-1">Manage product categories</p>
        </div>
        <button
          onClick={handleAddCategory}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2 shadow-lg"
        >
          <FaPlus /> Add Category
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => {
          const IconComponent = getIconComponent(category.icon);
          return (
            <div key={category._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4`} style={{ backgroundColor: category.color === 'blue' ? '#DBEAFE' : category.color === 'green' ? '#DCFCE7' : category.color === 'purple' ? '#EDE9FE' : category.color === 'FFEDD5' }}>
                <IconComponent className="text-3xl" style={{ color: category.color === 'blue' ? '#3B82F6' : category.color === 'green' ? '#10B981' : category.color === 'purple' ? '#8B5CF6' : '#F59E0B' }} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
              <p className="text-gray-600 mb-4 text-sm">{category.description || 'No description available'}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditCategory(category)}
                  className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  <FaEdit /> Edit
                </button>
                <button
                  onClick={() => handleDeleteClick(category)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <CategoryModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        onSave={handleSaveCategory}
        category={selectedCategory}
        mode={modalMode}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        itemName={selectedCategory?.name}
        itemType="category"
      />
    </div>
  );
};

export default Categories;
