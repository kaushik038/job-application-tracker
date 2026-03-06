"use client";

export const saveAppliedJob = (job: Job) => {
  const data = JSON.parse(localStorage.getItem("appliedJobs") || "[]");
  const updated = [...data, job.id];
  localStorage.setItem("appliedJobs", JSON.stringify(updated));
};

export const removeAppliedJob = (job: Job) => {
  const data = JSON.parse(localStorage.getItem("appliedJobs") || "[]");
  const updated = data?.filter((item: string) => item != job.id);
  localStorage.setItem("appliedJobs", JSON.stringify(updated));
};

export const getAppliedJobs = () => {
  const data = JSON.parse(localStorage.getItem("appliedJobs") || "[]");
  return data;
};
