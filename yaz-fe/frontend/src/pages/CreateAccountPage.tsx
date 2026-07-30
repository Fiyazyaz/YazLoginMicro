import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, ApiError } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import { CreateAccountRequest } from '../types/User';

const emptyForm: CreateAccountRequest = {
  firstName: '',
  middleName: '',
  lastName: '',
  username: '',
  password: '',
  aadhar: '',
  pan: '',
  phoneNumber: '',
  address: '',
};

const FIELDS: { key: keyof CreateAccountRequest; label: string; type?: string }[] = [
  { key: 'firstName', label: 'First Name' },
  { key: 'middleName', label: 'Middle Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'username', label: 'Username' },
  { key: 'password', label: 'Password', type: 'password' },
  { key: 'aadhar', label: 'Aadhar Number' },
  { key: 'pan', label: 'PAN' },
  { key: 'phoneNumber', label: 'Phone Number' },
  { key: 'address', label: 'Address' },
];

export default function CreateAccountPage() {
  const [form, setForm] = useState<CreateAccountRequest>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (key: keyof CreateAccountRequest) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await registerUser(form);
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
        <h1 style={styles.title}>Create Account</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          {FIELDS.map(({ key, label, type }) => (
            <label style={styles.label} key={key}>
              {label}
              <input
                type={type || 'text'}
                style={styles.input}
                value={form[key]}
                onChange={handleChange(key)}
                required={key !== 'middleName'}
              />
            </label>
          ))}
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.primaryButton} disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <Link to="/" style={styles.backLink}>
          Back to Login
        </Link>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    minHeight: '100vh',
    background: '#f4f5f7',
    fontFamily: 'system-ui, sans-serif',
    padding: '2rem 1rem',
  },
  card: {
    background: '#fff',
    padding: '2rem',
    borderRadius: 12,
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    width: 380,
  },
  title: { textAlign: 'center', marginBottom: '1.5rem', color: '#1a1a2e' },
  form: { display: 'flex', flexDirection: 'column', gap: '0.9rem' },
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
    marginTop: '0.5rem',
  },
  backLink: {
    display: 'block',
    textAlign: 'center',
    marginTop: '1rem',
    color: '#4f46e5',
    fontSize: 13,
  },
  error: { color: '#c0392b', fontSize: 13 },
};
