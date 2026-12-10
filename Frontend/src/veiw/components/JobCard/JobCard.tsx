import { useState } from 'react';
import type { job } from '../../../interfaces';
import './JobCard.css';

interface JobCardProps {
  job: job;
  canDelete?: boolean;
  onDelete?: (id: number) => void;
}

export default function JobCard({
  job,
  canDelete = false,
  onDelete,
}: JobCardProps) {
  const [isInterested, setIsInterested] = useState(false);

  const handleToggleInterested = () => {
    const nextState = !isInterested;
    setIsInterested(nextState);
    console.log(
      nextState
        ? `Markerade som intressant: ${job.position} på ${job.company}`
        : `Tog bort markering: ${job.position} på ${job.company}`
    );
  };

  const tags = [
    job.role,
    job.level,
    ...job.languages,
    ...(job.tools ?? []),
  ].filter(Boolean);

  return (
    <li className={`job-card ${isInterested ? 'job-card--interested' : ''}`}>
      <article className="job-card__content">
        <div className="job-card__main">
          {job.logo ? (
            <img
              className="job-card__logo"
              src={job.logo}
              alt={`${job.company} logo`}
            />
          ) : (
            <div className="job-card__logo-fallback" aria-hidden="true">
              {job.company.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="job-card__info">
            <div className="job-card__company-row">
              <span className="job-card__company">{job.company}</span>
              {isInterested && (
                <span className="job-card__badge">Intressant</span>
              )}
            </div>

            <h2 className="job-card__position">{job.position}</h2>

            <div className="job-card__meta">
              <span>{job.postedAt}</span>
              <span aria-hidden="true">•</span>
              <span>{job.contract}</span>
              <span aria-hidden="true">•</span>
              <span>{job.location}</span>
            </div>
          </div>
        </div>

        <div className="job-card__aside">
          <ul className="job-card__tags" aria-label="Krav och tekniker">
            {tags.map((tag, index) => (
              <li key={`${tag}-${index}`} className="job-card__tag">
                {tag}
              </li>
            ))}
          </ul>

          <div className="job-card__buttons">
            <button
              type="button"
              className={`job-card__interest-btn ${
                isInterested ? 'job-card__interest-btn--active' : ''
              }`}
              onClick={handleToggleInterested}
            >
              {isInterested ? 'Intressant ✓' : 'Markera som intressant'}
            </button>

            {canDelete && onDelete && (
              <button
                type="button"
                className="job-card__delete-btn"
                onClick={() => onDelete(job.id)}
              >
                Ta bort
              </button>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
