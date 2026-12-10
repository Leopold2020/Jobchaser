import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import '../AuthPage/AuthPage.css';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Fyll i både e-post och lösenord.');
      setSubmittedMessage(null);
      return;
    }

    setError(null);
    setSubmittedMessage(`Inloggad (demo) som ${email.trim()}.`);
    setEmail('');
    setPassword('');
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

        {submittedMessage && (
          <p className="auth-card__success" role="status">
            {submittedMessage}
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

          <button type="submit" className="auth-card__submit">
            Logga in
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
