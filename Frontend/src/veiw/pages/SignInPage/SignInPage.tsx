import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { AuthResponse } from '../../../interfaces';
import { useJobChaserStore } from '../../../store/useJobChaserStore';
import { apiRequest } from '../../../utils/api';
import '../AuthPage/AuthPage.css';

export default function SignInPage() {
  const navigate = useNavigate();
  const setAuth = useJobChaserStore((state) => state.setAuth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Fyll i både e-post och lösenord.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const data = await apiRequest<AuthResponse>('/auth/signin', {
        method: 'POST',
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      setAuth(data.token, data.user);
      navigate('/jobs');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Inloggningen misslyckades.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1 className="auth-card__title">Logga in</h1>
        <p className="auth-card__subtitle">
          Logga in med ditt JobChaser-konto.
        </p>

        {error && (
          <p className="auth-card__error" role="alert">
            {error}
          </p>
        )}

        <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
          <div className="auth-card__field">
            <label htmlFor="signin-email" className="auth-card__label">
              E-post
            </label>
            <input
              id="signin-email"
              type="email"
              className="auth-card__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="namn@exempel.se"
              required
            />
          </div>

          <div className="auth-card__field">
            <label htmlFor="signin-password" className="auth-card__label">
              Lösenord
            </label>
            <input
              id="signin-password"
              type="password"
              className="auth-card__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ditt lösenord"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-card__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Loggar in…' : 'Logga in'}
          </button>
        </form>

        <p className="auth-card__footer">
          Saknar du konto?{' '}
          <Link to="/signup" className="auth-card__link">
            Skapa konto
          </Link>
        </p>
      </section>
    </main>
  );
}
