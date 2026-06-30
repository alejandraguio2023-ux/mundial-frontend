import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

export default function LoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const ingresar = async (event: FormEvent) => {
    event.preventDefault();

    try {
      const data = await login({
        username,
        password,
      });

      localStorage.setItem(
        'token',
        data.token
      );

      navigate('/');
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        'No se pudo iniciar sesión'
      );
    }
  };

  return (
    <div className="login-page">
      <form className="card" onSubmit={ingresar}>
        <h1>Login Mundial App</h1>

        <input
          placeholder="Usuario"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button type="submit">
          Ingresar
        </button>
      </form>
    </div>
  );
}