import React from 'react';

const SecuritySettingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cá nhân & Bảo mật</h1>
          <p className="text-gray-600">Quản lý thông tin cá nhân và bảo mật tài khoản</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <p className="text-gray-600">Đổi mật khẩu, xác thực 2 lớp, phiên đăng nhập, xóa tài khoản...</p>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettingsPage;
