import { jobs } from '../../../data';
import JobList from '../../components/JobList/JobList';
import './HomePage.css';

export default function HomePage() {
  return (
    <main className="home-page">
      <header className="home-page__header">
        <h1 className="home-page__title">JobChaser</h1>
        <p className="home-page__subtitle">
          {jobs.length} lediga jobb just nu
        </p>
      </header>

      <JobList jobs={jobs} />
    </main>
  );
}
