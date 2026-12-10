import { useEffect, useState } from 'react';
import type { job } from '../../../interfaces';
import { useJobChaserStore } from '../../../store/useJobChaserStore';
import { apiRequest } from '../../../utils/api';
import AddJobForm from '../../components/AddJobForm/AddJobForm';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import JobList from '../../components/JobList/JobList';
import './HomePage.css';

export default function HomePage() {
  const currentUser = useJobChaserStore((state) => state.user);
  const filters = useJobChaserStore((state) => state.filters);
  const favoriteJobIds = useJobChaserStore((state) => state.favoriteJobIds);

  const [jobs, setJobs] = useState<job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [onlyMyJobs, setOnlyMyJobs] = useState(false);

  const effectiveOnlyMyJobs = Boolean(currentUser) && onlyMyJobs;

  useEffect(() => {
    let ignore = false;

    async function fetchJobs() {
      setIsLoading(true);
      setError(null);

      try {
        const endpoint = effectiveOnlyMyJobs ? '/jobs/mine' : '/jobs';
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
  }, [effectiveOnlyMyJobs]);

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

  const locations = Array.from(
    new Set(jobs.map((item) => item.location).filter(Boolean))
  ).sort();
  const roles = Array.from(
    new Set(jobs.map((item) => item.role).filter(Boolean))
  ).sort();
  const contracts = Array.from(
    new Set(jobs.map((item) => item.contract).filter(Boolean))
  ).sort();

  const normalizedText = filters.text.trim().toLowerCase();
  const filteredJobs = jobs.filter((item) => {
    if (filters.location && item.location !== filters.location) {
      return false;
    }
    if (filters.role && item.role !== filters.role) {
      return false;
    }
    if (filters.contract && item.contract !== filters.contract) {
      return false;
    }
    if (filters.onlyFavorites && !favoriteJobIds.includes(item.id)) {
      return false;
    }
    if (normalizedText) {
      const searchable = [
        item.position,
        item.company,
        item.location,
        item.role,
        ...item.languages,
        ...(item.tools ?? []),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedText)) {
        return false;
      }
    }
    return true;
  });

  const favoritesCount = jobs.filter((item) =>
    favoriteJobIds.includes(item.id)
  ).length;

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
          <div
            className="home-page__scope-toggle"
            role="group"
            aria-label="Filtrera ägarskap"
          >
            <button
              type="button"
              className={`home-page__scope-btn ${
                !effectiveOnlyMyJobs ? 'home-page__scope-btn--active' : ''
              }`}
              onClick={() => setOnlyMyJobs(false)}
            >
              Alla jobb
            </button>
            <button
              type="button"
              className={`home-page__scope-btn ${
                effectiveOnlyMyJobs ? 'home-page__scope-btn--active' : ''
              }`}
              onClick={() => setOnlyMyJobs(true)}
            >
              Mina jobb
            </button>
          </div>
        )}
      </header>

      <AddJobForm currentUser={currentUser} onJobCreated={handleJobCreated} />

      <FilterPanel
        locations={locations}
        roles={roles}
        contracts={contracts}
        favoritesCount={favoritesCount}
      />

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
