import mongoose from 'mongoose';
import dotenv from 'dotenv';
import JobPost from '../models/JobPost.js';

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

const migrateJobPosts = async () => {
  try {
    console.log('🔄 Starting migration...');

    // Find all job posts
    const jobPosts = await JobPost.find({});
    console.log(`📦 Found ${jobPosts.length} job posts`);

    let updated = 0;

    for (const job of jobPosts) {
      let changed = false;

      // Add type if missing
      if (!job.position.type) {
        job.position.type = 'Full-time';
        changed = true;
      }

      // Add workMode if missing
      if (!job.position.workMode) {
        job.position.workMode = 'On-site';
        changed = true;
      }

      if (changed) {
        await job.save();
        updated++;
      }
    }

    console.log(`✅ Migration completed! Updated ${updated} job posts`);
    process.exit(0);

  } catch (error) {
    console.error('❌ Error during migration:', error);
    process.exit(1);
  }
};

connectDB().then(() => migrateJobPosts());
