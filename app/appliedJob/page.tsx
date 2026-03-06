"use client";

import { useEffect, useState } from "react";
import JobCard from "@/components/JobCard";
import { getAppliedJobs, removeAppliedJob } from "@/store";
import jobList from "@/assets/json/jobList.json";

export default function Dashboard() {
  const [jobs, setJobs] = useState(jobList);
  useEffect(() => {
    const appliedJobs = getAppliedJobs();
    const jobData = jobList?.filter((item) => appliedJobs?.includes(item.id));
    setJobs(jobData);
  }, []);
  return (
    <div className="px-6 md:px-12 py-8 space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        {jobs.map((job: any) => (
          <JobCard
            key={job.id}
            job={job}
            applied={true}
            onClick={() => {
              removeAppliedJob(job);
              setTimeout(() => {
                const appliedJobs = getAppliedJobs();
                setJobs(
                  jobList?.filter((item) => appliedJobs.includes(item.id)),
                );
              }, 100);
            }}
          />
        ))}
      </div>
    </div>
  );
}
