import dotenv from 'dotenv';
dotenv.config();

import connectDB from '../config/db.js';
import JobPost from '../models/JobPost.js';
import Employer from '../models/Employer.js';
import Candidate from '../models/Candidate.js';
import Application from '../models/Application.js';

const run = async () => {
  try {
    await connectDB();

    const jobCount = await JobPost.countDocuments();
    const empCount = await Employer.countDocuments();
    const candCount = await Candidate.countDocuments();
    const appCount = await Application.countDocuments();

    console.log('DB summary:');
    console.log(`  JobPosts: ${jobCount}`);
    console.log(`  Employers: ${empCount}`);
    console.log(`  Candidates: ${candCount}`);
    console.log(`  Applications: ${appCount}`);

    const now = new Date();
    const openJobs = await JobPost.find({ status: 'open', deadline: { $gt: now } })
      .limit(5)
      .select('title status datePosted deadline employerId skillsRequired');

    console.log(`\nJobs matching controller filter (status=open, deadline>now): ${openJobs.length}`);
    openJobs.forEach(j => {
      console.log(`  - ${j._id} | ${j.title} | status=${j.status} | deadline=${j.deadline}`);
    });

    const anyJobs = await JobPost.find().limit(5).select('title status datePosted deadline');
    console.log(`\nAny jobs in collection: ${anyJobs.length}`);
    anyJobs.forEach(j => {
      console.log(`  - ${j._id} | ${j.title} | status=${j.status} | deadline=${j.deadline}`);
    });

    // Show sample employer documents referenced by jobs (if any)
    if (anyJobs.length > 0) {
      const eids = anyJobs.map(j => j.employerId).filter(Boolean);
      if (eids.length) {
        const emps = await Employer.find({ _id: { $in: eids } }).limit(5).select('companyName email');
        console.log(`\nSample employers referenced by jobs:`);
        emps.forEach(e => console.log(`  - ${e._id} | ${e.companyName} | ${e.email}`));
      }
    }

    // Done
    process.exit(0);
  } catch (err) {
    console.error('Error while checking DB:', err.message);
    process.exit(1);
  }
};

run();
