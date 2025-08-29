import { Customer } from '../types';
import { useLocalStorage } from './useLocalStorage';

const initialCustomers: Customer[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    phone: '0901234567',
    email: 'nguyenvanan@email.com',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    totalOrders: 5,
    totalSpent: 45000000,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    phone: '0912345678',
    email: 'tranthibinh@email.com',
    totalOrders: 3,
    totalSpent: 28000000,
    createdAt: new Date('2024-02-10'),
  },
];

export function useCustomers() {
  const [customers, setCustomers] = useLocalStorage<Customer[]>('customers', initialCustomers);

  const addCustomer = (customer: Omit<Customer, 'id' | 'totalOrders' | 'totalSpent' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString(),
      totalOrders: 0,
      totalSpent: 0,
      createdAt: new Date(),
    };
    setCustomers(prev => [...prev, newCustomer]);
    return newCustomer;
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(prev =>
      prev.map(customer =>
        customer.id === id ? { ...customer, ...updates } : customer
      )
    );
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id));
  };

  const findCustomerByPhone = (phone: string) => {
    return customers.find(customer => customer.phone === phone);
  };

  return {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    findCustomerByPhone,
  };
}