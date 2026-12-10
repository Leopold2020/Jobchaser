import { useEffect, useState } from 'react';
import type { AuthUser, job } from '../../../interfaces';
import {
  AUTH_CHANGE_EVENT,
  apiRequest,
  getStoredUser,
} from '../../../utils/api';
import AddJobForm from '../../components/AddJobForm/AddJobForm';
import JobList from '../../components/JobList/JobList';
import SearchBar from '../../components/SearchBar/SearchBar';
import './HomePage.css';

export default function HomePage() {
  const [jobs, setJobs] = useState<job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [onlyMyJobs, setOnlyMyJobs] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    getStoredUser()
  );

  useEffect(() => {
    const syncAuth = () => {
      const user = getStoredUser();
      setCurrentUser(user);
      if (!user) {
        setOnlyMyJobs(false);
      }
    };

    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    async function fetchJobs() {
      setIsLoading(true);
      setError(null);

      try {
        const endpoint = onlyMyJobs && currentUser ? '/jobs/mine' : '/jobs';
        const data = await apiRequest<job[]>(endpoint);
        if (!ignore) {
          setJobs(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error
              ? err.message
              : 'Kunde inte ladda jobb just nu. Försök igen senare.'
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchJobs();

    return () => {
      ignore = true;
    };
  }, [onlyMyJobs, currentUser]);

  const handleJobCreated = (newJob: job) => {
    setJobs((prevJobs) => [newJob, ...prevJobs]);
  };

  const handleDeleteJob = async (id: number) => {
    try {
      await apiRequest(`/jobs/${id}`, { method: 'DELETE' });
      setJobs((prevJobs) => prevJobs.filter((item) => item.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Kunde inte ta bort jobbet.'
      );
    }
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
        <div>
          <h1 className="home-page__title">JobChaser</h1>
          <p className="home-page__subtitle">
            {isLoading
              ? 'Hämtar jobb…'
              : `Visar ${filteredJobs.length} av ${jobs.length} lediga jobb`}
          </p>
        </div>

        {currentUser && (
          <div className="home-page__scope-toggle" role="group" aria-label="Filtrera ägarskap">
            <button
              type="button"
              className={`home-page__scope-btn ${
                !onlyMyJobs ? 'home-page__scope-btn--active' : ''
              }`}
              onClick={() => setOnlyMyJobs(false)}
            >
              Alla jobb
            </button>
            <button
              type="button"
              className={`home-page__scope-btn ${
                onlyMyJobs ? 'home-page__scope-btn--active' : ''
              }`}
              onClick={() => setOnlyMyJobs(true)}
            >
              Mina jobb
            </button>
          </div>
        )}
      </header>

      <AddJobForm currentUser={currentUser} onJobCreated={handleJobCreated} />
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
        <JobList
          jobs={filteredJobs}
          currentUserId={currentUser?.id}
          onDeleteJob={handleDeleteJob}
        />
      )}
    </main>
  );
}
