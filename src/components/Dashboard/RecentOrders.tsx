import React from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { Order } from '../../types';

interface RecentOrdersProps {
  orders: Order[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatTime = (date: Date | string) => {
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'Hoàn thành';
      case 'cancelled':
        return 'Đã hủy';
      case 'processing':
        return 'Đang xử lý';
      default:
        return 'Chờ xử lý';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mx-4 mb-4">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Đơn hàng gần đây</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {orders.slice(0, 5).map((order) => (
          <div key={order.id} className="p-4 hover:bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  {getStatusIcon(order.status)}
                  <span className="text-sm font-medium text-gray-900">
                    #{order.id.slice(-6)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatTime(order.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {order.customerName || 'Khách lẻ'}
                </p>
                <p className="text-xs text-gray-500">
                  {order.items.length} sản phẩm
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {formatCurrency(order.total)}
                </p>
                <p className="text-xs text-gray-500">
                  {getStatusText(order.status)}
                </p>
              </div>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-gray-500">Chưa có đơn hàng nào</p>
          </div>
        )}
      </div>
    </div>
  );
}