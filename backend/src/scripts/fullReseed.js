import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Account from '../models/Account.js';
import Employer from '../models/Employer.js';
import Candidate from '../models/Candidate.js';
import JobPost from '../models/JobPost.js';
import Application from '../models/Application.js';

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

const fullReseed = async () => {
  try {
    console.log('🗑️  Clearing all collections...');
    await Account.deleteMany({});
    await Employer.deleteMany({});
    await Candidate.deleteMany({});
    await JobPost.deleteMany({});
    await Application.deleteMany({});
    console.log('✅ Collections cleared\n');

    // Create 30 Employers
    console.log('🏢 Creating 30 employers...');
    const employerData = [];
    const companyNames = [
      'FPT Software', 'Viettel', 'Mobifone', 'Agribank', 'VinTech',
      'Techcombank', 'Sacombank', 'Bamboo Airways', 'Vietwater', 'GTEL',
      'Ericsson Vietnam', 'Intel', 'Samsung Vietnam', 'LG Vietnam', 'Sony Vietnam',
      'Toyota Vietnam', 'Honda Vietnam', 'Ford Vietnam', 'GM Vietnam', 'Hyundai Vietnam',
      'Apple Vietnam', 'Google Vietnam', 'Microsoft Vietnam', 'Amazon Vietnam', 'Facebook Vietnam',
      'Grab Vietnam', 'Shopee Vietnam', 'Lazada Vietnam', 'Tiki Vietnam', 'Sendo Vietnam'
    ];

    const hashedPassword = await bcrypt.hash('123456', 10);

    for (let i = 0; i < 30; i++) {
      const employer = new Employer({
        companyName: companyNames[i],
        field: ['Technology', 'Finance', 'Automotive', 'E-commerce', 'Telecommunications'][i % 5],
        email: `hr${i + 1}@${companyNames[i].toLowerCase().replace(/\s+/g, '')}.com`,
        phone: `0${Math.floor(Math.random() * 900000000 + 100000000)}`,
        description: `${companyNames[i]} là công ty hàng đầu tại Việt Nam với hơn ${50 + i * 10} năm kinh nghiệm.`,
        website: `https://${companyNames[i].toLowerCase().replace(/\s+/g, '')}.vn`,
        address: `${100 + i} Đường Lê Lợi, Quận 1`,
        jobPosts: []
      });
      employerData.push(employer);
    }
    const createdEmployers = await Employer.insertMany(employerData);
    console.log(`✅ Created ${createdEmployers.length} employers\n`);

    // Create 30 Candidates
    console.log('👤 Creating 30 candidates...');
    const candidateData = [];
    const firstNames = ['Nguyễn', 'Trần', 'Phạm', 'Hoàng', 'Phan', 'Lê', 'Vũ', 'Đặng', 'Bùi', 'Dương'];
    const lastNames = ['Văn An', 'Minh Tuấn', 'Hải Long', 'Thế Anh', 'Quốc Huy', 'Đức Mạnh', 'Việt Hoàng', 'Trọng Đạt', 'Tiến Dũng', 'Hoàng Phúc'];

    for (let i = 0; i < 30; i++) {
      const candidate = new Candidate({
        fullName: `${firstNames[i % 10]} ${lastNames[i % 10]}`,
        email: `candidate${i + 1}@gmail.com`,
        phone: `0${Math.floor(Math.random() * 900000000 + 100000000)}`,
        education: 'Đại học Bách Khoa',
        experience: `${2 + (i % 10)} năm kinh nghiệm lập trình`,
        skills: [
          { name: 'JavaScript', level: 'advanced' },
          { name: 'React', level: 'intermediate' },
          { name: 'Node.js', level: 'intermediate' }
        ],
        summary: `Tôi là một lập trình viên có ${2 + (i % 10)} năm kinh nghiệm.`,
        applications: []
      });
      candidateData.push(candidate);
    }
    const createdCandidates = await Candidate.insertMany(candidateData);
    console.log(`✅ Created ${createdCandidates.length} candidates\n`);

    // Create Accounts for employers and candidates
    console.log('🔐 Creating accounts...');
    const accountData = [];
    
    // Employer accounts
    for (let i = 0; i < createdEmployers.length; i++) {
      accountData.push({
        username: `employer${i + 1}`,
        password: hashedPassword,
        type: 'employer',
        status: 'active',
        employerId: createdEmployers[i]._id
      });
    }
    
    // Candidate accounts
    for (let i = 0; i < createdCandidates.length; i++) {
      accountData.push({
        username: `candidate${i + 1}`,
        password: hashedPassword,
        type: 'candidate',
        status: 'active',
        candidateId: createdCandidates[i]._id
      });
    }
    
    const createdAccounts = await Account.insertMany(accountData);
    console.log(`✅ Created ${createdAccounts.length} accounts\n`);

    // Create 50 Job Posts
    console.log('📝 Creating 50 job posts...');
    const jobTitles = [
      'Fullstack Developer',
      'Backend Developer',
      'Frontend Developer',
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
      'Blockchain Developer',
      'UI/UX Designer',
      'Graphic Designer',
      'Content Writer'
    ];

    const cities = ['Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Cần Thơ', 'Hải Phòng'];
    const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
    const workModes = ['On-site', 'Remote', 'Hybrid'];
    const levels = ['Intern', 'Junior', 'Senior', 'Manager'];
    const salaryValues = [5, 8, 12, 18, 25, 35, 50];

    const jobPostData = [];
    for (let i = 0; i < 50; i++) {
      const employer = createdEmployers[i % createdEmployers.length];
      const title = jobTitles[i % jobTitles.length];
      const level = levels[Math.floor(Math.random() * levels.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      const jobType = jobTypes[Math.floor(Math.random() * jobTypes.length)];
      const workMode = workModes[Math.floor(Math.random() * workModes.length)];
      const salary = salaryValues[Math.floor(Math.random() * salaryValues.length)];

      jobPostData.push({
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
        status: 'open',
        datePosted: new Date(Date.now() - (50 - i) * 24 * 60 * 60 * 1000)
      });
    }
    const createdJobs = await JobPost.insertMany(jobPostData);
    console.log(`✅ Created ${createdJobs.length} job posts\n`);

    // Update employers with job posts
    for (const employer of createdEmployers) {
      const jobs = await JobPost.find({ employerId: employer._id }).select('_id title deadline');
      await Employer.findByIdAndUpdate(employer._id, { jobPosts: jobs.map(j => j._id) });
    }

    // Create 50 Applications
    console.log('📋 Creating 50 applications...');
    const applicationData = [];
    const statuses = ['Submitted', 'Reviewed', 'Interviewed', 'Rejected', 'Hired'];

    for (let i = 0; i < 50; i++) {
      const jobPost = createdJobs[i % createdJobs.length];
      const candidate = createdCandidates[i % createdCandidates.length];
      const employer = createdEmployers[i % createdEmployers.length];

      applicationData.push({
        candidateId: candidate._id,
        jobpostId: jobPost._id,
        resumeFile: `/uploads/resumes/resume${i + 1}.pdf`,
        coverLetter: `I am interested in this position because...`,
        submitDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        status: {
          name: statuses[Math.floor(Math.random() * statuses.length)],
          updatedAt: new Date()
        },
        jobSummary: {
          title: jobPost.title,
          employerName: employer.companyName
        },
        candidateSummary: {
          fullName: candidate.fullName,
          email: candidate.email
        }
      });
    }
    const createdApplications = await Application.insertMany(applicationData);
    console.log(`✅ Created ${createdApplications.length} applications\n`);

    // Update candidates with applied jobs
    for (const candidate of createdCandidates) {
      const applications = await Application.find({ candidateId: candidate._id }).select('jobpostId');
      await Candidate.findByIdAndUpdate(candidate._id, { applications: applications.map(a => a._id) });
    }

    console.log('🎉 Full reseed completed successfully!');
    console.log(`
📊 Final Database Status:
  ✅ Accounts:      ${(await Account.countDocuments()).toString().padStart(3, ' ')}
  ✅ Employers:     ${(await Employer.countDocuments()).toString().padStart(3, ' ')}
  ✅ Candidates:    ${(await Candidate.countDocuments()).toString().padStart(3, ' ')}
  ✅ Job Posts:     ${(await JobPost.countDocuments()).toString().padStart(3, ' ')}
  ✅ Applications:  ${(await Application.countDocuments()).toString().padStart(3, ' ')}
    `);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

connectDB().then(() => fullReseed());
