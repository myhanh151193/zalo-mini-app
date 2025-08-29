import { useState, useEffect } from 'react';
import { Product } from '../types';
import { useLocalStorage } from './useLocalStorage';

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    description: 'Điện thoại Apple iPhone 15 Pro Max 256GB',
    price: 29990000,
    cost: 25000000,
    stock: 10,
    category: 'Điện thoại',
    barcode: '1234567890123',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Điện thoại Samsung Galaxy S24 Ultra 512GB',
    price: 27990000,
    cost: 23000000,
    stock: 8,
    category: 'Điện thoại',
    barcode: '2345678901234',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'AirPods Pro 2',
    description: 'Tai nghe không dây Apple AirPods Pro thế hệ 2',
    price: 6490000,
    cost: 5200000,
    stock: 15,
    category: 'Phụ kiện',
    barcode: '3456789012345',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function useProducts() {
  const [products, setProducts] = useLocalStorage<Product[]>('products', initialProducts);
  const [searchTerm, setSearchTerm] = useState('');

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? { ...product, ...updates, updatedAt: new Date() }
          : product
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const getProductByBarcode = (barcode: string) => {
    return products.find(product => product.barcode === barcode);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.barcode?.includes(searchTerm)
  );

  return {
    products: filteredProducts,
    allProducts: products,
    searchTerm,
    setSearchTerm,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductByBarcode,
  };
}