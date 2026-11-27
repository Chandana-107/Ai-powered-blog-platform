import { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useSession } from '../components/SessionContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const router = useRouter();
  const { session, ready, logout } = useSession();
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!ready) return;
    if (!session) router.replace('/auth');
    else if (session.role !== 'admin') router.replace('/auth');
  }, [ready, session]);

  async function load() {
    try { const response = await axios.get(`${API_URL}/api/blogs`); setBlogs(response.data.data || []); }
    catch { setError('Could not load stories'); }
  }
  useEffect(() => { load(); }, []);

  async function removeStory(id) {
    if (!window.confirm('Delete this story permanently?')) return;
    setError(''); setNotice('');
    try {
      await axios.delete(`${API_URL}/api/blogs/${id}`, { headers: { Authorization: `Bearer ${session.token}` } });
      setBlogs(current => current.filter(blog => blog._id !== id));
      setNotice('Story deleted successfully.');
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not delete story'); }
  }

  if (!ready || !session) return null;

  return (
    <><Head><title>Admin — Lumina</title></Head>
      <header className="nav"><a href="/">◆ Lumina</a><div><span>Administrator</span><b>{session.username}</b><button onClick={() => { logout(); router.push('/auth'); }}>Sign out</button></div></header>
      <main><p className="eyebrow">Content administration</p><h1>Manage stories</h1>
        <div className="stats"><div><strong>{blogs.length}</strong><span>Published stories</span></div><div><strong>{blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)}</strong><span>Total likes</span></div><div><strong>{blogs.reduce((sum, blog) => sum + (blog.comments?.length || 0), 0)}</strong><span>Comments</span></div></div>
        {error && <div className="error">{error}</div>}{notice && <div className="notice">✓ {notice}</div>}
        <section className="table"><div className="tableHead"><span>Story</span><span>Author</span><span>Engagement</span><span>Action</span></div>{blogs.map(blog => <div className="row" key={blog._id}><div><b>{blog.title}</b><small>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : ''}</small></div><span>{blog.author}</span><span>{blog.likes || 0} likes · {blog.comments?.length || 0} comments</span><button onClick={() => removeStory(blog._id)}>Delete</button></div>)}</section>
      </main>
      <style jsx>{`:global(*){box-sizing:border-box}:global(body){margin:0;background:#f3efe5;color:#17201d;font-family:Inter,Segoe UI,sans-serif}.nav{height:76px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ddd6c8}.nav>a{font-family:Georgia,serif;font-size:24px;font-weight:bold;color:#17201d;text-decoration:none}.nav div{display:flex;align-items:center;gap:12px}.nav div span{color:#b65d3f;text-transform:uppercase;font-size:12px}.nav button{border:1px solid #17201d;border-radius:999px;background:none;padding:8px 12px}main{max-width:1120px;margin:auto;padding:56px 24px}.eyebrow{color:#b65d3f;text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:800}h1{font-family:Georgia,serif;font-size:56px;margin:12px 0 30px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}.stats div{background:#17201d;color:white;border-radius:12px;padding:22px;display:grid}.stats strong{font-family:Georgia,serif;font-size:38px}.stats span{color:#bbc5be;font-size:12px}.notice,.error{margin:12px 0;padding:12px;border-radius:8px}.notice{background:#e3ecdf;color:#355743}.error{background:#f6dfd7;color:#813824}.table{background:#fffdf8;border:1px solid #ddd6c8;border-radius:12px;overflow:hidden}.tableHead,.row{display:grid;grid-template-columns:2fr 1fr 1fr 90px;align-items:center;gap:16px;padding:16px 20px}.tableHead{background:#eae4d7;font-size:11px;text-transform:uppercase;color:#738078}.row{border-top:1px solid #e6e0d3}.row div{display:grid}.row small{color:#738078;margin-top:4px}.row button{border:1px solid #b65d3f;color:#8e432e;background:#fff7f2;border-radius:999px;padding:8px;cursor:pointer}@media(max-width:720px){.stats{grid-template-columns:1fr}.tableHead{display:none}.row{grid-template-columns:1fr}.row button{justify-self:start}.nav div span,.nav b{display:none}}
      `}</style></>
  );
}
