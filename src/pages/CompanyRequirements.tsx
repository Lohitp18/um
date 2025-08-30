import React from "react";
import { useForm, useFieldArray } from "react-hook-form";

type Vacancy = {
  qualification: string;
  course: string;
  stream: string;
  ctcFrom: string;
  ctcTo: string;
  expFrom: string;
  expTo: string;
  designation: string;
  percentage: string;
  jobLocation: string;
  vacancies: string;
};

type Executive = {
  name: string;
  designation: string;
  mobile: string;
  email: string;
  gender: string;
};

type FormData = {
  companyName: string;
  companySector: string;

  companyAddress: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;

  vacancies: Vacancy[];
  executives: Executive[];

  accommodation: {
    male: string;
    female: string;
    checkIn: string;
    checkOut: string;
  };

  transportation: {
    from: string;
    to: string;
    pickupDate: string;
    pickupTime: string;
  };

  interviewProcess: {
    round1: string;
    round2: string;
    round3: string;
  };

  facilities: string;

  aptitudeOnline: {
    onlineExam: boolean;
    aptitudeExam: boolean;
    noOfComputers: string;
    systemReq: string;
  };

  writtenTest: {
    hasWrittenTest: boolean;
    seatingCapacity: string;
  };
};

const CompanyRegistration: React.FC = () => {
  const { register, control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      vacancies: [],
      executives: [],
      interviewProcess: { round1: "", round2: "", round3: "" },
    },
  });

  const {
    fields: vacancyFields,
    append: addVacancy,
    remove: removeVacancy,
  } = useFieldArray({ control, name: "vacancies" });

  const {
    fields: executiveFields,
    append: addExecutive,
    remove: removeExecutive,
  } = useFieldArray({ control, name: "executives" });

  // ✅ Correct onSubmit
  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch("http://localhost:5000/api/company/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`, // if auth required
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Failed to submit company details");
        return;
      }

      console.log("Form submitted successfully:", result);
      alert("Company details submitted successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form");
    }
  };

  const interviewOptions = [
    "FACE TO FACE",
    "APTITUDE",
    "TECHNICAL",
    "GROUP DISCUSSION",
    "HR INTERVIEW",
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 max-w-5xl mx-auto space-y-8"
    >
      {/* Company Details */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Company Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            {...register("companyName")}
            placeholder="Company Name"
            className="border p-2 rounded w-full"
          />
          <input
            {...register("companySector")}
            placeholder="Company Sector"
            className="border p-2 rounded w-full"
          />
          <input
            {...register("companyAddress")}
            placeholder="Company Address"
            className="border p-2 rounded w-full"
          />
        </div>
      </section>

      {/* Contact Person */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Contact Person Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            {...register("contactPerson")}
            placeholder="Name"
            className="border p-2 rounded w-full"
          />
          <input
            type="email"
            {...register("contactEmail")}
            placeholder="Email"
            className="border p-2 rounded w-full"
          />
          <input
            {...register("contactPhone")}
            placeholder="Phone"
            className="border p-2 rounded w-full"
          />
        </div>
      </section>

      {/* Vacancies */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Vacancy Details</h2>
        {vacancyFields.map((field, index) => (
          <div
            key={field.id}
            className="p-4 border rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
          >
            <input
              {...register(`vacancies.${index}.qualification`)}
              placeholder="Qualification"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.course`)}
              placeholder="Course"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.stream`)}
              placeholder="Stream"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.ctcFrom`)}
              placeholder="CTC From"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.ctcTo`)}
              placeholder="CTC To"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.expFrom`)}
              placeholder="Exp From"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.expTo`)}
              placeholder="Exp To"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.designation`)}
              placeholder="Designation"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.percentage`)}
              placeholder="%"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.jobLocation`)}
              placeholder="Job Location"
              className="border p-2 rounded"
            />
            <input
              {...register(`vacancies.${index}.vacancies`)}
              placeholder="No. of Vacancies"
              className="border p-2 rounded"
            />
            <button
              type="button"
              onClick={() => removeVacancy(index)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addVacancy({} as Vacancy)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Add Vacancy
        </button>
      </section>

      {/* Executives */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Executive Details</h2>
        {executiveFields.map((field, index) => (
          <div
            key={field.id}
            className="p-4 border rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
          >
            <input
              {...register(`executives.${index}.name`)}
              placeholder="Name"
              className="border p-2 rounded"
            />
            <input
              {...register(`executives.${index}.designation`)}
              placeholder="Designation"
              className="border p-2 rounded"
            />
            <input
              {...register(`executives.${index}.mobile`)}
              placeholder="Mobile"
              className="border p-2 rounded"
            />
            <input
              {...register(`executives.${index}.email`)}
              placeholder="Email"
              className="border p-2 rounded"
            />
            <input
              {...register(`executives.${index}.gender`)}
              placeholder="Gender"
              className="border p-2 rounded"
            />
            <button
              type="button"
              onClick={() => removeExecutive(index)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addExecutive({} as Executive)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Add Executive
        </button>
      </section>

      {/* Accommodation */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Accommodation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <input
            {...register("accommodation.male")}
            placeholder="No of Male"
            className="border p-2 rounded"
          />
          <input
            {...register("accommodation.female")}
            placeholder="No of Female"
            className="border p-2 rounded"
          />
          <input
            {...register("accommodation.checkIn")}
            type="date"
            className="border p-2 rounded"
          />
          <input
            {...register("accommodation.checkOut")}
            type="date"
            className="border p-2 rounded"
          />
        </div>
      </section>

      {/* Transportation */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Transportation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <input
            {...register("transportation.from")}
            placeholder="From"
            className="border p-2 rounded"
          />
          <input
            {...register("transportation.to")}
            placeholder="To"
            className="border p-2 rounded"
          />
          <input
            {...register("transportation.pickupDate")}
            type="date"
            className="border p-2 rounded"
          />
          <input
            {...register("transportation.pickupTime")}
            type="time"
            className="border p-2 rounded"
          />
        </div>
      </section>

      {/* Interview & Facilities */}
      <section className="border p-4 rounded-lg shadow-md">
  <h2 className="text-lg font-bold mb-4">Interview Process & Facilities</h2>

  {/* Interview Process */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <select
      {...register("interviewProcess.round1")}
      className="border p-2 rounded"
    >
      <option value="">Select Round 1</option>
      {interviewOptions.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>

    <select
      {...register("interviewProcess.round2")}
      className="border p-2 rounded"
    >
      <option value="">Select Round 2</option>
      {interviewOptions.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>

    <select
      {...register("interviewProcess.round3")}
      className="border p-2 rounded"
    >
      <option value="">Select Round 3</option>
      {interviewOptions.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>

  {/* Facilities Section */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    <input
      type="number"
      {...register("facilities.noOfRooms")}
      placeholder="No. of Rooms"
      className="border p-2 rounded w-full"
    />

    <input
      type="number"
      {...register("facilities.noOfPanels")}
      placeholder="No. of Panels"
      className="border p-2 rounded w-full"
    />
  </div>

  <textarea
    {...register("facilities.notes")}
    placeholder="Additional Notes (e.g., Interview setup details)"
    className="border p-2 rounded w-full mt-2"
  />
</section>

      {/* Aptitude / Online */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Aptitude / Online</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center gap-2">
            <input type="checkbox" {...register("aptitudeOnline.onlineExam")} />{" "}
            Online Exam
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("aptitudeOnline.aptitudeExam")}
            />{" "}
            Aptitude Exam
          </label>
          <input
            {...register("aptitudeOnline.noOfComputers")}
            placeholder="No of Computers"
            className="border p-2 rounded"
          />
          <input
            {...register("aptitudeOnline.systemReq")}
            placeholder="System Requirements"
            className="border p-2 rounded"
          />
        </div>
      </section>

      {/* Written Test */}
      <section className="border p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Written Test</h2>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("writtenTest.hasWrittenTest")}
            />{" "}
            Written Test
          </label>
          <input
            {...register("writtenTest.seatingCapacity")}
            placeholder="Seating Capacity"
            className="border p-2 rounded"
          />
        </div>
      </section>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default CompanyRegistration;
