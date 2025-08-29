import React from 'react';
import { Home, Package, ShoppingCart, Users, BarChart3 } from 'lucide-react';

export type TabType = 'dashboard' | 'products' | 'sales' | 'customers' | 'reports';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'dashboard' as TabType, label: 'Tổng quan', icon: Home },
    { id: 'products' as TabType, label: 'Sản phẩm', icon: Package },
    { id: 'sales' as TabType, label: 'Bán hàng', icon: ShoppingCart },
    { id: 'customers' as TabType, label: 'Khách hàng', icon: Users },
    { id: 'reports' as TabType, label: 'Báo cáo', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50">
      <div className="flex justify-around">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === id
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}