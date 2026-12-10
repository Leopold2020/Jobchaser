import type { job } from '../../../interfaces';
import JobCard from '../JobCard/JobCard';
import './JobList.css';

interface JobListProps {
  jobs: job[];
}

export default function JobList({ jobs }: JobListProps) {
  if (jobs.length === 0) {
    return <p className="job-list__empty">Inga jobb</p>;
  }

  return (
    <ul className="job-list">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </ul>
  );
}
