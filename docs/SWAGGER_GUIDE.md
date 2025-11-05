# 📚 Hướng dẫn sử dụng Swagger API Documentation

## ✅ Đã cấu hình

Swagger đã được tích hợp thành công vào backend của bạn với các tính năng:

### 1. **Packages đã cài đặt**
- `swagger-jsdoc` - Generate OpenAPI specification từ JSDoc comments
- `swagger-ui-express` - Serve Swagger UI để xem và test API

### 2. **Files đã tạo/chỉnh sửa**
- ✅ `backend/src/config/swagger.js` - Cấu hình Swagger
- ✅ `backend/src/server.js` - Tích hợp Swagger middleware
- ✅ `backend/src/routes/authRoutes.js` - Thêm Swagger annotations
- ✅ `backend/src/routes/jobPostRoutes.js` - Thêm Swagger annotations
- ✅ `backend/src/routes/applicationRoutes.js` - Thêm Swagger annotations

---

## 🚀 Cách truy cập Swagger UI

### Bước 1: Khởi động backend
```bash
cd backend
npm run dev
```

### Bước 2: Mở trình duyệt và truy cập
```
http://localhost:5000/api-docs
```

Bạn sẽ thấy giao diện Swagger UI với tất cả các API endpoints được document đầy đủ!

---

## 🎯 Tính năng của Swagger UI

### 1. **Xem toàn bộ API endpoints**
- Tất cả routes được nhóm theo tags (Auth, Jobs, Applications, etc.)
- Mô tả chi tiết cho từng endpoint
- Các parameters, request body, responses

### 2. **Test API trực tiếp**
- Click vào endpoint → Click "Try it out"
- Nhập parameters/body
- Click "Execute" để gửi request
- Xem response trực tiếp

### 3. **Authentication**
Để test các protected endpoints:
1. Đăng nhập qua `/api/auth/login` để lấy token
2. Click nút **"Authorize"** ở góc trên bên phải
3. Nhập token theo format: `Bearer YOUR_TOKEN_HERE`
4. Click "Authorize" và "Close"
5. Giờ bạn có thể test các protected endpoints

---

## 📝 Cách thêm documentation cho routes mới

Khi bạn tạo route mới, thêm JSDoc comment phía trên route:

### Ví dụ cho GET endpoint:
```javascript
/**
 * @swagger
 * /api/endpoint:
 *   get:
 *     summary: Mô tả ngắn gọn
 *     tags: [TagName]
 *     parameters:
 *       - in: query
 *         name: paramName
 *         schema:
 *           type: string
 *         description: Mô tả parameter
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SchemaName'
 */
router.get('/endpoint', controller);
```

### Ví dụ cho POST endpoint với authentication:
```javascript
/**
 * @swagger
 * /api/endpoint:
 *   post:
 *     summary: Mô tả ngắn gọn
 *     tags: [TagName]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - field1
 *             properties:
 *               field1:
 *                 type: string
 *                 example: value1
 *     responses:
 *       201:
 *         description: Tạo thành công
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 */
router.post('/endpoint', controller);
```

---

## 🔧 Cấu hình đã có

### Schemas (Models)
Đã định nghĩa các schemas trong `swagger.js`:
- ✅ Account
- ✅ Candidate
- ✅ Employer
- ✅ JobPost
- ✅ Application
- ✅ Error
- ✅ Success

### Common Responses
- ✅ UnauthorizedError (401)
- ✅ NotFoundError (404)
- ✅ ValidationError (400)

### Tags (Nhóm endpoints)
- ✅ Auth - Authentication endpoints
- ✅ Accounts - Account management
- ✅ Candidates - Candidate endpoints
- ✅ Employers - Employer endpoints
- ✅ Jobs - Job posts endpoints
- ✅ Applications - Application endpoints

---

## 📊 Các routes đã có documentation

### Auth Routes (`/api/auth`)
- ✅ POST `/api/auth/login` - Đăng nhập
- ✅ POST `/api/auth/register` - Đăng ký
- ✅ POST `/api/auth/validate-token` - Xác thực token

### Job Routes (`/api/jobs`)
- ✅ GET `/api/jobs` - Lấy danh sách công việc
- ✅ GET `/api/jobs/search` - Tìm kiếm công việc
- ✅ GET `/api/jobs/recent` - Công việc mới nhất
- ✅ GET `/api/jobs/:id` - Chi tiết công việc
- ✅ POST `/api/jobs/:id/view` - Tăng lượt xem
- ✅ POST `/api/jobs` - Tạo tin tuyển dụng (Protected)
- ✅ PUT `/api/jobs/:id` - Cập nhật tin (Protected)
- ✅ DELETE `/api/jobs/:id` - Xóa tin (Protected)

