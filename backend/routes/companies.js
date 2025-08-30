import express from "express";
import bcrypt from "bcryptjs";
import { Company } from "../models/Company.js";
import { Student } from "../models/Student.js";
import { generateToken, authenticateCompany } from "../middleware/auth.js";

const router = express.Router();

// Company direct registration (no password)
router.post('/signup', async (req, res) => {
  try {
    const data = req.body;

    // Check if company already exists by email
    const existingCompany = await Company.findOne({ contactEmail: data.contactEmail });
    if (existingCompany) {
      return res.status(400).json({ message: 'Company already registered' });
    }

    // Create company with full form data
    const company = await Company.create(data);

    res.status(201).json({
      message: 'Company registered successfully!',
      company
    });
  } catch (error) {
    console.error('Company signup error:', error);
    res.status(500).json({ message: 'Signup failed' });
  }
});


/**
 * Company Login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isValidPassword = await bcrypt.compare(password, company.passwordHash);
    if (!isValidPassword) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken({ id: company._id, role: "company" });

    res.json({
      message: "Login successful!",
      token,
      company,
    });
  } catch (error) {
    console.error("Company login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
});

/**
 * Update company full details (vacancies, executives, etc.)
 */
router.put("/update", authenticateCompany, async (req, res) => {
  try {
    const companyId = req.user.id;

    const updated = await Company.findByIdAndUpdate(companyId, req.body, {
      new: true,
    });

    res.json({
      message: "Company details updated successfully!",
      company: updated,
    });
  } catch (error) {
    console.error("Company update error:", error);
    res.status(500).json({ message: "Failed to update company" });
  }
});

/**
 * Get approved companies
 */
router.get("/approved", async (req, res) => {
  try {
    const companies = await Company.find({ status: "approved" })
      .select(
        "_id companyName companySector jobRole vacancies eligibility salary description executives"
      )
      .sort({ companyName: 1 });

    res.json(companies);
  } catch (error) {
    console.error("Fetch approved companies error:", error);
    res.status(500).json({ message: "Failed to fetch companies" });
  }
});

/**
 * Get company dashboard data
 */
router.get("/dashboard", authenticateCompany, async (req, res) => {
  try {
    const company = await Company.findById(req.user.id);
    const applicantsCount = await Student.countDocuments({
      companySelected: req.user.id,
    });

    res.json({
      company,
      applicantsCount,
    });
  } catch (error) {
    console.error("Company dashboard error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
});

export default router;
