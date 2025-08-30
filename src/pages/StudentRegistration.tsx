import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { Upload, User, Mail, Phone, BookOpen, MapPin, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import axios from 'axios';

interface Company {
  _id: string;
  companyName: string;
  jobRole: string;
}

interface AcademicRecord {
  qualification: string;
  course: string;
  specialization: string;
  stream: string;
  mode: string;
  year: string;
  percentage: string;
}

interface Experience {
  company: string;
  designation: string;
  fromMonth: string;
  toMonth: string;
  description: string;
}

interface FormData {
  // Personal Info
  fullName: string;
  gender: string;
  mobile: string;
  state: string;
  district: string;
  altMobile?: string;
  bloodGroup?: string;
  email: string;
  dob: string;
  pincode: string;
  income?: string;
  address: string;

  // Education
  highestQualification: string;
  college: string;
  university: string;
  location: string;
  academicRecords: AcademicRecord[];

  // Experience
  experiences: Experience[];

  // Other details
  higherStudies: string;
  workShift: string;
  license: string;

  // Job preference
  companySelected?: string;
  resume?: FileList;
}

const StudentRegistration: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset, control } = useForm<FormData>({
    defaultValues: {
      academicRecords: [{ qualification: '', course: '', specialization: '', stream: '', mode: '', year: '', percentage: '' }],
      experiences: [{ company: '', designation: '', fromMonth: '', toMonth: '', description: '' }]
    }
  });

  const { fields: academicFields, append: addAcademic } = useFieldArray({
    control,
    name: "academicRecords"
  });

  const { fields: experienceFields, append: addExperience } = useFieldArray({
    control,
    name: "experiences"
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get('/api/companies/approved');
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === "resume" && data.resume && data.resume[0]) {
        formData.append("resume", data.resume[0]);
      } else {
        formData.append(key, JSON.stringify(value));
      }
    });

    try {
      await axios.post('/api/students/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowSuccess(true);
      reset();
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <Header />
        <div className="flex items-center justify-center min-h-screen -mt-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md mx-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
            <p className="text-gray-600 mb-6">Your application has been submitted successfully.</p>
            <p className="text-sm text-gray-500">Redirecting to home page...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">

      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Student Registration</h1>
            <p className="text-lg text-gray-600">Fill in your details below</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
              
              {/* Personal Info */}
              <div>
                <h2 className="text-xl font-bold mb-4">Personal Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <input {...register("fullName", { required: "Required" })} placeholder="Full Name *" className="border p-3 rounded" />
                  <select {...register("gender", { required: "Required" })} className="border p-3 rounded">
                    <option value="">Select Gender *</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  <input {...register("mobile", { required: "Required" })} placeholder="Mobile No *" className="border p-3 rounded" />
                  <input {...register("altMobile")} placeholder="Alternate Mobile" className="border p-3 rounded" />
                  <input {...register("email", { required: "Required" })} type="email" placeholder="Email *" className="border p-3 rounded" />
                  <input {...register("dob", { required: "Required" })} type="date" className="border p-3 rounded" />
                  <input {...register("state", { required: "Required" })} placeholder="State *" className="border p-3 rounded" />
                  <input {...register("district", { required: "Required" })} placeholder="District *" className="border p-3 rounded" />
                  <select {...register("bloodGroup")} className="border p-3 rounded">
                    <option value="">Select Blood Group</option>
                    <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                    <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
                  </select>
                  <input {...register("pincode", { required: "Required" })} placeholder="Pincode *" className="border p-3 rounded" />
                  <input {...register("income")} placeholder="Family Annual Income" className="border p-3 rounded" />
                </div>
                <textarea {...register("address", { required: "Required" })} placeholder="Permanent Address *" className="w-full border p-3 rounded mt-4" />
              </div>

              {/* Educational Info */}
  <div className="p-2 md:p-4">
  <h2 className="text-lg md:text-xl font-bold mb-4 text-center md:text-left">
    Educational Information
  </h2>

  {/* Highest Qualification */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
    <select
      {...register("highestQualification", { required: "Required" })}
      className="border p-3 rounded w-full"
    >
      <option value="">Select Highest Qualification *</option>
      <option value="SSLC">SSLC</option>
      <option value="PUC">PUC</option>
      <option value="ITI">ITI</option>
      <option value="Diploma">Diploma</option>
      <option value="Any Degree">Any Degree</option>
      <option value="BE/B.Tech">BE/B.Tech</option>
      <option value="BSC/MSC">BSC/MSC</option>
      <option value="BPHARM/MPHARMA">BPHARM/MPHARMA</option>
      <option value="BCOM/BBM">BCOM/BBM</option>
      <option value="MCom/MBA">MCom/MBA</option>
      <option value="Any PG">Any PG</option>
      <option value="Medical">Medical</option>
    </select>

    <input
      {...register("college", { required: "Required" })}
      placeholder="College/Institute Name *"
      className="border p-3 rounded w-full"
    />
    <input
      {...register("university", { required: "Required" })}
      placeholder="University/Board *"
      className="border p-3 rounded w-full"
    />
    <input
      {...register("location", { required: "Required" })}
      placeholder="College Location *"
      className="border p-3 rounded w-full"
    />
  </div>

  {/* Academic Records Section */}
  <h3 className="font-semibold mt-6 mb-2 text-base md:text-lg">
    Academic Records
  </h3>

  {[
    "SSLC",
    "PUC",
    "ITI",
    "Diploma",
    "BE/BTech",
    "BSc",
    "BCA",
    "BCom",
    "PG",
  ].map((qualification, index) => (
    <div
      key={qualification}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 border p-4 rounded"
    >
      <h4 className="font-semibold col-span-1 md:col-span-2 text-center md:text-left">
        {qualification}
      </h4>

      {/* Not Applicable Button */}
      <div className="col-span-1 md:col-span-2 flex items-center gap-2">
        <input
          type="checkbox"
          {...register(`academicRecords.${index}.notApplicable`)}
          id={`na-${qualification}`}
        />
        <label htmlFor={`na-${qualification}`} className="text-sm">
          Not Applicable
        </label>
      </div>

      {/* Fields */}
      <input
        {...register(`academicRecords.${index}.course`)}
        placeholder="Course"
        className="border p-2 rounded w-full"
      />
      <input
        {...register(`academicRecords.${index}.specialization`)}
        placeholder="Specialization"
        className="border p-2 rounded w-full"
      />
      <input
        {...register(`academicRecords.${index}.stream`)}
        placeholder="Stream"
        className="border p-2 rounded w-full"
      />
      <input
        {...register(`academicRecords.${index}.mode`)}
        placeholder="Mode of Education"
        className="border p-2 rounded w-full"
      />
      <input
        {...register(`academicRecords.${index}.year`)}
        placeholder="Year of Passing"
        className="border p-2 rounded w-full"
      />
      <input
        {...register(`academicRecords.${index}.percentage`)}
        placeholder="Percentage"
        className="border p-2 rounded w-full"
      />
    </div>
  ))}
</div>




              {/* Experience */}
              <div>
  <h2 className="text-xl font-bold mb-4">Experience</h2>

  {experienceFields.map((field, index) => (
    <div
      key={field.id}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 border p-4 rounded-lg shadow-sm bg-white"
    >
      {/* Company */}
      <input
        {...register(`experiences.${index}.company`)}
        placeholder="Company"
        className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      {/* Designation */}
      <input
        {...register(`experiences.${index}.designation`)}
        placeholder="Designation"
        className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      {/* From Month */}
      <input
        {...register(`experiences.${index}.fromMonth`)}
        type="month"
        className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      {/* To Month */}
      <input
        {...register(`experiences.${index}.toMonth`)}
        type="month"
        className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      {/* Description */}
      <textarea
        {...register(`experiences.${index}.description`)}
        placeholder="Job Description"
        className="w-full border p-2 rounded col-span-1 md:col-span-2 min-h-[100px] resize-y focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>
    ))}

  <button
    type="button"
    onClick={() =>
      addExperience({
        company: '',
        designation: '',
        fromMonth: '',
        toMonth: '',
        description: '',
      })
    }
    className="mt-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
  >
    + Add Experience
  </button>
</div>


              {/* Higher Studies & Other */}
              <div>
                <h2 className="text-xl font-bold mb-4">Higher Studies & Other Details</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <select {...register("higherStudies")} className="border p-3 rounded">
                    <option value="">Interested in Higher Studies?</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <select {...register("workShift")} className="border p-3 rounded">
                    <option value="">Ready to work in shift?</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <select {...register("license")} className="border p-3 rounded">
                    <option value="">Have Driving License?</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>

              {/* Job Preference */}
              <div>
                <h2 className="text-xl font-bold mb-4">Job Preference</h2>
                <select {...register("companySelected")} className="border p-3 rounded w-full mb-4">
                  <option value="">Preferred Company (Optional)</option>
                  {companies.map((c) => (
                    <option key={c._id} value={c._id}>{c.companyName} - {c.jobRole}</option>
                  ))}
                </select>
                
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  "Submit Registration"
                )}
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
