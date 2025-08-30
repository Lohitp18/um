import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema({
  qualification: String,
  course: String,
  stream: String,
  ctcFrom: String,
  ctcTo: String,
  expFrom: String,
  expTo: String,
  designation: String,
  percentage: String,
  jobLocation: String,
  vacancies: String,
});

const executiveSchema = new mongoose.Schema({
  name: String,
  designation: String,
  mobile: String,
  email: String,
  gender: String,
});

const companySchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  companySector: String,
  companyAddress: String,

  contactPerson: String,
  contactEmail: String,
  contactPhone: String,

  vacancies: [vacancySchema],
  executives: [executiveSchema],

  accommodation: {
    male: String,
    female: String,
    checkIn: String,
    checkOut: String,
  },

  transportation: {
    from: String,
    to: String,
    pickupDate: String,
    pickupTime: String,
  },

  interviewProcess: {
    round1: String,
    round2: String,
    round3: String,
  },

  facilities: String,

  aptitudeOnline: {
    onlineExam: Boolean,
    aptitudeExam: Boolean,
    noOfComputers: String,
    systemReq: String,
  },

  writtenTest: {
    hasWrittenTest: Boolean,
    seatingCapacity: String,
  },

  // Auth
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },

  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
}, { timestamps: true });

export const Company = mongoose.model("Company", companySchema);
