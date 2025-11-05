import React from 'react';

const PersonalizationSettingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tùy chỉnh giao diện</h1>
          <p className="text-gray-600">Thiết lập giao diện và trải nghiệm sử dụng</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-gray-600">Các cài đặt như chủ đề sáng/tối, kích thước font, ngôn ngữ... sẽ được cấu hình tại đây.</p>
        </div>
      </div>
    </div>
  );
};

export default PersonalizationSettingsPage;
