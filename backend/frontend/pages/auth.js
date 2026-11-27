import { useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useSession } from '../components/SessionContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AuthPage() {
  const router = useRouter();
  const { saveSession } = useSession();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${API_URL}/api/auth/${mode}`, form);
      if (mode === 'register') {
        setMode('login');
        setForm(current => ({ ...current, password: '' }));
        setError('Account created. Please sign in.');
        return;
      }
      const nextSession = { token: response.data.token, ...response.data.data };
      saveSession(nextSession);
      router.push(nextSession.role === 'admin' ? '/admin' : nextSession.role === 'publisher' ? '/publisher' : '/viewer');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to complete authentication');
    } finally {
      setLoading(false);
    }
  }

  async function demoLogin(role) {
    const accounts = {
      admin: ['admin@lumina.com', 'Admin123!'],
      publisher: ['publisher@lumina.com', 'Publisher123!'],
      viewer: ['viewer@lumina.com', 'Viewer123!']
    };
    setForm({ username: '', email: accounts[role][0], password: accounts[role][1] });
    setMode('login');
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, { email: accounts[role][0], password: accounts[role][1] });
      const nextSession = { token: response.data.token, ...response.data.data };
      saveSession(nextSession);
      router.push(`/${role}`);
    } catch (requestError) {
      setError('Could not sign in with this demo account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head><title>Sign in — Lumina</title></Head>
      <main className="authPage">
        <a className="brand" href="/"><span>◆</span> Lumina</a>
        <section className="panel">
          <p className="eyebrow">Lumina account</p>
          <h1>{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h1>
          <div className="tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign in</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
          </div>
          {error && <div className={error.includes('created') ? 'notice' : 'error'}>{error}</div>}
          <form onSubmit={submit}>
            {mode === 'register' && <label>Display name<input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required /></label>}
            <label>Email<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label>
            <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /></label>
            <button className="primary" type="submit" disabled={loading}>{loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
          </form>
          <div className="demos">
            <p>Explore by role</p>
            <button onClick={() => demoLogin('admin')}><b>Admin</b><span>Delete stories</span></button>
            <button onClick={() => demoLogin('publisher')}><b>Publisher</b><span>Publish stories</span></button>
            <button onClick={() => demoLogin('viewer')}><b>Viewer</b><span>Like & comment</span></button>
          </div>
        </section>
      </main>
      <style jsx>{`
        :global(*){box-sizing:border-box}:global(body){margin:0;background:#f3efe5;color:#17201d;font-family:Inter,Segoe UI,sans-serif}.authPage{min-height:100vh;display:grid;place-items:center;padding:80px 20px}.brand{position:absolute;top:28px;left:32px;color:#17201d;text-decoration:none;font-family:Georgia,serif;font-size:25px;font-weight:bold}.brand span{color:#b65d3f}.panel{width:min(520px,100%);background:#fffdf8;border:1px solid #ddd6c8;border-radius:18px;padding:38px;box-shadow:0 24px 70px rgba(23,32,29,.08)}.eyebrow{color:#b65d3f;text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:800}.panel h1{font-family:Georgia,serif;font-size:42px;margin:12px 0 24px}.tabs{display:grid;grid-template-columns:1fr 1fr;margin-bottom:20px;border-bottom:1px solid #ddd6c8}.tabs button{border:0;background:none;padding:12px;color:#738078;cursor:pointer}.tabs button.active{color:#17201d;border-bottom:2px solid #17201d}form{display:grid;gap:14px}label{display:grid;gap:7px;font-size:13px;font-weight:700}input{border:1px solid #d8d1c2;border-radius:8px;padding:13px;font:inherit}.primary{border:0;border-radius:8px;background:#17201d;color:white;padding:14px;font-weight:800;cursor:pointer}.notice,.error{padding:12px;border-radius:8px;margin-bottom:14px;font-size:14px}.notice{background:#e6eee8;color:#355743}.error{background:#f6dfd7;color:#813824}.demos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:24px}.demos p{grid-column:1/-1;color:#738078;font-size:12px;text-transform:uppercase}.demos button{display:grid;gap:4px;text-align:left;border:1px solid #ddd6c8;border-radius:8px;background:white;padding:12px;cursor:pointer}.demos button span{color:#738078;font-size:11px}@media(max-width:520px){.panel{padding:24px}.demos{grid-template-columns:1fr}.panel h1{font-size:34px}}
      `}</style>
    </>
  );
}
