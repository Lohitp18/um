import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import axios from "axios";
import { CheckCircle } from "lucide-react";
import Select, { MultiValue } from "react-select";

/* -------------------- Interfaces -------------------- */
interface Company {
  _id: string;
  companyName: string;
  jobRole: string;
}

type QualificationKey =
  | "SSLC"
  | "PUC"
  | "ITI"
  | "Diploma"
  | "Degree"
  | "Post Graduation";

interface AcademicRecord {
  qualification: QualificationKey;
  notApplicable?: boolean;
  course?: string;
  otherCourse?: string;
  specialization?: string;
  otherSpecialization?: string;
  stream?: string;
  mode?: string;
  year?: string;
  percentage?: string;
}

interface Experience {
  company: string;
  designation: string;
  fromMonth: string;
  toMonth: string;
  description: string;
}

interface FormData {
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

  highestQualification: string;
  college: string;
  university: string;
  location: string;
  academicRecords: AcademicRecord[];

  experiences: Experience[];

  higherStudies: string;
  workShift: string;
  license: string;

  companySelected?: string;
  resume?: FileList;

  preferredLocation?: { value: string; label: string }[];
  preferredLocationOther?: string;
}

/* -------------------- Constants -------------------- */
const QUALIFICATIONS: QualificationKey[] = [
  "SSLC",
  "PUC",
  "ITI",
  "Diploma",
  "Degree",
  "Post Graduation",
];

const PUC_STREAMS = ["Arts", "Commerce", "Science"];

const DEGREE_COURSES = [
  "ANM","BA","BBM","BCom","BE/BTech","BEd","BHMS","BHEd",
  "BPharm","BSc","BAMS","BBA","BCA","BDS","BHM","BHS",
  "BNYS","BPT","BSW","BVA","EEG","GNM","LLB","MBBS",
  "Microbiology","Others",
];

const PG_COURSES = [
  "DNB","MCh","MA","MCom","MDS","ME/MTech","MEd","MHRD","MPharm",
  "MS","MSW","MSc","MBA","MCA","MD","MHA","MHM","MPT","PGDDC","Others",
];

const specializationOptions: Record<string, string[]> = {
  BA: ["EHB","EHC","EJP","HBC","HEP","HES","HPS","HRD","KPS","PEPS","Others"],
  BBM: ["Finance","Human Resources","Marketing","Others"],
  "BE/BTech": [
    "Aeronautical Engineering","Automobile Engineering","Biomedical Engineering","Biotechnology",
    "Ceramics and Cement Technology","Chemical Engineering","Civil Engineering","Computer Engineering",
    "Computer Science and Engineering","Electrical and Electronics Engineering","Electronics and Communication Engineering",
    "Environmental Engineering","Food Technology","Industrial and Production Engineering","Industrial Engineering and Management",
    "Information Science and Engineering","Information Technology","Instrumentation Technology",
    "Manufacturing Science and Engineering","Marine Engineering","Mechanical Engineering","Mechatronics Engineering",
    "Medical Electronics","Mining Engineering","Polymer Science and Technology","Silk Technology",
    "Telecom Engineering","Textile Technology","Others"
  ],
  BSc: ["BCB","BCZ","Biomedical","BTCZ","CBZ","Chemical Engineering","FND","HS","MBB","MCZ","Nursing","PCM","PCMS","PME","PMS","Radiography","Others"],
  MA: ["Economics","English","Hindi","History","HRD","Kannada","Malayalam","Mass Communication and Journalism","Political Science","Sanskrit","Travel and Tourism","Urdu","Others"],
  "ME/MTech": ["Computer Integrated Manufacturing","Computer Science","Design Engineering","Energy Engineering","Manufacturing Engineering","Mechatronic","Nuclear Engineering","Productive Line Manufacturing","Robotics","Structural Engineering","Thermal Power Engineering","VLSI and Embedded Design","Others"],
  MPharm: ["Pharmaceutical Analysis","Pharmaceutical Chemistry","Pharmaceutics","Others"],
  MSW: ["CD","HRM","MP","Others"],
  MSc: ["Analytical Chemistry","Applied Botany","Applied Chemistry","Audiology","Biotech","Botany","Chemical Engineering","Computer Science","Electronics Media","Electronics","FST","General Chemistry","Mathematics","Microbiology","Organic Chemistry","Physics","Psychology","Statistics","Zoology","Others"],
  MBA: ["Finance and Marketing","Finance","Hospital Administration","HR","HE and Marketing","Marketing","Material Management","Operations","Others"]
};

const locationOptions = [
  { value: "Bangalore", label: "Bangalore" },
  { value: "Mangalore", label: "Mangalore" },
  { value: "Mumbai", label: "Mumbai" },
  { value: "Chennai", label: "Chennai" },
  { value: "Hyderabad", label: "Hyderabad" },
  { value: "Delhi", label: "Delhi" },
  { value: "Others", label: "Others" },
];

