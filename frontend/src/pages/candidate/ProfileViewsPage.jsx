import React from 'react';
import { EyeIcon } from '@heroicons/react/24/outline';

const ProfileViewsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lượt xem hồ sơ</h1>
          <p className="text-gray-600">Ai đã xem hồ sơ của bạn gần đây</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-center py-12">
            <EyeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có dữ liệu</h3>
            <p className="text-gray-600">Khi có lượt xem mới, dữ liệu sẽ hiển thị tại đây</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileViewsPage;
