import React from 'react';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { Order } from '../../types';

interface SalesChartProps {
  orders: Order[];
}

export function SalesChart({ orders }: SalesChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  // Get last 7 days data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toDateString();
  });

  const dailyData = last7Days.map(dateStr => {
    const dayOrders = orders.filter(order => {
      const orderDate = order.createdAt instanceof Date 
        ? order.createdAt.toDateString()
        : new Date(order.createdAt).toDateString();
      return orderDate === dateStr;
    });

    const revenue = dayOrders.reduce((sum, order) => sum + order.total, 0);
    const orderCount = dayOrders.length;

    return {
      date: dateStr,
      revenue,
      orderCount,
      label: new Date(dateStr).toLocaleDateString('vi-VN', { 
        weekday: 'short', 
        day: '2-digit',
        month: '2-digit'
      })
    };
  });

  const maxRevenue = Math.max(...dailyData.map(d => d.revenue));

  const totalRevenue = dailyData.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = dailyData.reduce((sum, d) => sum + d.orderCount, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
          <BarChart3 className="h-5 w-5" />
          <span>Biểu đồ doanh thu 7 ngày</span>
        </h3>
        <Calendar className="h-5 w-5 text-gray-400" />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-xs text-blue-600 font-medium">Tổng doanh thu</p>
          <p className="text-lg font-bold text-blue-800">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-xs text-green-600 font-medium">Tổng đơn hàng</p>
          <p className="text-lg font-bold text-green-800">{totalOrders}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-xs text-purple-600 font-medium">TB/đơn hàng</p>
          <p className="text-lg font-bold text-purple-800">
            {formatCurrency(avgOrderValue)}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="space-y-3">
        {dailyData.map((day, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-16 text-xs text-gray-600 font-medium">
              {day.label}
            </div>
            <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                style={{
                  width: maxRevenue > 0 ? `${(day.revenue / maxRevenue) * 100}%` : '0%',
                  minWidth: day.revenue > 0 ? '24px' : '0px'
                }}
              >
                {day.revenue > 0 && (
                  <span className="text-xs font-medium text-white">
                    {day.orderCount}
                  </span>
                )}
              </div>
            </div>
            <div className="w-20 text-xs text-gray-900 font-medium text-right">
              {day.revenue > 0 ? formatCurrency(day.revenue).replace('₫', '').trim() + 'đ' : '0đ'}
            </div>
          </div>
        ))}
      </div>

      {/* Trend indicator */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-2 text-sm">
          <TrendingUp className="h-4 w-4 text-green-500" />
          <span className="text-gray-600">
            Xu hướng tăng trưởng trong 7 ngày qua
          </span>
        </div>
      </div>
    </div>
  );
}