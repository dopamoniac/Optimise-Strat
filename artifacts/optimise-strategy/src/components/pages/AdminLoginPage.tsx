'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface AdminLoginPageProps {
  onSuccess?: () => void;
}

export default function AdminLoginPage({ onSuccess }: AdminLoginPageProps = {}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch('/api/auth/admin-check', { credentials: 'include' })
      .then(res => {
        if (res.ok) {
          if (onSuccess) {
            onSuccess();
          } else {
            window.history.pushState(null, '', '/admin');
            dispatchEvent(new PopStateEvent('popstate'));
          }
        }
      })
      .catch(() => {});
  }, [onSuccess]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        if (onSuccess) {
          onSuccess();
        } else {
          window.history.pushState(null, '', '/admin');
          dispatchEvent(new PopStateEvent('popstate'));
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Identifiants incorrects. Veuillez réessayer.');
        setIsLoading(false);
      }
    } catch {
      setError('Erreur de connexion. Veuillez réessayer.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 25px 25px, #C9A96E 2px, transparent 0)',
          backgroundSize: '50px 50px'
        }}
      />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/5 mb-5">
            <ShieldCheck className="w-8 h-8 text-[#C9A96E]" />
          </div>
          <h1 className="text-2xl font-light text-white tracking-wide">
            OPTIMISE <span className="text-[#C9A96E] font-medium">Strategy</span>
          </h1>
          <p className="text-sm text-zinc-500 mt-2 tracking-widest uppercase">
            Administration
          </p>
        </div>

        <div className="bg-[#222222] rounded-xl border border-zinc-800 p-8 shadow-2xl">
          <div className="mb-6">
            <h2 className="text-lg font-medium text-white">Connexion</h2>
            <p className="text-sm text-zinc-400 mt-1">
              Accédez au panneau d&apos;administration
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="admin-email" className="text-zinc-400 text-sm">
                Adresse e-mail
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <Input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Email administrateur"
                  className="pl-10 bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-600 focus:border-[#C9A96E]/50 focus:ring-[#C9A96E]/20 h-11"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password" className="text-zinc-400 text-sm">
                Mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <Input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="pl-10 pr-10 bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-600 focus:border-[#C9A96E]/50 focus:ring-[#C9A96E]/20 h-11"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a] font-medium tracking-wide transition-all duration-300 disabled:opacity-60"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Authentification...
                </span>
              ) : (
                'Se connecter'
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-6">
          Accès réservé aux administrateurs autorisés
        </p>
      </div>
    </div>
  );
}
