import express from 'express';
import {
  getAllCandidates,
  getCandidateProfile,
  updateCandidateProfile,
  getCandidateApplications,
  updateCandidateSkills,
  searchJobsBySkills
} from '../controllers/candidateController.js';

const router = express.Router();

// Lấy danh sách tất cả ứng viên (admin)
router.get('/', getAllCandidates);

// Lấy thông tin profile ứng viên
router.get('/profile', getCandidateProfile);

// Cập nhật profile ứng viên
router.put('/profile', updateCandidateProfile);

// Lấy danh sách các đơn ứng tuyển
router.get('/applications', getCandidateApplications);

// Cập nhật kỹ năng
router.put('/skills', updateCandidateSkills);

// Tìm kiếm việc làm phù hợp với kỹ năng
router.get('/matching-jobs', searchJobsBySkills);

export default router;