/* -------------------- Component -------------------- */
const StudentRegistration: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
  } = useForm<FormData>({
    defaultValues: {
      academicRecords: QUALIFICATIONS.map((q) => ({
        qualification: q,
        notApplicable: false,
        course: "",
        otherCourse: "",
        specialization: "",
        otherSpecialization: "",
        stream: "",
        mode: "",
        year: "",
        percentage: "",
      })),
      experiences: [{ company: "", designation: "", fromMonth: "", toMonth: "", description: "" }],
      highestQualification: "",
      college: "",
      university: "",
      location: "",
      fullName: "",
      gender: "",
      mobile: "",
      state: "",
      district: "",
      email: "",
      dob: "",
      pincode: "",
      address: "",
      higherStudies: "",
      workShift: "",
      license: "",
      preferredLocation: [],
    },
  });

  const preferredLocations = watch("preferredLocation") || [];

  const { fields: experienceFields, append: addExperience } = useFieldArray({
    control,
    name: "experiences",
  });

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await axios.get("/api/companies/approved");
        setCompanies(response.data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };
    fetchCompanies();
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    let mergedLocations = data.preferredLocation?.map((loc) => loc.value) || [];
    if (data.preferredLocationOther?.trim()) {
      mergedLocations.push(data.preferredLocationOther.trim());
    }

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === "resume" && data.resume && data.resume[0]) {
        formData.append("resume", data.resume[0]);
      } else if (key === "preferredLocation" || key === "preferredLocationOther") {
      } else {
        formData.append(key, JSON.stringify(value));
      }
    });

    formData.append("preferredLocation", JSON.stringify(mergedLocations));

    try {
      await axios.post("/api/students/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setShowSuccess(true);
      reset();
      setTimeout(() => navigate("/"), 3000);
    } catch (error: any) {
      alert(error?.response?.data?.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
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
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 text-center">Student Registration</h1>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">

            {/* ----- Personal Information ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input {...register("fullName", { required: true })} placeholder="Full Name *" className="border p-3 rounded w-full" />
                <select {...register("gender", { required: true })} className="border p-3 rounded w-full">
                  <option value="">Select Gender *</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                <input {...register("mobile", { required: true })} placeholder="Mobile No *" className="border p-3 rounded w-full" />
                <input {...register("altMobile")} placeholder="Alternate Mobile" className="border p-3 rounded w-full" />

                <input {...register("email", { required: true })} placeholder="Email *" className="border p-3 rounded w-full" />
                <input {...register("dob", { required: true })} type="date" placeholder="Date of Birth *" className="border p-3 rounded w-full" />

                <input {...register("state", { required: true })} placeholder="State *" className="border p-3 rounded w-full" />
                <input {...register("district", { required: true })} placeholder="District *" className="border p-3 rounded w-full" />

                <select {...register("bloodGroup")} className="border p-3 rounded w-full">
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                <input {...register("pincode", { required: true })} placeholder="Pincode *" className="border p-3 rounded w-full" />

                <input {...register("income")} placeholder="Family Annual Income" className="border p-3 rounded w-full" />

                <textarea {...register("address", { required: true })} placeholder="Permanent Address *" className="border p-3 rounded w-full sm:col-span-2 min-h-[80px]" />
              </div>
            </div>

            {/* ----- Educational Information ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Educational Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <select {...register("highestQualification", { required: true })} className="border p-3 rounded w-full">
                  <option value="">Select Highest Qualification *</option>
                  {QUALIFICATIONS.map((q) => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
                <input {...register("college", { required: true })} placeholder="College/Institute Name *" className="border p-3 rounded w-full" />

                <input {...register("university", { required: true })} placeholder="University/Board *" className="border p-3 rounded w-full" />
                <input {...register("location", { required: true })} placeholder="College Location *" className="border p-3 rounded w-full" />
              </div>
            </div>

            {/* ----- Academic Records ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Academic Records</h2>
              {QUALIFICATIONS.map((qualification, index) => {
                const na = watch(`academicRecords.${index}.notApplicable`);
                const selectedCourse = watch(`academicRecords.${index}.course`);
                const isDegree = qualification === "Degree";
                const isPG = qualification === "Post Graduation";
                const isPUC = qualification === "PUC";
                const isFreeText = ["SSLC", "ITI", "Diploma"].includes(qualification);

                return (
                  <div key={qualification} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 border p-4 rounded">
                    <h4 className="font-semibold col-span-1 sm:col-span-2">{qualification}</h4>
                    <input type="hidden" value={qualification} {...register(`academicRecords.${index}.qualification` as const)} />
                    <div className="col-span-1 sm:col-span-2 flex items-center gap-2">
                      <input type="checkbox" {...register(`academicRecords.${index}.notApplicable` as const)} id={`na-${qualification}`} />
                      <label htmlFor={`na-${qualification}`} className="text-sm">Not Applicable</label>
                    </div>
                    {!na && (
                      <>
                        {isPUC && (
                          <select {...register(`academicRecords.${index}.course` as const)} className="border p-2 rounded w-full">
                            <option value="">Select Stream</option>
                            {PUC_STREAMS.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        )}
                        {isDegree && (
                          <>
                            <select {...register(`academicRecords.${index}.course` as const)} className="border p-2 rounded w-full">
                              <option value="">Select Course</option>
                              {DEGREE_COURSES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                            {selectedCourse === "Others" && <input {...register(`academicRecords.${index}.otherCourse` as const)} placeholder="Enter Course Name" className="border p-2 rounded w-full" />}
                          </>
                        )}
                        {isPG && (
                          <>
                            <select {...register(`academicRecords.${index}.course` as const)} className="border p-2 rounded w-full">
                              <option value="">Select PG Course</option>
                              {PG_COURSES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                            {selectedCourse === "Others" && <input {...register(`academicRecords.${index}.otherCourse` as const)} placeholder="Enter PG Course" className="border p-2 rounded w-full" />}
                          </>
                        )}
                        {isFreeText && <input {...register(`academicRecords.${index}.course` as const)} placeholder="Course" className="border p-2 rounded w-full" />}

                        {selectedCourse && specializationOptions[selectedCourse] ? (
                          <>
                            <select {...register(`academicRecords.${index}.specialization` as const)} className="border p-2 rounded w-full">
                              <option value="">Select Specialization</option>
                              {specializationOptions[selectedCourse].map((sp) => <option key={sp}>{sp}</option>)}
                            </select>
                            {watch(`academicRecords.${index}.specialization`) === "Others" && <input {...register(`academicRecords.${index}.otherSpecialization` as const)} placeholder="Enter Specialization" className="border p-2 rounded w-full" />}
                          </>
                        ) : (
                          !isPUC && <input {...register(`academicRecords.${index}.specialization` as const)} placeholder="Specialization" className="border p-2 rounded w-full" />
                        )}

                        <input {...register(`academicRecords.${index}.mode` as const)} placeholder="Mode of Education" className="border p-2 rounded w-full" />
                        <input {...register(`academicRecords.${index}.year` as const)} placeholder="Year of Passing" className="border p-2 rounded w-full" />
                        <input {...register(`academicRecords.${index}.percentage` as const)} placeholder="Percentage" className="border p-2 rounded w-full" />
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ----- Experience ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Experience</h2>
              {experienceFields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 border p-4 rounded-lg shadow-sm bg-white">
                  <input {...register(`experiences.${index}.company` as const)} placeholder="Company" className="border p-2 rounded w-full" />
                  <input {...register(`experiences.${index}.designation` as const)} placeholder="Designation" className="border p-2 rounded w-full" />
                  <input {...register(`experiences.${index}.fromMonth` as const)} type="month" className="border p-2 rounded w-full" />
                  <input {...register(`experiences.${index}.toMonth` as const)} type="month" className="border p-2 rounded w-full" />
                  <textarea {...register(`experiences.${index}.description` as const)} placeholder="Job Description" className="w-full border p-2 rounded col-span-1 sm:col-span-2 min-h-[100px]" />
                </div>
              ))}
              <button type="button" onClick={() => addExperience({ company: "", designation: "", fromMonth: "", toMonth: "", description: "" })} className="mt-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                + Add Experience
              </button>
            </div>

            {/* ----- Higher Studies & Preferred Location ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Higher Studies & Other Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <select {...register("higherStudies")} className="border p-3 rounded">
                  <option value="">Interested in Higher Studies?</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                <select {...register("workShift")} className="border p-3 rounded">
                  <option value="">Ready to work in shift?</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                <select {...register("license")} className="border p-3 rounded">
                  <option value="">Have Driving License?</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                <div className="sm:col-span-2">
                  <label className="block mb-2 font-medium">Preferred Location(s)</label>
                  <Controller
                    name="preferredLocation"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={locationOptions}
                        isMulti
                        placeholder="Select locations..."
                        onChange={(vals: MultiValue<{ value: string; label: string }>) => field.onChange(vals)}
                        value={field.value}
                      />
                    )}
                  />
                  {preferredLocations.some((loc) => loc.value === "Others") && (
                    <input type="text" placeholder="Enter other location" {...register("preferredLocationOther")} className="mt-3 border p-3 rounded w-full" />
                  )}
                </div>
              </div>
            </div>

            {/* ----- Job Preference ----- */}
            <div>
              <h2 className="text-xl font-bold mb-4">Job Preference</h2>
              <select {...register("companySelected")} className="border p-3 rounded w-full mb-4">
                <option value="">Preferred Company (Optional)</option>
                {companies.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.companyName} - {c.jobRole}
                  </option>
                ))}
              </select>

              <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center">
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  "Submit Registration"
                )}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
