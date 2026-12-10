import { useEffect, useState } from 'react';
import type { job } from '../../../interfaces';
import AddJobForm from '../../components/AddJobForm/AddJobForm';
import JobList from '../../components/JobList/JobList';
import SearchBar from '../../components/SearchBar/SearchBar';
import './HomePage.css';

export default function HomePage() {
  const [jobs, setJobs] = useState<job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchJobs() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/jobs.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP-fel: ${response.status}`);
        }

        const data: job[] = await response.json();
        setJobs(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError('Kunde inte ladda jobb just nu. Försök igen senare.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchJobs();

    return () => controller.abort();
  }, []);

  const handleAddJob = (newJob: job) => {
    setJobs((prevJobs) => [newJob, ...prevJobs]);
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredJobs = jobs.filter((item) => {
    if (!normalizedSearch) {
      return true;
    }

    return (
      item.position.toLowerCase().includes(normalizedSearch) ||
      item.company.toLowerCase().includes(normalizedSearch) ||
      item.location.toLowerCase().includes(normalizedSearch)
    );
  });

  return (
    <main className="home-page">
      <header className="home-page__header">
        <h1 className="home-page__title">JobChaser</h1>
        <p className="home-page__subtitle">
          {isLoading
            ? 'Hämtar jobb…'
            : `Visar ${filteredJobs.length} av ${jobs.length} lediga jobb`}
        </p>
      </header>

      <AddJobForm onAddJob={handleAddJob} />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {isLoading ? (
        <p className="home-page__status" role="status">
          Laddar jobb…
        </p>
      ) : error ? (
        <p className="home-page__error" role="alert">
          {error}
        </p>
      ) : (
        <JobList jobs={filteredJobs} />
      )}
    </main>
  );
}