### Application Routes (`/api/applications`)
- ✅ GET `/api/applications` - Danh sách đơn (Admin)
- ✅ POST `/api/applications` - Nộp đơn (với file upload)
- ✅ GET `/api/applications/job/:jobId` - Đơn theo job
- ✅ GET `/api/applications/candidate/:candidateId` - Đơn theo candidate
- ✅ GET `/api/applications/:id` - Chi tiết đơn
- ✅ PUT `/api/applications/:id/status` - Cập nhật trạng thái
- ✅ DELETE `/api/applications/:id` - Rút đơn

---

## 🔜 Các routes cần thêm documentation

Bạn có thể tự thêm Swagger annotations cho các routes sau:

### Candidate Routes (`/api/candidates`)
- GET `/api/candidates` - Danh sách ứng viên
- GET `/api/candidates/profile` - Profile của tôi
- PUT `/api/candidates/profile` - Cập nhật profile
- GET `/api/candidates/applications` - Đơn của tôi
- PUT `/api/candidates/skills` - Cập nhật skills
- GET `/api/candidates/matching-jobs` - Jobs phù hợp

### Employer Routes (`/api/employers`)
- GET `/api/employers` - Danh sách nhà tuyển dụng
- GET `/api/employers/profile` - Profile của tôi
- PUT `/api/employers/profile` - Cập nhật profile
- GET `/api/employers/jobs` - Jobs đã đăng
- GET `/api/employers/jobs/:id/applications` - Đơn ứng tuyển

### Account Routes (`/api/accounts`)
- GET `/api/accounts` - Danh sách tài khoản (Admin)
- PUT `/api/accounts/:id/status` - Cập nhật trạng thái (Admin)

---

## 💡 Tips

### 1. **Sử dụng $ref để tái sử dụng**
Thay vì viết lại schema, dùng `$ref`:
```javascript
schema:
  $ref: '#/components/schemas/JobPost'
```

### 2. **Group responses chung**
Dùng common responses:
```javascript
responses:
  401:
    $ref: '#/components/responses/UnauthorizedError'
```

### 3. **Example values**
Luôn thêm `example` để người dùng dễ hiểu:
```javascript
properties:
  username:
    type: string
    example: johndoe
```

### 4. **File upload**
Dùng `multipart/form-data` với `format: binary`:
```javascript
requestBody:
  content:
    multipart/form-data:
      schema:
        properties:
          file:
            type: string
            format: binary
```

---

## 🎨 Customization

### Thay đổi theme/style
Trong `server.js`, bạn có thể custom Swagger UI:
```javascript
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'JobLink API Documentation',
  customfavIcon: '/path/to/favicon.ico'
}));
```

### Thêm servers mới
Trong `swagger.js`, thêm vào `servers` array:
```javascript
servers: [
  {
    url: 'http://localhost:5000',
    description: 'Development server'
  },
  {
    url: 'https://staging.joblink.com',
    description: 'Staging server'
  }
]
```

---

## 🐛 Troubleshooting

### Swagger UI không hiển thị
1. Kiểm tra backend đã chạy chưa
2. Kiểm tra console có lỗi không
3. Xem file `swagger.js` có đúng syntax không

### Endpoints không xuất hiện
1. Kiểm tra JSDoc comment có đúng format không
2. Kiểm tra `apis` path trong `swagger.js`:
```javascript
apis: ['./src/routes/*.js']
```
3. Restart server sau khi thêm annotations

### Authentication không hoạt động
1. Đảm bảo đã click "Authorize" và nhập token
2. Format token phải là: `Bearer YOUR_JWT_TOKEN`
3. Token phải còn hạn (check expiry)

---

## 📖 Tài liệu tham khảo

- [Swagger OpenAPI Specification](https://swagger.io/specification/)
- [swagger-jsdoc Documentation](https://github.com/Surnet/swagger-jsdoc)
- [swagger-ui-express Documentation](https://github.com/scottie1984/swagger-ui-express)

---

## ✨ Kết luận

Swagger đã được cấu hình hoàn chỉnh cho project JobLink! 

**Để bắt đầu:**
1. Chạy backend: `npm run dev`
2. Mở trình duyệt: `http://localhost:5000/api-docs`
3. Thử test các API endpoints!

**Next steps:**
- Thêm documentation cho các routes còn lại
- Custom theme cho phù hợp với brand
- Share link này với team để mọi người cùng dùng

Happy coding! 🚀
