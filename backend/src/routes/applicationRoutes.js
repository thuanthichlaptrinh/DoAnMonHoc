import express from 'express';
import multer from 'multer';
import {
    getAllApplications,
    submitApplication,
    getApplication,
    withdrawApplication,
    updateApplicationStatus,
    getApplicationsByJob,
    getApplicationsByCandidate,
} from '../controllers/applicationController.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

// Cấu hình multer để upload file
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/resumes');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    },
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === 'application/pdf' ||
            file.mimetype === 'application/msword' ||
            file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ) {
            cb(null, true);
        } else {
            cb(new Error('Only .pdf, .doc & .docx format allowed!'));
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
});

const router = express.Router();

router.get('/', getAllApplications);
router.post('/', upload.single('resume'), submitApplication);
router.get('/job/:jobId', validateObjectId('jobId'), getApplicationsByJob);
router.get('/candidate/:candidateId', validateObjectId('candidateId'), getApplicationsByCandidate);
router.put('/:id/status', validateObjectId('id'), updateApplicationStatus);
router.get('/:id', validateObjectId('id'), getApplication);
router.delete('/:id', validateObjectId('id'), withdrawApplication);

export default router;
