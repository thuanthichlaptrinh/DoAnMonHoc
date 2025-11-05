import React from 'react';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

const SuggestionsSettingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cài đặt gợi ý việc làm</h1>
          <p className="text-gray-600">Tùy chỉnh cách hệ thống đề xuất việc làm cho bạn</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <AdjustmentsHorizontalIcon className="h-6 w-6 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Tùy chọn gợi ý</h2>
          </div>
          <div className="space-y-4 text-gray-600">
            <p>Các tùy chọn cài đặt gợi ý sẽ được thêm ở đây (ví dụ: lĩnh vực ưu tiên, vị trí, mức lương,...)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestionsSettingsPage;
