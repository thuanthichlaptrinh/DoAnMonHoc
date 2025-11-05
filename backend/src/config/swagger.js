import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'JobLink API Documentation',
            version: '1.0.0',
            description: 'API documentation cho hệ thống tìm việc làm JobLink',
            contact: {
                name: 'JobLink Team',
                email: 'support@joblink.com',
            },
        },
        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Development server',
            },
            {
                url: 'https://api.joblink.com',
                description: 'Production server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Nhập JWT token để xác thực',
                },
            },
            schemas: {
                // Account Schema
                Account: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        username: { type: 'string', example: 'johndoe' },
                        type: { type: 'string', enum: ['candidate', 'employer', 'admin'], example: 'candidate' },
                        status: { type: 'string', enum: ['active', 'inactive', 'suspended'], default: 'active' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                // Candidate Schema
                Candidate: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        accountId: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        fullName: { type: 'string', example: 'Nguyễn Văn A' },
                        email: { type: 'string', example: 'nguyenvana@example.com' },
                        phone: { type: 'string', example: '0123456789' },
                        gender: { type: 'string', enum: ['Nam', 'Nữ', 'Khác'], example: 'Nam' },
                        birthDate: { type: 'string', format: 'date', example: '1995-01-01' },
                        address: { type: 'string', example: 'Hà Nội' },
                        education: { type: 'string', example: 'Đại học' },
                        experience: { type: 'string', example: '2 năm' },
                        skills: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'JavaScript' },
                                    level: {
                                        type: 'string',
                                        enum: ['beginner', 'intermediate', 'advanced', 'expert'],
                                        example: 'intermediate',
                                    },
                                },
                            },
                        },
                        summary: { type: 'string', example: 'Lập trình viên với 2 năm kinh nghiệm' },
                        avatar: { type: 'string', example: 'https://example.com/avatar.jpg' },
                        cv: { type: 'string', example: 'path/to/cv.pdf' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                // Employer Schema
                Employer: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        accountId: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        companyName: { type: 'string', example: 'Công ty TNHH ABC' },
                        companySize: { type: 'string', example: '50-100 nhân viên' },
                        industry: { type: 'string', example: 'Công nghệ thông tin' },
                        description: { type: 'string', example: 'Công ty chuyên về phát triển phần mềm' },
                        website: { type: 'string', example: 'https://abc.com' },
                        contactPerson: { type: 'string', example: 'Trần Văn B' },
                        email: { type: 'string', example: 'contact@abc.com' },
                        phone: { type: 'string', example: '0987654321' },
                        address: { type: 'string', example: 'Hồ Chí Minh' },
                        logo: { type: 'string', example: 'https://example.com/logo.jpg' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                // JobPost Schema
                JobPost: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        employerId: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        title: { type: 'string', example: 'Senior Frontend Developer' },
                        description: { type: 'string', example: 'Tuyển dụng lập trình viên Frontend có kinh nghiệm' },
                        requirements: { type: 'string', example: 'Yêu cầu: 3+ năm kinh nghiệm React, TypeScript' },
                        benefits: { type: 'string', example: 'Lương thỏa thuận, bảo hiểm đầy đủ' },
                        salary: {
                            type: 'object',
                            properties: {
                                min: { type: 'number', example: 15000000 },
                                max: { type: 'number', example: 25000000 },
                                currency: { type: 'string', example: 'VND' },
                            },
                        },
                        location: { type: 'string', example: 'Hà Nội' },
                        jobType: {
                            type: 'string',
                            enum: ['full-time', 'part-time', 'contract', 'internship'],
                            example: 'full-time',
                        },
                        experience: { type: 'string', example: '3-5 năm' },
                        deadline: { type: 'string', format: 'date-time' },
                        status: { type: 'string', enum: ['open', 'closed', 'draft'], default: 'open' },
                        views: { type: 'number', default: 0 },
                        skills: {
                            type: 'array',
                            items: { type: 'string' },
                            example: ['React', 'TypeScript', 'Node.js'],
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                // Application Schema
                Application: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        candidateId: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        jobPostId: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        resume: { type: 'string', example: 'path/to/resume.pdf' },
                        coverLetter: { type: 'string', example: 'Thư xin việc...' },
                        status: {
                            type: 'string',
                            enum: ['pending', 'reviewing', 'shortlisted', 'rejected', 'accepted'],
                            default: 'pending',
                        },
                        appliedAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                // Error Response
                Error: {
                    type: 'object',
                    properties: {
                        status: { type: 'string', example: 'error' },
                        message: { type: 'string', example: 'Error message' },
                    },
                },
                // Success Response
                Success: {
                    type: 'object',
                    properties: {
                        status: { type: 'string', example: 'success' },
                        message: { type: 'string', example: 'Operation successful' },
                        data: { type: 'object' },
                    },
                },
            },
            responses: {
                UnauthorizedError: {
                    description: 'Access token is missing or invalid',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error',
                            },
                            example: {
                                status: 'error',
                                message: 'No token, authorization denied',
                            },
                        },
                    },
                },
                NotFoundError: {
                    description: 'Resource not found',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error',
                            },
                            example: {
                                status: 'error',
                                message: 'Resource not found',
                            },
                        },
                    },
                },
                ValidationError: {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error',
                            },
                            example: {
                                status: 'error',
                                message: 'Validation failed',
                            },
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: 'Auth',
                description: 'Authentication endpoints - Đăng nhập, đăng ký',
            },
            {
                name: 'Accounts',
                description: 'Account management endpoints - Quản lý tài khoản (Admin)',
            },
            {
                name: 'Candidates',
                description: 'Candidate endpoints - Quản lý ứng viên',
            },
            {
                name: 'Employers',
                description: 'Employer endpoints - Quản lý nhà tuyển dụng',
            },
            {
                name: 'Jobs',
                description: 'Job posts endpoints - Quản lý tin tuyển dụng',
            },
            {
                name: 'Applications',
                description: 'Application endpoints - Quản lý đơn ứng tuyển',
            },
        ],
    },
    apis: ['./src/routes/*.js', './src/controllers/*.js'], // Đường dẫn đến các file routes
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
