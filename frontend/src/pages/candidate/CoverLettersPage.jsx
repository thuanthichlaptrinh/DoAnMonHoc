import React, { useState } from 'react';
import { DocumentTextIcon, PlusIcon } from '@heroicons/react/24/outline';

const CoverLettersPage = () => {
  const [letters, setLetters] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cover Letter của tôi</h1>
            <p className="text-gray-600">Tạo và quản lý các thư xin việc</p>
          </div>
          <button className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
            <PlusIcon className="h-4 w-4" />
            Tạo mới
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {letters.length === 0 ? (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có Cover Letter nào</h3>
              <p className="text-gray-600">Hãy bấm "Tạo mới" để viết cover letter đầu tiên của bạn</p>
            </div>
          ) : (
            <div className="p-6">Danh sách cover letter sẽ hiển thị tại đây</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoverLettersPage;
