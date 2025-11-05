import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from backend/.env
dotenv.config({ path: join(__dirname, '../../.env') });

import JobPost from '../models/JobPost.js';
import Employer from '../models/Employer.js';

const updateDeadlines = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully\n');

    const currentDate = new Date();
    const jobs = await JobPost.find();

    console.log(`📊 Found ${jobs.length} job posts to update\n`);

    for (const job of jobs) {
      const oldDeadline = new Date(job.deadline);
      
      // Tính deadline mới: thêm 1 năm từ deadline cũ
      const newDeadline = new Date(oldDeadline);
      newDeadline.setFullYear(newDeadline.getFullYear() + 1);
      
      // Hoặc set deadline là 60 ngày kể từ hôm nay
      const futureDeadline = new Date();
      futureDeadline.setDate(futureDeadline.getDate() + 60);
      
      // Cập nhật job
      job.deadline = futureDeadline;
      job.status = 'open';
      job.datePosted = currentDate;
      await job.save();

      // Cập nhật deadline trong Employer.jobPosts
      await Employer.updateOne(
        { 
          _id: job.employerId,
          'jobPosts.jobId': job._id 
        },
        {
          $set: {
            'jobPosts.$.deadline': futureDeadline
          }
        }
      );

      console.log(`✅ Updated: ${job.title}`);
      console.log(`   Old deadline: ${oldDeadline.toLocaleDateString('vi-VN')}`);
      console.log(`   New deadline: ${futureDeadline.toLocaleDateString('vi-VN')}`);
      console.log(`   Status: ${job.status}\n`);
    }

    console.log('━'.repeat(60));
    console.log('✅ All job deadlines updated successfully!');
    console.log(`📅 All jobs now have deadline: ${new Date(Date.now() + 60*24*60*60*1000).toLocaleDateString('vi-VN')}`);
    console.log('━'.repeat(60));

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating deadlines:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

updateDeadlines();
