'use client';

import { useState } from 'react';

export default function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem('jpm_auth', 'demo');
      onLogin();
    } else {
      setError('Ingresa tus credenciales.');
    }
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm rounded-[var(--radius-card)] border border-ink/10 bg-paper p-8 shadow-soft">
      <h1 className="font-display text-2xl font-semibold">Acceso al estudio</h1>
      <p className="mt-1 text-sm text-ink/50">Panel de gestión (demo).</p>
      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink/70">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-2.5 text-sm outline-none focus:border-green"
            placeholder="tu@email.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink/70">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-2.5 text-sm outline-none focus:border-green"
            placeholder="••••••••"
          />
        </div>
        {error && <p className="text-xs text-oxide">{error}</p>}
        <button type="submit" className="btn-shine w-full rounded-full bg-green px-6 py-2.5 text-sm font-medium text-paper transition-transform hover:scale-[1.02]">
          Entrar
        </button>
      </div>
    </form>
  );
}
