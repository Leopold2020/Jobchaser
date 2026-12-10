import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import '../AuthPage/AuthPage.css';

export default function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Fyll i namn, e-post och lösenord.');
      setSubmittedMessage(null);
      return;
    }

    setError(null);
    setSubmittedMessage(
      `Konto registrerat (demo) för ${name.trim()} (${email.trim()}).`
    );
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1 className="auth-card__title">Skapa konto</h1>
        <p className="auth-card__subtitle">
          Registrera dig för att kunna spara och hantera jobbannonser.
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

          <button type="submit" className="auth-card__submit">
            Registrera konto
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
