import { useState, useMemo } from 'react';
import { getProductsByCategory, searchProducts } from '@data/products';

export const useProductFilter = (initialCategory = 'all') => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let products = getProductsByCategory(selectedCategory);

    if (searchQuery.trim()) {
      products = searchProducts(searchQuery);
      if (selectedCategory !== 'all') {
        products = products.filter(p => p.category === selectedCategory);
      }
    }

    return products;
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Reset search when changing category
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return {
    selectedCategory,
    searchQuery,
    filteredProducts,
    handleCategoryChange,
    handleSearch,
    clearFilters,
  };
};
