import express from 'express';
import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin.js';
import { Company } from '../models/Company.js';
import { Student } from '../models/Student.js';
import { generateToken, authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find admin
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, admin.passwordHash);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken({ id: admin._id, role: 'admin' });

    res.json({
      message: 'Login successful!',
      token,
      admin: { id: admin._id, email: admin.email }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Get all companies (for admin)
router.get('/companies', authenticateAdmin, async (req, res) => {
  try {
    const companies = await Company.find()
      .sort({ createdAt: -1 });
    
    res.json(companies);
  } catch (error) {
    console.error('Fetch companies error:', error);
    res.status(500).json({ message: 'Failed to fetch companies' });
  }
});

// Approve company
router.put('/companies/:id/approve', authenticateAdmin, async (req, res) => {
  try {
    const companyId = req.params.id;
    
    await Company.findByIdAndUpdate(companyId, { status: 'approved' });
    
    res.json({ message: 'Company approved successfully!' });
  } catch (error) {
    console.error('Approve company error:', error);
    res.status(500).json({ message: 'Failed to approve company' });
  }
});

// Reject company
router.put('/companies/:id/reject', authenticateAdmin, async (req, res) => {
  try {
    const companyId = req.params.id;
    
    await Company.findByIdAndUpdate(companyId, { status: 'rejected' });
    
    res.json({ message: 'Company rejected successfully!' });
  } catch (error) {
    console.error('Reject company error:', error);
    res.status(500).json({ message: 'Failed to reject company' });
  }
});

// Get all students (for admin)
router.get('/students', authenticateAdmin, async (req, res) => {
  try {
    const students = await Student.find()
      .populate('companySelected', 'companyName')
      .sort({ createdAt: -1 });
    
    res.json(students);
  } catch (error) {
    console.error('Fetch students error:', error);
    res.status(500).json({ message: 'Failed to fetch students' });
  }
});

// Get dashboard stats
router.get('/dashboard', authenticateAdmin, async (req, res) => {
  try {
    const stats = {
      totalStudents: await Student.countDocuments(),
      totalCompanies: await Company.countDocuments(),
      pendingCompanies: await Company.countDocuments({ status: 'pending' }),
      approvedCompanies: await Company.countDocuments({ status: 'approved' })
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
});

export default router;