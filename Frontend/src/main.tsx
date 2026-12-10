import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ThemeProvider from './context/ThemeProvider';
import './index.css';
import Navbar from './veiw/components/Navbar/Navbar';
import HomePage from './veiw/pages/HomePage/HomePage';
import SignInPage from './veiw/pages/SignInPage/SignInPage';
import SignUpPage from './veiw/pages/SignUpPage/SignUpPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/jobs" replace />} />
          <Route path="/jobs" element={<HomePage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="*" element={<p style={{ textAlign: 'center', padding: '2rem' }}>404 – Sidan hittades inte</p>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);

/*
 * Filbaserad routing vs. kodbaserad routing:
 * I den här appen använder vi kodbaserad routing med React Router, där alla
 * URL-vägar (/jobs, /signup, /signin) deklareras uttryckligen i JSX via
 * <Routes> och <Route>.
 *
 * I ramverk med filbaserad routing (t.ex. Next.js eller TanStack Router med
 * filbaserad plugin) styrs applikationens routes i stället automatiskt av
 * mapp- och filstrukturen i projektet (t.ex. routes/jobs.tsx blir /jobs och
 * routes/signup.tsx blir /signup). Fördelen med filbaserad routing är mindre
 * boilerplate och tydlig koppling mellan filstruktur och URL:er, medan
 * kodbaserad routing ger full explicit kontroll på ett samlat ställe i koden.
 */
