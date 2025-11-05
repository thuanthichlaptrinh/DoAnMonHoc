import React, { useState, useEffect } from 'react';
import { 
  DocumentTextIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  UserIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  StarIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { candidateService } from '../../services/candidateService';

const CVBuilderPage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  
  // Form data
  const [formData, setFormData] = useState({
    personal: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      github: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
    languages: [],
    certifications: []
  });

  const [newItem, setNewItem] = useState({
    type: 'experience',
    data: {}
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await candidateService.getProfile();
      setProfile(response.data);
      
      // Initialize form data with profile data
      setFormData({
        personal: {
          fullName: response.data.fullName || '',
          email: response.data.email || '',
          phone: response.data.phone || '',
          address: '',
          linkedin: '',
          github: '',
          website: ''
        },
        summary: response.data.summary || '',
        experience: [],
        education: [],
        skills: response.data.skills || [],
        projects: [],
        languages: [],
        certifications: []
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayInputChange = (section, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addNewItem = (type) => {
    const newItemData = {
      id: Date.now(),
      ...getDefaultItemData(type)
    };

    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], newItemData]
    }));
  };

  const removeItem = (type, index) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const getDefaultItemData = (type) => {
    switch (type) {
      case 'experience':
        return {
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
          location: ''
        };
      case 'education':
        return {
          institution: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          gpa: '',
          description: ''
        };
      case 'projects':
        return {
          name: '',
          description: '',
          technologies: '',
          url: '',
          startDate: '',
          endDate: ''
        };
      case 'languages':
        return {
          language: '',
          proficiency: 'Native'
        };
      case 'certifications':
        return {
          name: '',
          issuer: '',
          date: '',
          credentialId: '',
          url: ''
        };
      default:
        return {};
    }
  };

  const handleSaveCV = async () => {
    try {
      setSaving(true);
      // Update profile with CV data
      await candidateService.updateProfile({
        fullName: formData.personal.fullName,
        email: formData.personal.email,
        phone: formData.personal.phone,
        summary: formData.summary,
        skills: formData.skills
      });
      alert('CV đã được lưu thành công!');
    } catch (error) {
      console.error('Error saving CV:', error);
      alert('Có lỗi xảy ra khi lưu CV. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  const downloadCV = () => {
    // This would typically generate a PDF
    alert('Tính năng tải CV sẽ được triển khai trong phiên bản tiếp theo');
  };

  const sections = [
    { id: 'personal', name: 'Thông tin cá nhân', icon: UserIcon },
    { id: 'summary', name: 'Mô tả bản thân', icon: DocumentTextIcon },
    { id: 'experience', name: 'Kinh nghiệm', icon: BriefcaseIcon },
    { id: 'education', name: 'Học vấn', icon: AcademicCapIcon },
    { id: 'skills', name: 'Kỹ năng', icon: StarIcon },
    { id: 'projects', name: 'Dự án', icon: DocumentTextIcon },
    { id: 'languages', name: 'Ngôn ngữ', icon: DocumentTextIcon },
    { id: 'certifications', name: 'Chứng chỉ', icon: DocumentTextIcon }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải CV Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CV Builder</h1>
          <p className="text-gray-600">Tạo CV chuyên nghiệp và hấp dẫn</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Các phần CV</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                      activeSection === section.id
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <section.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{section.name}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() => setPreviewMode(!previewMode)}
                  className="w-full flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  <EyeIcon className="h-4 w-4" />
                  {previewMode ? 'Chỉnh sửa' : 'Xem trước'}
                </button>
                
                <button
                  onClick={handleSaveCV}
                  disabled={saving}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <CheckIcon className="h-4 w-4" />
                  {saving ? 'Đang lưu...' : 'Lưu CV'}
                </button>

                <button
                  onClick={downloadCV}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <ArrowDownTrayIcon className="h-4 w-4" />
                  Tải CV
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {previewMode ? (
              <CVPreview data={formData} />
            ) : (
              <CVEditor 
                data={formData}
                setData={setFormData}
                activeSection={activeSection}
                onInputChange={handleInputChange}
                onArrayInputChange={handleArrayInputChange}
                onAddItem={addNewItem}
                onRemoveItem={removeItem}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// CV Editor Component
const CVEditor = ({ data, setData, activeSection, onInputChange, onArrayInputChange, onAddItem, onRemoveItem }) => {
  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Thông tin cá nhân</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên *</label>
                <input
                  type="text"
                  value={data.personal.fullName}
                  onChange={(e) => onInputChange('personal', 'fullName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={data.personal.email}
                  onChange={(e) => onInputChange('personal', 'email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại *</label>
                <input
                  type="tel"
                  value={data.personal.phone}
                  onChange={(e) => onInputChange('personal', 'phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ</label>
                <input
                  type="text"
                  value={data.personal.address}
                  onChange={(e) => onInputChange('personal', 'address', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
                <input
                  type="url"
                  value={data.personal.linkedin}
                  onChange={(e) => onInputChange('personal', 'linkedin', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">GitHub</label>
                <input
                  type="url"
                  value={data.personal.github}
                  onChange={(e) => onInputChange('personal', 'github', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        );

      case 'summary':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Mô tả bản thân</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tóm tắt về bản thân</label>
              <textarea
                value={data.summary}
                onChange={(e) => setData(prev => ({ ...prev, summary: e.target.value }))}
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Viết mô tả ngắn gọn về bản thân, kinh nghiệm và mục tiêu nghề nghiệp..."
              />
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Kỹ năng</h2>
              <button
                onClick={() => onAddItem('skills')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
              >
                <PlusIcon className="h-4 w-4" />
                Thêm kỹ năng
              </button>
            </div>
            <div className="space-y-4">
              {data.skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tên kỹ năng</label>
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) => onArrayInputChange('skills', index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mức độ</label>
                      <select
                        value={skill.level}
                        onChange={(e) => onArrayInputChange('skills', index, 'level', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="basic">Cơ bản</option>
                        <option value="intermediate">Trung bình</option>
                        <option value="advanced">Nâng cao</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem('skills', index)}
                    className="text-red-600 hover:text-red-800 p-2"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {data.skills.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <StarIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>Chưa có kỹ năng nào được thêm</p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {sections.find(s => s.id === activeSection)?.name || 'Phần khác'}
              </h2>
              <button
                onClick={() => onAddItem(activeSection)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
              >
                <PlusIcon className="h-4 w-4" />
                Thêm mới
              </button>
            </div>
            <div className="text-center py-8 text-gray-500">
              <p>Phần này sẽ được triển khai trong phiên bản tiếp theo</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {renderSection()}
    </div>
  );
};

// CV Preview Component
const CVPreview = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{data.personal.fullName}</h1>
          <div className="flex items-center justify-center gap-4 text-gray-600">
            <span>{data.personal.email}</span>
            <span>•</span>
            <span>{data.personal.phone}</span>
          </div>
          {data.personal.address && (
            <p className="text-gray-600 mt-2">{data.personal.address}</p>
          )}
        </div>

        {/* Summary */}
        {data.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Mô tả bản thân</h2>
            <p className="text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Kỹ năng</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill.name} ({skill.level})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Placeholder for other sections */}
        <div className="text-center py-8 text-gray-500">
          <p>Xem trước CV sẽ được hoàn thiện trong phiên bản tiếp theo</p>
        </div>
      </div>
    </div>
  );
};

export default CVBuilderPage;
