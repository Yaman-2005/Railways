import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('passenger');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await authAPI.register(username, password, email, role);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'passenger', label: 'Passenger', icon: '👤' },
    { value: 'train_official', label: 'Train Official', icon: '🚂' },
    { value: 'crm_official', label: 'CRM Official', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-2">🚂</h1>
            <h2 className="text-3xl font-bold text-primary-500">Register</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Create your account</p>
          </div>

          {error && (
            <div className="alert-error mb-6">
              {error}
            </div>
          )}
          {success && (
            <div className="alert-success mb-6">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                placeholder="Choose a username"
                required
              />
            </div>

            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="form-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Create a password"
                required
              />
            </div>

            <div>
              <label className="form-label">Role</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map(r => (
                  <label key={r.value} className={`p-3 rounded-lg border-2 cursor-pointer text-center transition ${
                    role === r.value 
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
                  }`}>
                    <input 
                      type="radio" 
                      value={r.value} 
                      checked={role === r.value}
                      onChange={(e) => setRole(e.target.value)}
                      className="hidden"
                    />
                    <div className="text-2xl">{r.icon}</div>
                    <div className="text-xs font-semibold mt-1">{r.label}</div>
                  </label>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full mt-6"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Registering...
                </span>
              ) : (
                'Register'
              )}
            </button>
          </form>

          <div className="mt-6 text-center border-t border-gray-300 dark:border-gray-600 pt-6">
            <p className="text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-primary-500 hover:text-primary-600 font-semibold transition"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
