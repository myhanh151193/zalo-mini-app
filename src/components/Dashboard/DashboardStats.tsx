import React from 'react';
import { TrendingUp, ShoppingBag, Users, Package } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {trend && (
            <div className={`flex items-center mt-1 text-sm ${
              trendUp ? 'text-green-600' : 'text-red-600'
            }`}>
              <TrendingUp className={`h-3 w-3 mr-1 ${!trendUp && 'rotate-180'}`} />
              {trend}
            </div>
          )}
        </div>
        <div className="text-blue-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

interface DashboardStatsProps {
  todaysRevenue: number;
  todaysOrders: number;
  totalProducts: number;
  totalCustomers: number;
}

export function DashboardStats({
  todaysRevenue,
  todaysOrders,
  totalProducts,
  totalCustomers,
}: DashboardStatsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      <StatCard
        title="Doanh thu hôm nay"
        value={formatCurrency(todaysRevenue)}
        icon={<TrendingUp className="h-6 w-6" />}
        trend="+12.5%"
        trendUp={true}
      />
      <StatCard
        title="Đơn hàng hôm nay"
        value={todaysOrders.toString()}
        icon={<ShoppingBag className="h-6 w-6" />}
        trend="+8.2%"
        trendUp={true}
      />
      <StatCard
        title="Tổng sản phẩm"
        value={totalProducts.toString()}
        icon={<Package className="h-6 w-6" />}
      />
      <StatCard
        title="Tổng khách hàng"
        value={totalCustomers.toString()}
        icon={<Users className="h-6 w-6" />}
        trend="+5.1%"
        trendUp={true}
      />
    </div>
  );
}