import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, ApiError } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await loginUser({ username, password });
      login(user);
      navigate('/welcome');
    } catch (err) {
      setError((err as ApiError).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Yaz</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Username
            <input
              style={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          <label style={styles.label}>
            Password
            <input
              type="password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.primaryButton} disabled={submitting}>
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div style={styles.divider}>or</div>
        <Link to="/create-account" style={styles.secondaryButton}>
          Create Account
        </Link>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#f4f5f7',
    fontFamily: 'system-ui, sans-serif',
  },
  card: {
    background: '#fff',
    padding: '2.5rem',
    borderRadius: 12,
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    width: 340,
  },
  title: { textAlign: 'center', marginBottom: '1.5rem', color: '#1a1a2e' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  label: { display: 'flex', flexDirection: 'column', fontSize: 14, color: '#444', gap: 6 },
  input: { padding: '0.6rem 0.75rem', borderRadius: 6, border: '1px solid #ccc', fontSize: 14 },
  primaryButton: {
    padding: '0.7rem',
    borderRadius: 6,
    border: 'none',
    background: '#4f46e5',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
  },
  secondaryButton: {
    display: 'block',
    textAlign: 'center',
    padding: '0.7rem',
    borderRadius: 6,
    border: '1px solid #4f46e5',
    color: '#4f46e5',
    textDecoration: 'none',
    fontWeight: 600,
  },
  divider: { textAlign: 'center', margin: '1rem 0', color: '#999', fontSize: 13 },
  error: { color: '#c0392b', fontSize: 13 },
};
