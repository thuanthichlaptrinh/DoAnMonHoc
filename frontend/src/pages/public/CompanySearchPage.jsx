import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon, BuildingOfficeIcon, MapPinIcon, BriefcaseIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import { api } from '../../services/api';

const CompanySearchPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    field: '',
    city: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0
  });

  const fetchCompanies = async (pageNum = 1) => {
    setLoading(true);
    try {
      const params = {
        page: pageNum,
        limit: 12,
        ...filters
      };

      if (searchQuery) {
        params.q = searchQuery;
      }

      console.log('Fetching companies with params:', params);
      const response = await api.get('/employers/public', { params });
      console.log('Response:', response.data);
      
      if (response.data.status === 'success') {
        console.log('Companies fetched:', response.data.data.employers);
        setCompanies(response.data.data.employers);
        setPagination({
          page: pageNum,
          limit: 12,
          total: response.data.data.total,
          pages: response.data.data.pages
        });
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
      toast.error('Không thể tải danh sách công ty');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('CompanySearchPage mounted, fetching companies...');
    fetchCompanies(1);
  }, [searchQuery, filters]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Reset to page 1 and fetch
    fetchCompanies(1);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Khám phá các công ty hàng đầu</h1>
          <p className="text-lg text-purple-100 mb-8">
            Tìm kiếm và kết nối với các nhà tuyển dụng uy tín
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-4xl">
            <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex items-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm công ty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 outline-none text-gray-700"
                />
              </div>

              <select
                name="field"
                value={filters.field}
                onChange={handleFilterChange}
                className="px-4 py-2 text-gray-700 outline-none cursor-pointer"
              >
                <option value="">Tất cả lĩnh vực</option>
                <option value="IT">Công nghệ thông tin</option>
                <option value="Finance">Tài chính - Ngân hàng</option>
                <option value="Education">Giáo dục</option>
                <option value="Healthcare">Y tế - Sức khỏe</option>
                <option value="Marketing">Marketing - Truyền thông</option>
                <option value="Retail">Bán lẻ</option>
                <option value="Manufacturing">Sản xuất</option>
              </select>

              <button
                type="submit"
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Tìm kiếm
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Companies List */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Đang tải...</p>
          </div>
        ) : companies.length === 0 ? (
          <div className="text-center py-12">
            <BuildingOfficeIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">Không tìm thấy công ty nào</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Tìm thấy <span className="font-semibold text-purple-600">{pagination.total}</span> công ty
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company) => (
                <Link
                  key={company._id}
                  to={`/companies/${company._id}`}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6"
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-purple-100 rounded-lg p-3 mr-4">
                      <BuildingOfficeIcon className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {company.companyName}
                      </h3>
                      <p className="text-sm text-gray-500">{company.field}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {company.description}
                  </p>

                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    <span>{company.address}</span>
                  </div>

                  {company.jobPosts && company.jobPosts.length > 0 && (
                    <div className="flex items-center text-sm text-purple-600 mt-4 pt-4 border-t border-gray-100">
                      <BriefcaseIcon className="h-4 w-4 mr-2" />
                      <span>{company.jobPosts.length} vị trí đang tuyển</span>
                    </div>
                  )}
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center mt-12">
                <nav className="flex space-x-2">
                  <button
                    onClick={() => fetchCompanies(Math.max(1, pagination.page - 1))}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Trước
                  </button>

                  {[...Array(pagination.pages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => fetchCompanies(index + 1)}
                      className={`px-4 py-2 rounded-lg ${
                        pagination.page === index + 1
                          ? 'bg-purple-600 text-white'
                          : 'border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => fetchCompanies(Math.min(pagination.pages, pagination.page + 1))}
                    disabled={pagination.page === pagination.pages}
                    className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Sau
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CompanySearchPage;
