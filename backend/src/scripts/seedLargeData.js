import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../../.env') });

import Account from '../models/Account.js';
import Candidate from '../models/Candidate.js';
import Employer from '../models/Employer.js';
import JobPost from '../models/JobPost.js';
import Application from '../models/Application.js';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully\n');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Seed data
const seedLargeData = async () => {
  try {
    await connectDB();

    // Xóa dữ liệu cũ
    console.log('🗑️  Clearing existing data...');
    await Account.deleteMany({});
    await Candidate.deleteMany({});
    await Employer.deleteMany({});
    await JobPost.deleteMany({});
    await Application.deleteMany({});
    console.log('✅ Cleared existing data\n');

    // Tạo 30 Candidates
    console.log('👤 Creating 30 candidates...');
    const candidates = [];
    const firstNames = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Võ', 'Phan', 'Vũ', 'Đặng'];
    const middleNames = ['Văn', 'Thị', 'Hữu', 'Đức', 'Minh', 'Anh', 'Quốc', 'Thành', 'Thanh', 'Hoài'];
    const lastNames = ['An', 'Bình', 'Cường', 'Dũng', 'Hà', 'Hùng', 'Khoa', 'Linh', 'Mai', 'Nam', 'Phong', 'Quân', 'Sơn', 'Tài', 'Tuấn', 'Vân', 'Vinh', 'Yến'];
    
    const skills = [
      { name: 'JavaScript', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'React', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Node.js', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Python', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Java', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'SQL', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'MongoDB', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Docker', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'AWS', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Git', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'TypeScript', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Angular', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Vue.js', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'PHP', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Laravel', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'C#', levels: ['basic', 'intermediate', 'advanced'] },
      { name: '.NET', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Flutter', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'React Native', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'UI/UX Design', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Figma', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Photoshop', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Excel', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'Marketing', levels: ['basic', 'intermediate', 'advanced'] },
      { name: 'SEO', levels: ['basic', 'intermediate', 'advanced'] }
    ];

    const educations = [
      'Đại học Bách Khoa Hà Nội',
      'Đại học Quốc gia Hà Nội',
      'Đại học Kinh tế Quốc dân',
      'Đại học Công nghệ - ĐHQGHN',
      'Đại học Bách Khoa TP.HCM',
      'Đại học Quốc gia TP.HCM',
      'Đại học FPT',
      'Đại học RMIT',
      'Đại học Ngoại thương',
      'Đại học Sư phạm Hà Nội'
    ];

    const experiences = [
      'Chưa có kinh nghiệm',
      '6 tháng - 1 năm',
      '1 - 2 năm',
      '2 - 3 năm',
      '3 - 5 năm',
      '5 - 10 năm',
      'Trên 10 năm'
    ];

    for (let i = 0; i < 30; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const middleName = middleNames[Math.floor(Math.random() * middleNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${firstName} ${middleName} ${lastName}`;
      
      // Random 3-5 skills
      const numSkills = 3 + Math.floor(Math.random() * 3);
      const candidateSkills = [];
      const selectedSkillIndices = new Set();
      
      while (candidateSkills.length < numSkills) {
        const skillIndex = Math.floor(Math.random() * skills.length);
        if (!selectedSkillIndices.has(skillIndex)) {
          selectedSkillIndices.add(skillIndex);
          const skill = skills[skillIndex];
          candidateSkills.push({
            name: skill.name,
            level: skill.levels[Math.floor(Math.random() * skill.levels.length)]
          });
        }
      }

      const candidate = await Candidate.create({
        fullName,
        email: `candidate${i + 1}@example.com`,
        phone: `098${Math.floor(1000000 + Math.random() * 9000000)}`,
        gender: Math.random() > 0.5 ? 'Nam' : 'Nữ',
        birthDate: new Date(1990 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        education: educations[Math.floor(Math.random() * educations.length)],
        experience: experiences[Math.floor(Math.random() * experiences.length)],
        skills: candidateSkills,
        summary: `Tôi là ${fullName}, có kinh nghiệm làm việc trong lĩnh vực công nghệ thông tin. Tôi luôn sẵn sàng học hỏi và phát triển kỹ năng mới.`
      });

      candidates.push(candidate);
    }
    console.log(`✅ Created ${candidates.length} candidates\n`);

    // Tạo 25 Employers
    console.log('🏢 Creating 25 employers...');
    const employers = [];
    const companyPrefixes = ['FPT', 'Viettel', 'VNPT', 'CMC', 'TMA', 'NashTech', 'KMS', 'Bosch', 'Samsung', 'LG'];
    const companySuffixes = ['Solutions', 'Technology', 'Group', 'Corporation', 'Vietnam', 'Digital', 'Systems', 'Software', 'Innovation', 'Global'];
    const fields = ['IT', 'Finance', 'Education', 'Healthcare', 'Marketing', 'Retail', 'Manufacturing', 'E-commerce', 'Consulting', 'Telecommunications'];
    const cities = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ'];
    const streets = ['Trần Duy Hưng', 'Nguyễn Huệ', 'Lê Lợi', 'Võ Văn Tần', 'Điện Biên Phủ', 'Hoàng Diệu', 'Hai Bà Trưng'];

    for (let i = 0; i < 25; i++) {
      const prefix = companyPrefixes[Math.floor(Math.random() * companyPrefixes.length)];
      const suffix = companySuffixes[Math.floor(Math.random() * companySuffixes.length)];
        const companyName = `${prefix} ${suffix} ${i + 1}`;
      const city = cities[Math.floor(Math.random() * cities.length)];
      const street = streets[Math.floor(Math.random() * streets.length)];
      
      const employer = await Employer.create({
          companyName: companyName,
        field: fields[Math.floor(Math.random() * fields.length)],
          email: `contact${i + 1}@${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
        phone: `024${Math.floor(10000000 + Math.random() * 90000000)}`,
        address: `${Math.floor(Math.random() * 200) + 1} ${street}, ${city}`,
        description: `${companyName} là một trong những công ty hàng đầu trong lĩnh vực của mình tại Việt Nam. Chúng tôi cam kết mang đến môi trường làm việc chuyên nghiệp, năng động và nhiều cơ hội phát triển.`,
        website: `https://www.${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
        jobPosts: []
      });

      employers.push(employer);
    }
    console.log(`✅ Created ${employers.length} employers\n`);

    // Tạo 50 Job Posts
    console.log('💼 Creating 50 job posts...');
    const jobPosts = [];
    const jobTitles = [
      'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer',
      'DevOps Engineer', 'Data Analyst', 'Data Scientist', 'QA Engineer',
      'UI/UX Designer', 'Product Manager', 'Project Manager', 'Business Analyst',
      'Marketing Manager', 'Content Writer', 'SEO Specialist', 'Graphic Designer',
      'HR Manager', 'Accountant', 'Sales Executive', 'Customer Service Representative'
    ];
    
    const levels = ['Intern', 'Junior', 'Senior', 'Manager'];
    const salaryRanges = [
      '5-10 triệu', '8-15 triệu', '10-20 triệu', '15-25 triệu',
      '20-30 triệu', '25-35 triệu', '30-40 triệu', '35-50 triệu', 'Thỏa thuận'
    ];
    
    const languages = ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Nhật', 'Tiếng Hàn', 'Tiếng Trung'];

    for (let i = 0; i < 50; i++) {
      const employer = employers[Math.floor(Math.random() * employers.length)];
      const title = jobTitles[Math.floor(Math.random() * jobTitles.length)];
      const level = levels[Math.floor(Math.random() * levels.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      
      // Random 2-4 required skills
      const numRequiredSkills = 2 + Math.floor(Math.random() * 3);
      const requiredSkills = [];
      const selectedSkillIndices = new Set();
      
      while (requiredSkills.length < numRequiredSkills) {
        const skillIndex = Math.floor(Math.random() * skills.length);
        if (!selectedSkillIndices.has(skillIndex)) {
          selectedSkillIndices.add(skillIndex);
          const skill = skills[skillIndex];
          requiredSkills.push({
            name: skill.name,
            level: skill.levels[Math.floor(Math.random() * skill.levels.length)]
          });
        }
      }

      const deadlineDays = 30 + Math.floor(Math.random() * 60); // 30-90 days from now
      const deadline = new Date();
      deadline.setDate(deadline.getDate() + deadlineDays);

      const jobPost = await JobPost.create({
        employerId: employer._id,
        title,
        description: `Chúng tôi đang tìm kiếm ${title} để tham gia vào đội ngũ phát triển của chúng tôi. Bạn sẽ có cơ hội làm việc với các dự án thú vị và team work năng động.`,
        position: {
          title,
          level
        },
        skillsRequired: requiredSkills,
        location: {
          city,
          address: `${Math.floor(Math.random() * 200) + 1} ${streets[Math.floor(Math.random() * streets.length)]}, ${city}`
        },
        salary: salaryRanges[Math.floor(Math.random() * salaryRanges.length)],
        language: languages[Math.floor(Math.random() * languages.length)],
        deadline,
        status: 'open',
        views: Math.floor(Math.random() * 500),
        applicationsCount: 0
      });

      jobPosts.push(jobPost);

      // Update employer's jobPosts array
      await Employer.findByIdAndUpdate(employer._id, {
        $push: {
          jobPosts: {
            jobId: jobPost._id,
            title: jobPost.title,
            deadline: jobPost.deadline
          }
        }
      });
    }
    console.log(`✅ Created ${jobPosts.length} job posts\n`);

    // Tạo 80 Applications
    console.log('📝 Creating 80 applications...');
    const applications = [];
    const statuses = ['Submitted', 'Reviewed', 'Interviewed', 'Rejected', 'Hired'];

    for (let i = 0; i < 80; i++) {
      const candidate = candidates[Math.floor(Math.random() * candidates.length)];
      const jobPost = jobPosts[Math.floor(Math.random() * jobPosts.length)];
      
      // Get employer info
      const employer = await Employer.findById(jobPost.employerId);

      const application = await Application.create({
        candidateId: candidate._id,
        jobpostId: jobPost._id,
        resumeFile: `resume_${candidate.fullName.replace(/\s/g, '_')}.pdf`,
        coverLetter: `Kính gửi quý công ty,\n\nTôi là ${candidate.fullName}, tôi rất quan tâm đến vị trí ${jobPost.title} tại ${employer.companyName}. Với kinh nghiệm ${candidate.experience} và các kỹ năng của mình, tôi tin rằng tôi sẽ đóng góp tích cực cho công ty.\n\nTrân trọng,\n${candidate.fullName}`,
        submitDate: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)), // Random trong 30 ngày qua
        status: {
          name: statuses[Math.floor(Math.random() * statuses.length)],
          updatedAt: new Date()
        },
        viewedHistory: [],
        jobSummary: {
          title: jobPost.title,
          employerName: employer.companyName
        },
        candidateSummary: {
          fullName: candidate.fullName,
          email: candidate.email
        }
      });

      applications.push(application);

      // Update candidate's applications array
      await Candidate.findByIdAndUpdate(candidate._id, {
        $push: { applications: application._id }
      });

      // Update job post's applicationsCount
      await JobPost.findByIdAndUpdate(jobPost._id, {
        $inc: { applicationsCount: 1 }
      });
    }
    console.log(`✅ Created ${applications.length} applications\n`);

    // Tạo Accounts cho Candidates
    console.log('🔑 Creating accounts for candidates...');
    for (let i = 0; i < candidates.length; i++) {
      await Account.create({
        username: `candidate${i + 1}`,
        password: '123456',
        type: 'candidate',
        status: 'active',
        candidateId: candidates[i]._id,
        createdAt: new Date(),
        lastLogin: new Date()
      });
    }
    console.log(`✅ Created ${candidates.length} candidate accounts\n`);

    // Tạo Accounts cho Employers
    console.log('🔑 Creating accounts for employers...');
    for (let i = 0; i < employers.length; i++) {
      await Account.create({
        username: `employer${i + 1}`,
        password: '123456',
        type: 'employer',
        status: 'active',
        employerId: employers[i]._id,
        createdAt: new Date(),
        lastLogin: new Date()
      });
    }
    console.log(`✅ Created ${employers.length} employer accounts\n`);

    // Tạo Admin account
    console.log('🔑 Creating admin account...');
    await Account.create({
      username: 'admin',
      password: 'admin123',
      type: 'admin',
      status: 'active',
      createdAt: new Date(),
      lastLogin: new Date()
    });
    console.log('✅ Created admin account\n');

    // Summary
    console.log('━'.repeat(60));
    console.log('✅ SEEDING COMPLETED SUCCESSFULLY!');
    console.log('━'.repeat(60));
    console.log(`📊 Summary:`);
    console.log(`   - Candidates: ${candidates.length}`);
    console.log(`   - Employers: ${employers.length}`);
    console.log(`   - Job Posts: ${jobPosts.length}`);
    console.log(`   - Applications: ${applications.length}`);
    console.log(`   - Accounts: ${candidates.length + employers.length + 1}`);
    console.log('━'.repeat(60));
    console.log('\n🎉 Database has been seeded with large dataset!\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedLargeData();
