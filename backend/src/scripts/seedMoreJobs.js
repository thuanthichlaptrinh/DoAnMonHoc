import mongoose from 'mongoose';
import dotenv from 'dotenv';
import JobPost from '../models/JobPost.js';
import Employer from '../models/Employer.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

const seedMoreJobPosts = async () => {
  try {
    console.log('🌱 Adding more job posts...');

    // Get existing employers
    const employers = await Employer.find({}).limit(4);
    
    if (employers.length === 0) {
      console.error('❌ No employers found. Please run seedData.js first.');
      process.exit(1);
    }

    const jobTitles = [
      'Fullstack Developer',
      'DevOps Engineer',
      'Data Scientist',
      'QA Engineer',
      'Product Manager',
      'Business Analyst',
      'System Administrator',
      'Security Analyst',
      'Mobile Developer',
      'Solutions Architect',
      'Database Administrator',
      'Network Administrator',
      'Cloud Engineer',
      'AI Engineer',
      'Blockchain Developer'
    ];

    const cities = ['Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Cần Thơ', 'Hải Phòng'];
    const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
    const workModes = ['On-site', 'Remote', 'Hybrid'];
    const levels = ['Intern', 'Junior', 'Senior', 'Manager'];
    const salaryRanges = [
      '5-8 triệu VNĐ',
      '8-12 triệu VNĐ',
      '12-18 triệu VNĐ',
      '18-25 triệu VNĐ',
      '25-35 triệu VNĐ',
      '35+ triệu VNĐ'
    ];

    const newJobs = [];

    for (let i = 0; i < 50; i++) {
      const employer = employers[i % employers.length];
      const title = jobTitles[i % jobTitles.length];
      const level = levels[Math.floor(Math.random() * levels.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      const jobType = jobTypes[Math.floor(Math.random() * jobTypes.length)];
      const workMode = workModes[Math.floor(Math.random() * workModes.length)];
      const salary = salaryRanges[Math.floor(Math.random() * salaryRanges.length)];

      newJobs.push({
        employerId: employer._id,
        title: `${title} #${i + 1}`,
        description: `Chúng tôi đang tìm kiếm một ${title} có kinh nghiệm. Bạn sẽ làm việc trong môi trường chuyên nghiệp với cơ hội phát triển sự nghiệp.`,
        position: {
          title: title,
          level: level,
          type: jobType,
          workMode: workMode
        },
        skillsRequired: [
          { name: 'Skill 1', level: 'advanced' },
          { name: 'Skill 2', level: 'intermediate' },
          { name: 'Skill 3', level: 'basic' }
        ],
        location: {
          city: city,
          address: `${100 + i} Đường ABC, ${city}`
        },
        salary: salary,
        language: 'Tiếng Việt',
        deadline: new Date(Date.now() + (30 + i) * 24 * 60 * 60 * 1000),
        status: 'open'
      });
    }

    const created = await JobPost.insertMany(newJobs);
    console.log(`✅ Created ${created.length} job posts`);

    // Update employers with new job posts
    for (const employer of employers) {
      const jobPosts = await JobPost.find({ employerId: employer._id }).select('_id title deadline');
      await Employer.findByIdAndUpdate(employer._id, { jobPosts });
    }

    console.log('🎉 Done! Total job posts in database should now be 55+');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedMoreJobPosts());
