import { useState, type FormEvent } from 'react';
import type { job } from '../../../interfaces';
import './AddJobForm.css';

interface AddJobFormProps {
  onAddJob: (newJob: job) => void;
}

const CONTRACT_OPTIONS = ['Full Time', 'Part Time', 'Contract', 'Internship'];

export default function AddJobForm({ onAddJob }: AddJobFormProps) {
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [contract, setContract] = useState(CONTRACT_OPTIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPosition = position.trim();
    const trimmedCompany = company.trim();
    const trimmedLocation = location.trim();

    if (!trimmedPosition || !trimmedCompany || !trimmedLocation || !contract) {
      setFormError('Fyll i titel, företag, ort och typ av tjänst.');
      return;
    }

    const newJob: job = {
      id: Date.now(),
      company: trimmedCompany,
      logo: '',
      position: trimmedPosition,
      role: 'Ny annons',
      level: '',
      postedAt: 'Nyss',
      contract,
      location: trimmedLocation,
      languages: [],
      tools: [],
    };

    onAddJob(newJob);

    setPosition('');
    setCompany('');
    setLocation('');
    setContract(CONTRACT_OPTIONS[0]);
    setFormError(null);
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
        <button type="submit" className="add-job-form__submit">
          Lägg till jobb
        </button>
      </div>
    </form>
  );
}
