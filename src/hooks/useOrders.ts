import { useState } from 'react';
import { Order, OrderItem, Product } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useOrders() {
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', []);
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);

  const addToOrder = (product: Product, quantity: number = 1) => {
    const existingItem = currentOrder.find(item => item.productId === product.id);
    
    if (existingItem) {
      setCurrentOrder(prev =>
        prev.map(item =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total: (item.quantity + quantity) * item.price,
              }
            : item
        )
      );
    } else {
      const orderItem: OrderItem = {
        productId: product.id,
        productName: product.name,
        quantity,
        price: product.price,
        total: product.price * quantity,
      };
      setCurrentOrder(prev => [...prev, orderItem]);
    }
  };

  const updateOrderItem = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromOrder(productId);
      return;
    }

    setCurrentOrder(prev =>
      prev.map(item =>
        item.productId === productId
          ? {
              ...item,
              quantity,
              total: quantity * item.price,
            }
          : item
      )
    );
  };

  const removeFromOrder = (productId: string) => {
    setCurrentOrder(prev => prev.filter(item => item.productId !== productId));
  };

  const clearOrder = () => {
    setCurrentOrder([]);
  };

  const completeOrder = (
    customerInfo?: { name?: string; phone?: string; customerId?: string },
    paymentMethod: Order['paymentMethod'] = 'cash',
    discount: number = 0
  ) => {
    if (currentOrder.length === 0) return;

    const subtotal = currentOrder.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.1; // 10% VAT
    const total = subtotal + tax - discount;

    const order: Order = {
      id: Date.now().toString(),
      customerId: customerInfo?.customerId,
      customerName: customerInfo?.name,
      customerPhone: customerInfo?.phone,
      items: currentOrder,
      subtotal,
      tax,
      discount,
      total,
      status: 'completed',
      paymentMethod,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setOrders(prev => [order, ...prev]);
    setCurrentOrder([]);
    
    return order;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date() }
          : order
      )
    );
  };

  const getTodaysOrders = () => {
    const today = new Date().toDateString();
    return orders.filter(order => 
      order.createdAt instanceof Date 
        ? order.createdAt.toDateString() === today
        : new Date(order.createdAt).toDateString() === today
    );
  };

  const getTodaysRevenue = () => {
    return getTodaysOrders().reduce((sum, order) => sum + order.total, 0);
  };

  return {
    orders,
    currentOrder,
    addToOrder,
    updateOrderItem,
    removeFromOrder,
    clearOrder,
    completeOrder,
    updateOrderStatus,
    getTodaysOrders,
    getTodaysRevenue,
  };
}