import { removeAppliedJob, saveAppliedJob } from "@/store";
import { getDistanceFromLatLonInKm } from "@/utils/helper";

type Job = {
  id: string;
  company: string;
  title: string;
  type: string;
  salary: number;
  location: {
    lat: number;
    lon: number;
  };
};

export default function JobCard({
  job,
  applied = false,
  onClick,
}: {
  job: Job;
  applied?: boolean;
  onClick?: () => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{job.title}</h2>

          <p className="text-gray-500 text-sm">{job.company}</p>
        </div>

        <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
          {job.type}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center text-gray-600 text-sm">
          💰 ₹{job.salary} / shift
        </div>

        <div className="flex items-center text-gray-600 text-sm">
          📍
          {getDistanceFromLatLonInKm(
            26.9124,
            75.7873,
            job.location.lat,
            job.location.lon,
          )}{" "}
          km
        </div>

        <div className="text-xs text-gray-400">Job ID: {job.id}</div>
      </div>

      <button
        className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
        onClick={onClick}
      >
        {applied ? "Undo/Withdraw" : "Apply Now"}
      </button>
    </div>
  );
}
