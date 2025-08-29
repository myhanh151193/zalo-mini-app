import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { BottomNav, TabType } from './components/Layout/BottomNav';
import { DashboardStats } from './components/Dashboard/DashboardStats';
import { RecentOrders } from './components/Dashboard/RecentOrders';
import { ProductList } from './components/Products/ProductList';
import { SalesInterface } from './components/Sales/SalesInterface';
import { CustomerList } from './components/Customers/CustomerList';
import { SalesChart } from './components/Reports/SalesChart';
import { useProducts } from './hooks/useProducts';
import { useOrders } from './hooks/useOrders';
import { useCustomers } from './hooks/useCustomers';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  const {
    products,
    searchTerm,
    setSearchTerm,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductByBarcode,
  } = useProducts();

  const {
    orders,
    currentOrder,
    addToOrder,
    updateOrderItem,
    removeFromOrder,
    clearOrder,
    completeOrder,
    getTodaysOrders,
    getTodaysRevenue,
  } = useOrders();

  const {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  } = useCustomers();

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Tổng quan';
      case 'products': return 'Quản lý sản phẩm';
      case 'sales': return 'Bán hàng';
      case 'customers': return 'Khách hàng';
      case 'reports': return 'Báo cáo';
      default: return 'Zalo Sales';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="flex-1 overflow-y-auto bg-gray-50">
            <DashboardStats
              todaysRevenue={getTodaysRevenue()}
              todaysOrders={getTodaysOrders().length}
              totalProducts={products.length}
              totalCustomers={customers.length}
            />
            <RecentOrders orders={orders} />
          </div>
        );

      case 'products':
        return (
          <ProductList
            products={products}
            onAddProduct={addProduct}
            onUpdateProduct={updateProduct}
            onDeleteProduct={deleteProduct}
          />
        );

      case 'sales':
        return (
          <SalesInterface
            products={products}
            currentOrder={currentOrder}
            customers={customers}
            onAddToOrder={addToOrder}
            onUpdateOrderItem={updateOrderItem}
            onRemoveFromOrder={removeFromOrder}
            onCompleteOrder={completeOrder}
            onClearOrder={clearOrder}
            getProductByBarcode={getProductByBarcode}
          />
        );

      case 'customers':
        return (
          <CustomerList
            customers={customers}
            onAddCustomer={addCustomer}
            onUpdateCustomer={updateCustomer}
            onDeleteCustomer={deleteCustomer}
          />
        );

      case 'reports':
        return (
          <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
            <SalesChart orders={orders} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header
        title={getHeaderTitle()}
        showSearch={activeTab === 'products'}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderContent()}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;