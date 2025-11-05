import React, { useState } from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';

const SavedJobsPage = () => {
  const [jobs, setJobs] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Việc làm đã lưu</h1>
          <p className="text-gray-600">Lưu và theo dõi các tin tuyển dụng bạn quan tâm</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <HeartIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có việc làm nào được lưu</h3>
              <p className="text-gray-600">Hãy bấm vào biểu tượng trái tim ở trang chi tiết việc làm để lưu lại</p>
            </div>
          ) : (
            <div className="p-6">Danh sách việc làm đã lưu sẽ hiển thị tại đây</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedJobsPage;
