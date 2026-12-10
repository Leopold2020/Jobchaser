import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { AuthResponse } from '../../../interfaces';
import { useJobChaserStore } from '../../../store/useJobChaserStore';
import { apiRequest } from '../../../utils/api';
import '../AuthPage/AuthPage.css';

export default function SignUpPage() {
  const navigate = useNavigate();
  const setAuth = useJobChaserStore((state) => state.setAuth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      setError('Fyll i namn, e-post och lösenord.');
      return;
    }

    if (password.length < 6) {
      setError('Lösenordet måste vara minst 6 tecken långt.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const data = await apiRequest<AuthResponse>('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password,
        }),
      });

      setAuth(data.token, data.user);
      navigate('/jobs');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Kunde inte skapa konto just nu.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1 className="auth-card__title">Skapa konto</h1>
        <p className="auth-card__subtitle">
          Registrera dig för att kunna publicera och hantera dina jobbannonser.
        </p>

        {error && (
          <p className="auth-card__error" role="alert">
            {error}
          </p>
        )}

        <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
          <div className="auth-card__field">
            <label htmlFor="signup-name" className="auth-card__label">
              Namn
            </label>
            <input
              id="signup-name"
              type="text"
              className="auth-card__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="För- och efternamn"
              required
            />
          </div>

          <div className="auth-card__field">
            <label htmlFor="signup-email" className="auth-card__label">
              E-post
            </label>
            <input
              id="signup-email"
              type="email"
              className="auth-card__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="namn@exempel.se"
              required
            />
          </div>

          <div className="auth-card__field">
            <label htmlFor="signup-password" className="auth-card__label">
              Lösenord
            </label>
            <input
              id="signup-password"
              type="password"
              className="auth-card__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minst 6 tecken"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-card__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Registrerar…' : 'Registrera konto'}
          </button>
        </form>

        <p className="auth-card__footer">
          Har du redan ett konto?{' '}
          <Link to="/signin" className="auth-card__link">
            Logga in
          </Link>
        </p>
      </section>
    </main>
  );
}
