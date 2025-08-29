import React, { useState } from 'react';
import { QrCode, Plus, Minus, Trash2, ShoppingCart, User, Search, X } from 'lucide-react';
import { Product, OrderItem, Customer } from '../../types';
import { BarcodeScanner } from './BarcodeScanner';

interface SalesInterfaceProps {
  products: Product[];
  currentOrder: OrderItem[];
  customers: Customer[];
  onAddToOrder: (product: Product, quantity?: number) => void;
  onUpdateOrderItem: (productId: string, quantity: number) => void;
  onRemoveFromOrder: (productId: string) => void;
  onCompleteOrder: (customerInfo?: any, paymentMethod?: any, discount?: number) => void;
  onClearOrder: () => void;
  getProductByBarcode: (barcode: string) => Product | undefined;
}

export function SalesInterface({
  products,
  currentOrder,
  customers,
  onAddToOrder,
  onUpdateOrderItem,
  onRemoveFromOrder,
  onCompleteOrder,
  onClearOrder,
  getProductByBarcode,
}: SalesInterfaceProps) {
  const [showScanner, setShowScanner] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [productSearchTerm, setProductSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer' | 'zalo_pay'>('cash');

  const subtotal = currentOrder.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax - discount;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const handleScanResult = (barcode: string) => {
    const product = getProductByBarcode(barcode);
    if (product) {
      onAddToOrder(product);
      setShowScanner(false);
    } else {
      alert('Không tìm thấy sản phẩm với mã barcode này');
    }
  };

  const handleCompleteOrder = () => {
    const customerInfo = selectedCustomer ? {
      customerId: selectedCustomer.id,
      name: selectedCustomer.name,
      phone: selectedCustomer.phone,
    } : undefined;

    onCompleteOrder(customerInfo, paymentMethod, discount);
    setShowPaymentModal(false);
    setSelectedCustomer(null);
    setDiscount(0);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
    product.barcode?.includes(productSearchTerm)
  );
  return (
    <div className="flex-1 flex flex-col">
      {/* Quick actions */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Tìm sản phẩm theo tên, danh mục hoặc barcode..."
              value={productSearchTerm}
              onChange={(e) => setProductSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowScanner(true)}
            className="bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700 transition-colors"
          >
            <QrCode className="h-5 w-5" />
          </button>
          <button
            onClick={() => setShowCustomerModal(true)}
            className="bg-gray-100 text-gray-700 rounded-lg p-3 hover:bg-gray-200 transition-colors"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
        
        {/* Product search results */}
        {productSearchTerm && (
          <div className="mt-3 bg-gray-50 rounded-lg border border-gray-200 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {filteredProducts.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                Không tìm thấy sản phẩm
              </div>
            ) : (
              <div className="p-2 space-y-1">
                {filteredProducts.slice(0, 5).map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onAddToOrder(product);
                      setProductSearchTerm('');
                    }}
                    className="w-full text-left p-3 rounded-lg bg-white hover:bg-blue-50 border border-gray-100 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                        <p className="text-xs text-gray-600">{product.category}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-blue-600 font-semibold text-sm">
                            {formatCurrency(product.price)}
                          </span>
                          <span className="text-xs text-gray-500">
                            Tồn: {product.stock}
                          </span>
                        </div>
                      </div>
                      <Plus className="h-4 w-4 text-blue-600 ml-3" />
                    </div>
                  </button>
                ))}
                {filteredProducts.length > 5 && (
                  <div className="p-2 text-center text-xs text-gray-500">
                    Và {filteredProducts.length - 5} sản phẩm khác...
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Current order - Fixed mobile scrolling */}
      <div className="flex-1 bg-gray-50 relative">
        <div className="absolute inset-0 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100" style={{ WebkitOverflowScrolling: 'touch' }}>
        {currentOrder.length === 0 ? (
          <div className="min-h-full flex items-center justify-center p-8">
            <div className="text-center">
              <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">Chưa có sản phẩm nào</p>
              <p className="text-sm text-gray-400">Quét mã hoặc chọn sản phẩm để bắt đầu</p>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3 pb-32">
            {currentOrder.map((item) => (
              <div key={item.productId} className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.productName}</h3>
                    <p className="text-sm text-gray-600">
                      {formatCurrency(item.price)} x {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => onUpdateOrderItem(item.productId, item.quantity - 1)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateOrderItem(item.productId, item.quantity + 1)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onRemoveFromOrder(item.productId)}
                      className="p-1 text-red-400 hover:text-red-600 ml-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-lg font-semibold text-blue-600">
                    {formatCurrency(item.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      </div>

      {/* Order summary and actions */}
      {currentOrder.length > 0 && (
        <div className="bg-white border-t p-4 space-y-3">
          {selectedCustomer && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-800">
                Khách hàng: <span className="font-medium">{selectedCustomer.name}</span>
              </p>
              <p className="text-xs text-blue-600">{selectedCustomer.phone}</p>
            </div>
          )}
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Tạm tính:</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>VAT (10%):</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Giảm giá:</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold border-t pt-2">
              <span>Tổng cong:</span>
              <span className="text-blue-600">{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClearOrder}
              className="flex-1 bg-gray-100 text-gray-700 rounded-lg py-3 px-4 font-medium hover:bg-gray-200 transition-colors"
            >
              Hủy
            </button>
            <button
              onClick={() => setShowPaymentModal(true)}
              className="flex-2 bg-green-600 text-white rounded-lg py-3 px-6 font-medium hover:bg-green-700 transition-colors"
            >
              Thanh toán
            </button>
          </div>
        </div>
      )}

      {/* Product Search Modal */}
      {showProductSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="bg-white rounded-lg w-full max-w-md max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Tìm sản phẩm</h2>
              <button
                onClick={() => {
                  setShowProductSearch(false);
                  setProductSearchTerm('');
                }}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Tìm theo tên, danh mục hoặc barcode..."
                  value={productSearchTerm}
                  onChange={(e) => setProductSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-8">
                  <Search className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">
                    {productSearchTerm ? 'Không tìm thấy sản phẩm' : 'Nhập từ khóa để tìm kiếm'}
                  </p>
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onAddToOrder(product);
                      setShowProductSearch(false);
                      setProductSearchTerm('');
                    }}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-blue-600 font-semibold">
                            {formatCurrency(product.price)}
                          </span>
                          <span className="text-xs text-gray-500">
                            Tồn: {product.stock}
                          </span>
                        </div>
                      </div>
                      <Plus className="h-5 w-5 text-blue-600 ml-3" />
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Barcode Scanner Modal */}
      {showScanner && (
        <BarcodeScanner
          onScanResult={handleScanResult}
          onClose={() => setShowScanner(false)}
          getProductByBarcode={getProductByBarcode}
        />
      )}

      {/* Customer Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="bg-white rounded-lg w-full max-w-md max-h-[70vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Chọn khách hàng</h2>
              <button
                onClick={() => setShowCustomerModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <User className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <button
                onClick={() => {
                  setSelectedCustomer(null);
                  setShowCustomerModal(false);
                }}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
              >
                <p className="font-medium">Khách lẻ</p>
                <p className="text-sm text-gray-500">Không lưu thông tin khách hàng</p>
              </button>
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setShowCustomerModal(false);
                  }}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
                >
                  <p className="font-medium">{customer.name}</p>
                  <p className="text-sm text-gray-500">{customer.phone}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Thanh toán</h2>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <User className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phương thức thanh toán
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'cash', label: 'Tiền mặt' },
                    { value: 'card', label: 'Thẻ' },
                    { value: 'transfer', label: 'Chuyển khoản' },
                    { value: 'zalo_pay', label: 'ZaloPay' },
                  ].map((method) => (
                    <button
                      key={method.value}
                      onClick={() => setPaymentMethod(method.value as any)}
                      className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                        paymentMethod === method.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Giảm giá (VNĐ)
                </label>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  min="0"
                  max={subtotal}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded-lg space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (10%):</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Giảm giá:</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold border-t pt-2">
                  <span>Tổng cộng:</span>
                  <span className="text-blue-600">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 bg-gray-100 text-gray-700 rounded-lg py-3 font-medium hover:bg-gray-200 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleCompleteOrder}
                  className="flex-1 bg-green-600 text-white rounded-lg py-3 font-medium hover:bg-green-700 transition-colors"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}