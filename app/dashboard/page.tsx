"use client";

import { useEffect, useState } from "react";
import { Range, getTrackBackground } from "react-range";
import jobList from "@/assets/json/jobList.json";
import JobCard from "@/components/JobCard";
import { getDistanceFromLatLonInKm } from "@/utils/helper";
import { getAppliedJobs, saveAppliedJob } from "@/store";

const STEP = 10;
const MIN = 0;
const MAX = 2000;

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState([0, 2000]);
  const [distance, setDistance] = useState(50);

  const jobTypes = ["Full-time", "Part-time", "Shift", "Contract"];

  const toggleType = (type: string) => {
    setTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const resetFilters = () => {
    setCompany("");
    setTypes([]);
    setSalaryRange([0, 2000]);
    setDistance(50);
  };

  useEffect(() => {
    const appliedJobs = getAppliedJobs();
    const jobData = jobList?.filter(
      (item: Job) => !appliedJobs.includes(item.id),
    );
    setJobs(jobData as []);
  }, []);

  const filteredJobs = jobs.filter((job: any) => {
    const matchCompany = job.company
      .toLowerCase()
      .includes(company.toLowerCase());

    const matchType = types?.length == 0 || types?.includes(job.type);

    console.log("matchType : ", matchType);
    const matchSalary =
      job.salary >= salaryRange[0] && job.salary <= salaryRange[1];

    const jobdistance = getDistanceFromLatLonInKm(
      26.9124,
      75.7873,
      job.location.lat,
      job.location.lon,
    );

    const matchDistance = Number(jobdistance) <= distance;

    return matchCompany && matchType && matchSalary && matchDistance;
  });

  return (
    <div className="px-6 md:px-12 py-8 space-y-6">
      {/* Filters */}
      <div className=" p-4 rounded-xl shadow space-y-4">
        {/* Company filter */}
        <input
          type="text"
          placeholder="Search company..."
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        {/* Type chips */}
        <div className="flex flex-wrap gap-2">
          {jobTypes.map((type) => (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`px-4 py-1 rounded-full border ${
                types.includes(type) ? "bg-blue-600 text-white" : "bg-black"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Salary range */}
        <div>
          <label className="text-sm font-medium">
            Salary: ₹{salaryRange[0]} - ₹{salaryRange[1]}
          </label>
          <Range
            values={salaryRange}
            step={STEP}
            min={MIN}
            max={MAX}
            onChange={(values) => setSalaryRange(values)}
            renderTrack={({ props, children }) => (
              <div
                {...props}
                className="h-2 w-full rounded mt-4"
                style={{
                  background: getTrackBackground({
                    values: salaryRange,
                    colors: ["#ccc", "#2563eb", "#ccc"],
                    min: MIN,
                    max: MAX,
                  }),
                }}
              >
                {children}
              </div>
            )}
            renderThumb={({ props }) => {
              const { key, ...rest } = props;
              return (
                <div
                  key={key}
                  {...rest}
                  className="h-5 w-5 bg-blue-600 rounded-full shadow cursor-pointer"
                />
              );
            }}
          />
        </div>

        {/* Distance slider */}
        <div>
          <label className="text-sm font-medium">Distance: {distance} km</label>
          <input
            type="range"
            min="0"
            max="50"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Reset button */}
        <button
          onClick={resetFilters}
          className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
        >
          Reset Filters
        </button>
      </div>

      {/* Job Grid */}
      {filteredJobs.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          No jobs match your filters
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filteredJobs.map((job: any) => (
            <JobCard
              key={job.id}
              job={job}
              onClick={() => {
                saveAppliedJob(job);
                setTimeout(() => {
                  const appliedJobs = getAppliedJobs();
                  setJobs(
                    jobList?.filter(
                      (item) => !appliedJobs.includes(item.id),
                    ) as [],
                  );
                }, 100);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
