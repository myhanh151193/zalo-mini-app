import React, { useState } from 'react';
import { QrCode, X } from 'lucide-react';
import { Product } from '../../types';

interface BarcodeScannerProps {
  onScanResult: (barcode: string) => void;
  onClose: () => void;
  getProductByBarcode: (barcode: string) => Product | undefined;
}

export function BarcodeScanner({ onScanResult, onClose, getProductByBarcode }: BarcodeScannerProps) {
  const [manualBarcode, setManualBarcode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  // Simulate barcode scanning
  const simulateBarcodeScan = () => {
    setIsScanning(true);
    
    // Simulate scanning delay
    setTimeout(() => {
      const testBarcodes = ['1234567890123', '2345678901234', '3456789012345'];
      const randomBarcode = testBarcodes[Math.floor(Math.random() * testBarcodes.length)];
      
      setIsScanning(false);
      onScanResult(randomBarcode);
    }, 2000);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualBarcode.trim()) {
      onScanResult(manualBarcode.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Quét mã barcode</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Camera simulation */}
          <div className="relative">
            <div className="w-full h-48 bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
              {isScanning ? (
                <div className="text-center">
                  <div className="animate-pulse text-white mb-2">
                    <QrCode className="h-12 w-12 mx-auto mb-2" />
                    <p>Đang quét...</p>
                  </div>
                  {/* Scanning line animation */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-ping" />
                </div>
              ) : (
                <div className="text-center text-white">
                  <QrCode className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm">Nhấn nút để bắt đầu quét</p>
                </div>
              )}
              
              {/* Scanning frame */}
              <div className="absolute inset-4 border-2 border-white border-dashed rounded-lg" />
            </div>

            <button
              onClick={simulateBarcodeScan}
              disabled={isScanning}
              className="w-full mt-4 bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isScanning ? 'Đang quét...' : 'Bắt đầu quét'}
            </button>
          </div>

          {/* Manual input */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Hoặc nhập mã barcode thủ công
            </h3>
            <form onSubmit={handleManualSubmit} className="space-y-3">
              <input
                type="text"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                placeholder="Nhập mã barcode..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-100 text-gray-700 rounded-lg py-2 px-4 font-medium hover:bg-gray-200 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white rounded-lg py-2 px-4 font-medium hover:bg-green-700 transition-colors"
                >
                  Xác nhận
                </button>
              </div>
            </form>
          </div>

          {/* Test barcodes */}
          <div className="text-xs text-gray-500">
            <p className="font-medium mb-1">Mã test:</p>
            <div className="space-y-1">
              <button
                onClick={() => onScanResult('1234567890123')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-100 rounded"
              >
                1234567890123 - iPhone 15 Pro Max
              </button>
              <button
                onClick={() => onScanResult('2345678901234')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-100 rounded"
              >
                2345678901234 - Samsung Galaxy S24
              </button>
              <button
                onClick={() => onScanResult('3456789012345')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-100 rounded"
              >
                3456789012345 - AirPods Pro 2
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}