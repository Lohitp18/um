import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/udyoga-mela';

export const connectDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Create default admin if not exists
    await createDefaultAdmin();
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const createDefaultAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ email: 'admin@udyogamela.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({
        email: 'admin@udyogamela.com',
        passwordHash: hashedPassword
      });
      console.log('✅ Default admin created: admin@udyogamela.com / admin123');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
};

export default mongoose;