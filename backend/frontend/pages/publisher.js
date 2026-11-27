import { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useSession } from '../components/SessionContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function PublisherPage() {
  const router = useRouter();
  const { session, ready, logout } = useSession();
  const [form, setForm] = useState({ title: '', content: '' });
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!session) router.replace('/auth');
    else if (session.role !== 'publisher' && session.role !== 'admin') router.replace('/auth');
  }, [ready, session]);

  async function load() {
    const response = await axios.get(`${API_URL}/api/blogs`);
    setBlogs(response.data.data || []);
  }
  useEffect(() => { load().catch(() => setError('Could not load stories')); }, []);

  async function publish(event) {
    event.preventDefault();
    setLoading(true); setError(''); setNotice('');
    try {
      await axios.post(`${API_URL}/api/blogs`, form, { headers: { Authorization: `Bearer ${session.token}` } });
      setForm({ title: '', content: '' });
      setNotice('Story published successfully.');
      load();
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not publish story'); }
    finally { setLoading(false); }
  }

  if (!ready || !session) return null;

  return (
    <><Head><title>Publisher — Lumina</title></Head>
      <header className="nav"><a href="/">◆ Lumina</a><div><span>Publisher</span><b>{session.username}</b><button onClick={() => { logout(); router.push('/auth'); }}>Sign out</button></div></header>
      <main><section className="composer"><p className="eyebrow">Publisher workspace</p><h1>Publish a new story</h1>{error && <div className="error">{error}</div>}{notice && <div className="notice">✓ {notice}</div>}<form onSubmit={publish}><label>Title<input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="A clear, compelling title" maxLength={120} required /></label><label>Story<textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Share the complete story…" minLength={10} maxLength={5000} rows={9} required /></label><button disabled={loading}>{loading ? 'Publishing…' : 'Publish story'} →</button></form></section>
      <section><div className="heading"><h2>Recently published</h2><span>{blogs.length} stories</span></div>{blogs.map(blog => <article className="story" key={blog._id}><div><b>By {blog.author}</b><small>{blog.likes || 0} likes · {blog.comments?.length || 0} comments</small></div><h3>{blog.title}</h3><p>{blog.content}</p></article>)}</section></main>
      <style jsx>{`:global(*){box-sizing:border-box}:global(body){margin:0;background:#f3efe5;color:#17201d;font-family:Inter,Segoe UI,sans-serif}.nav{height:76px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ddd6c8}.nav>a{font-family:Georgia,serif;font-size:24px;font-weight:bold;color:#17201d;text-decoration:none}.nav div{display:flex;align-items:center;gap:12px}.nav div span{color:#b65d3f;font-size:12px;text-transform:uppercase}.nav button{border:1px solid #17201d;border-radius:999px;background:none;padding:8px 12px}main{max-width:1120px;margin:auto;padding:56px 24px}.eyebrow{color:#b65d3f;text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:800}.composer{background:#17201d;color:white;border-radius:18px;padding:38px}.composer h1{font-family:Georgia,serif;font-size:48px;margin:10px 0 28px}.composer form{display:grid;gap:14px}.composer label{display:grid;gap:8px;font-size:13px;font-weight:700}.composer input,.composer textarea{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:white;border-radius:8px;padding:14px;font:inherit}.composer button{justify-self:end;border:0;border-radius:999px;background:#f3efe5;color:#17201d;padding:13px 18px;font-weight:800}.notice,.error{margin-bottom:14px;padding:12px;border-radius:8px}.notice{background:#dfeade;color:#355743}.error{background:#f6dfd7;color:#813824}.heading{display:flex;justify-content:space-between;align-items:center;margin:44px 0 18px}.heading h2{font-family:Georgia,serif;font-size:34px}.heading span{color:#738078}.story{background:#fffdf8;border:1px solid #ddd6c8;border-radius:12px;padding:22px;margin-bottom:12px}.story>div{display:flex;justify-content:space-between;color:#738078}.story h3{font-family:Georgia,serif;font-size:24px}.story p{line-height:1.6}@media(max-width:520px){.nav div span,.nav b{display:none}.composer{padding:24px}.composer h1{font-size:38px}}
      `}</style></>
  );
}
