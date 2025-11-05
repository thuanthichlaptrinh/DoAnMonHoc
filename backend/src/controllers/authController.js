import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import Account from '../models/Account.js';
import Candidate from '../models/Candidate.js';
import Employer from '../models/Employer.js';
import { sendMail } from '../utils/mailer.js';

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Kiểm tra tài khoản tồn tại
    const account = await Account.findOne({ username });
    if (!account) {
      return res.status(401).json({
        status: 'error',
        message: 'Tài khoản không tồn tại'
      });
    }

    // Kiểm tra mật khẩu
    const isMatch = await account.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Mật khẩu không chính xác'
      });
    }

    // Kiểm tra trạng thái tài khoản
    if (account.status === 'locked') {
      return res.status(403).json({
        status: 'error',
        message: 'Tài khoản đã bị khóa'
      });
    }

    // Cập nhật thời gian đăng nhập
    account.lastLogin = new Date();
    await account.save();

    // Tạo JWT token
    const token = jwt.sign(
      { 
        id: account._id,
        type: account.type,
        candidateId: account.candidateId,
        employerId: account.employerId
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      status: 'success',
      data: {
        token,
        username: account.username,
        type: account.type,
        candidateId: account.candidateId,
        employerId: account.employerId
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

export const register = async (req, res) => {
  try {
    const { username, password, type, ...profileData } = req.body;

    // Kiểm tra username đã tồn tại
    const existingAccount = await Account.findOne({ username });
    if (existingAccount) {
      return res.status(400).json({
        status: 'error',
        message: 'Tên đăng nhập đã tồn tại'
      });
    }

    // Tạo profile dựa vào loại tài khoản
    let profileId;
    if (type === 'candidate') {
      const candidate = new Candidate(profileData);
      await candidate.save();
      profileId = { candidateId: candidate._id };
    } else if (type === 'employer') {
      const employer = new Employer(profileData);
      await employer.save();
      profileId = { employerId: employer._id };
    }

    // Tạo tài khoản mới
    const account = new Account({
      username,
      password,
      type,
      ...profileId
    });

    await account.save();

    // Gửi email thông báo (xử lý lỗi riêng)
    try {
      const emailContent = `
        Chào mừng bạn đến với hệ thống tuyển dụng JobLink!
        Tài khoản của bạn đã được tạo thành công.
        Username: ${username}
      `;

      await sendMail(
        profileData.email,
        'Đăng ký tài khoản thành công',
        emailContent
      );
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError.message);
      // Không throw error để không ảnh hưởng đến việc tạo account
    }

    res.status(201).json({
      status: 'success',
      message: 'Tạo tài khoản thành công'
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

export const validateToken = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Token không tồn tại'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const account = await Account.findById(decoded.id);

    if (!account || account.status === 'locked') {
      return res.status(401).json({
        status: 'error',
        message: 'Token không hợp lệ hoặc tài khoản đã bị khóa'
      });
    }

    res.json({
      status: 'success',
      data: {
        id: account._id,
        type: account.type,
        candidateId: account.candidateId,
        employerId: account.employerId
      }
    });

  } catch (error) {
    res.status(401).json({
      status: 'error',
      message: 'Token không hợp lệ'
    });
  }
};