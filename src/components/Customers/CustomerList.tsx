import React, { useState } from 'react';
import { Plus, Edit, Trash2, Users, Phone, Mail } from 'lucide-react';
import { Customer } from '../../types';
import { CustomerForm } from './CustomerForm';

interface CustomerListProps {
  customers: Customer[];
  onAddCustomer: (customer: Omit<Customer, 'id' | 'totalOrders' | 'totalSpent' | 'createdAt'>) => void;
  onUpdateCustomer: (id: string, updates: Partial<Customer>) => void;
  onDeleteCustomer: (id: string) => void;
}

export function CustomerList({
  customers,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
}: CustomerListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatDate = (date: Date | string) => {
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleDateString('vi-VN');
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCustomer(null);
  };

  const handleSubmit = (customerData: Omit<Customer, 'id' | 'totalOrders' | 'totalSpent' | 'createdAt'>) => {
    if (editingCustomer) {
      onUpdateCustomer(editingCustomer.id, customerData);
    } else {
      onAddCustomer(customerData);
    }
    handleCloseForm();
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4">
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-blue-600 text-white rounded-lg py-3 px-4 font-medium flex items-center justify-center space-x-2 hover:bg-blue-700 transition-colors mb-4"
        >
          <Plus className="h-5 w-5" />
          <span>Thêm khách hàng mới</span>
        </button>

        <div className="space-y-3">
          {customers.map((customer) => (
            <div
              key={customer.id}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">
                    {customer.name}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-3 w-3" />
                      <span>{customer.phone}</span>
                    </div>
                    {customer.email && (
                      <div className="flex items-center space-x-2">
                        <Mail className="h-3 w-3" />
                        <span>{customer.email}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Tổng đơn hàng</p>
                      <p className="font-medium">{customer.totalOrders}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Tổng chi tiêu</p>
                      <p className="font-medium text-blue-600">
                        {formatCurrency(customer.totalSpent)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Tham gia: {formatDate(customer.createdAt)}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-3">
                  <button
                    onClick={() => handleEdit(customer)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
                        onDeleteCustomer(customer.id);
                      }
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {customers.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Chưa có khách hàng nào</p>
              <p className="text-sm text-gray-400">
                Thêm khách hàng để quản lý thông tin tốt hơn
              </p>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <CustomerForm
          customer={editingCustomer}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}