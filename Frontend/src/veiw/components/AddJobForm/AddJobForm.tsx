import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { AuthUser, job } from '../../../interfaces';
import { apiRequest } from '../../../utils/api';
import './AddJobForm.css';

interface AddJobFormProps {
  currentUser: AuthUser | null;
  onJobCreated: (newJob: job) => void;
}

const CONTRACT_OPTIONS = ['Full Time', 'Part Time', 'Contract', 'Internship'];

export default function AddJobForm({
  currentUser,
  onJobCreated,
}: AddJobFormProps) {
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [contract, setContract] = useState(CONTRACT_OPTIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!currentUser) {
    return (
      <section className="add-job-form add-job-form--locked">
        <h2 className="add-job-form__title">Lägg till nytt jobb</h2>
        <p className="add-job-form__notice">
          Du måste{' '}
          <Link to="/signin" className="add-job-form__link">
            logga in
          </Link>{' '}
          eller{' '}
          <Link to="/signup" className="add-job-form__link">
            skapa ett konto
          </Link>{' '}
          för att kunna publicera och hantera jobb.
        </p>
      </section>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPosition = position.trim();
    const trimmedCompany = company.trim();
    const trimmedLocation = location.trim();

    if (!trimmedPosition || !trimmedCompany || !trimmedLocation || !contract) {
      setFormError('Fyll i titel, företag, ort och typ av tjänst.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      const createdJob = await apiRequest<job>('/jobs', {
        method: 'POST',
        body: JSON.stringify({
          company: trimmedCompany,
          position: trimmedPosition,
          location: trimmedLocation,
          contract,
        }),
      });

      onJobCreated(createdJob);
      setPosition('');
      setCompany('');
      setLocation('');
      setContract(CONTRACT_OPTIONS[0]);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Kunde inte spara jobbet.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="add-job-form" onSubmit={handleSubmit} noValidate>
      <h2 className="add-job-form__title">Lägg till nytt jobb</h2>

      {formError && (
        <p className="add-job-form__error" role="alert">
          {formError}
        </p>
      )}

      <div className="add-job-form__grid">
        <div className="add-job-form__field">
          <label htmlFor="job-position" className="add-job-form__label">
            Titel
          </label>
          <input
            id="job-position"
            type="text"
            className="add-job-form__input"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="t.ex. Frontend Developer"
            required
          />
        </div>

        <div className="add-job-form__field">
          <label htmlFor="job-company" className="add-job-form__label">
            Företag
          </label>
          <input
            id="job-company"
            type="text"
            className="add-job-form__input"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="t.ex. Acme AB"
            required
          />
        </div>

        <div className="add-job-form__field">
          <label htmlFor="job-location" className="add-job-form__label">
            Ort
          </label>
          <input
            id="job-location"
            type="text"
            className="add-job-form__input"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="t.ex. Stockholm / Remote"
            required
          />
        </div>

        <div className="add-job-form__field">
          <label htmlFor="job-contract" className="add-job-form__label">
            Typ av tjänst
          </label>
          <select
            id="job-contract"
            className="add-job-form__input"
            value={contract}
            onChange={(e) => setContract(e.target.value)}
          >
            {CONTRACT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="add-job-form__actions">
        <button
          type="submit"
          className="add-job-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sparar…' : 'Lägg till jobb'}
        </button>
      </div>
    </form>
  );
}
