import React from 'react';
import { HandThumbUpIcon } from '@heroicons/react/24/outline';

const EmployersInterestedPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Nhà tuyển dụng muốn kết nối</h1>
          <p className="text-gray-600">Danh sách nhà tuyển dụng quan tâm tới hồ sơ của bạn</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-center py-12">
            <HandThumbUpIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có nhà tuyển dụng nào</h3>
            <p className="text-gray-600">Khi có nhà tuyển dụng quan tâm, thông tin sẽ hiện tại đây</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployersInterestedPage;
