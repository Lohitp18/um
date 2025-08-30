import mongoose from 'mongoose';

const academicRecordSchema = new mongoose.Schema(
  {
    qualification: { type: String, required: true, trim: true },
    course: { type: String, trim: true },
    specialization: { type: String, trim: true },
    stream: { type: String, trim: true },
    mode: { type: String, trim: true },
    year: { type: String, required: true },
    percentage: { type: String, required: true }
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, trim: true },
    designation: { type: String, trim: true },
    fromMonth: { type: String, trim: true },
    toMonth: { type: String, trim: true },
    description: { type: String, trim: true }
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    // Personal Information
    fullName: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    dob: { type: Date, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    mobile: { type: String, required: true, trim: true },
    altMobile: { type: String, trim: true },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    bloodGroup: { type: String, trim: true },
    income: { type: String, trim: true }, // keeping string since form sends string

    // Education
    highestQualification: { type: String, required: true },
    college: { type: String, required: true },
    university: { type: String, required: true },
    location: { type: String, required: true },
    academicRecords: [academicRecordSchema],

    // Experience
    experiences: [experienceSchema],

    // Other details
    higherStudies: { type: String, enum: ['Yes', 'No'], default: 'No' },
    workShift: { type: String, enum: ['Yes', 'No'], default: 'No' },
    license: { type: String, enum: ['Yes', 'No'], default: 'No' },

    // Job Preference
    companySelected: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null
    },
    resumeUrl: { type: String, default: null }
  },
  { timestamps: true }
);

// Auto populate company details when querying
studentSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'companySelected',
    select: 'companyName jobRole'
  });
  next();
});

// ✅ Export as default for consistency
const router = mongoose.model('router', studentSchema);
export default router;
