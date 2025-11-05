import React from 'react';

const NotificationSettingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cài đặt Email & Thông báo</h1>
          <p className="text-gray-600">Quản lý cách bạn nhận thông báo từ hệ thống</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-gray-600">Bật/tắt thông báo email, trình duyệt; tần suất nhận tin; loại thông báo muốn nhận...</p>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettingsPage;
