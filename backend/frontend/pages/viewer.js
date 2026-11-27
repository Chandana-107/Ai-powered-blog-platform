import { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useSession } from '../components/SessionContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ViewerPage() {
  const router = useRouter();
  const { session, ready, logout } = useSession();
  const [blogs, setBlogs] = useState([]);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ready) return;
    if (!session) router.replace('/auth');
  }, [ready, session]);

  async function load() {
    try { const response = await axios.get(`${API_URL}/api/blogs`); setBlogs(response.data.data || []); }
    catch { setError('Could not load stories'); }
  }

  useEffect(() => { load(); }, []);

  async function like(id) {
    try {
      const response = await axios.post(`${API_URL}/api/blogs/${id}/like`, {}, { headers: { Authorization: `Bearer ${session.token}` } });
      setBlogs(current => current.map(blog => blog._id === id ? response.data.data : blog));
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not update like'); }
  }

  async function comment(event, id) {
    event.preventDefault();
    try {
      await axios.post(`${API_URL}/api/blogs/${id}/comments`, { text: commentDrafts[id] || '' }, { headers: { Authorization: `Bearer ${session.token}` } });
      setCommentDrafts(current => ({ ...current, [id]: '' }));
      load();
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not add comment'); }
  }

  if (!ready || !session) return null;

  return (
    <><Head><title>Viewer — Lumina</title></Head>
      <header className="nav"><a href="/">◆ Lumina</a><div><b>{session.username}</b><button onClick={() => { logout(); router.push('/auth'); }}>Sign out</button></div></header>
      <main><p className="eyebrow">Viewer workspace</p><h1>Discover stories</h1>{error && <div className="error">{error}</div>}<div className="grid">
        {blogs.map(blog => <article key={blog._id}>
          <div className="meta"><span>{blog.author}</span><span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : ''}</span></div>
          <h2>{blog.title}</h2><p>{blog.content}</p>
          <button className="like" onClick={() => like(blog._id)}>♡ &nbsp; {blog.likes || 0}</button>
          <div className="comments"><h3>Conversation · {blog.comments?.length || 0}</h3>{blog.comments?.map(comment => <div className="comment" key={comment._id}><b>{comment.author}</b><p>{comment.text}</p></div>)}</div>
          <form onSubmit={event => comment(event, blog._id)}><input value={commentDrafts[blog._id] || ''} onChange={e => setCommentDrafts({ ...commentDrafts, [blog._id]: e.target.value })} placeholder="Add a thoughtful comment…" required /><button>Post</button></form>
        </article>)}
      </div></main>
      <style jsx>{`:global(*){box-sizing:border-box}:global(body){margin:0;background:#f3efe5;color:#17201d;font-family:Inter,Segoe UI,sans-serif}.nav{height:76px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ddd6c8}.nav a{font-family:Georgia,serif;font-size:24px;font-weight:bold;color:#17201d;text-decoration:none}.nav div{display:flex;align-items:center;gap:12px}.nav button{border:1px solid #17201d;border-radius:999px;background:none;padding:8px 12px}main{max-width:1120px;margin:auto;padding:60px 24px}.eyebrow{color:#b65d3f;text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:800}h1{font-family:Georgia,serif;font-size:56px;margin:12px 0 34px}.grid{display:grid;gap:20px}.grid article{background:#fffdf8;border:1px solid #ddd6c8;border-radius:14px;padding:28px}.meta{display:flex;justify-content:space-between;color:#7a837d;font-size:12px}.grid h2{font-family:Georgia,serif;font-size:32px}.grid article>p{line-height:1.7}.like{border:0;background:#e7ede8;color:#456252;border-radius:999px;padding:9px 14px;cursor:pointer}.comments{border-top:1px solid #e4decf;margin-top:22px;padding-top:12px}.comments h3{font-size:14px}.comment{border-left:3px solid #cbd5ce;padding-left:12px;margin:10px 0}.comment p{margin:4px 0}.grid form{display:flex;gap:8px;margin-top:16px}.grid input{flex:1;border:1px solid #ddd6c8;border-radius:8px;padding:12px}.grid form button{border:0;border-radius:8px;background:#17201d;color:white;padding:12px 16px}.error{background:#f6dfd7;color:#813824;padding:12px;border-radius:8px}@media(max-width:520px){h1{font-size:42px}.nav b{display:none}.meta{gap:10px}}
      `}</style></>
  );
}
