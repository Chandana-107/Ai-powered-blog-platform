import { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadBlogs() {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${API_URL}/api/blogs`);
      setBlogs(response.data.data || []);
    } catch (requestError) {
      setError('The blog service is unavailable. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBlogs();
  }, []);



  return (
    <>
      <Head>
        <title>Lumina — Stories that stay</title>
        <meta name="description" content="A thoughtful space for sharing ideas and stories." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Lumina home"><span>◆</span> Lumina</a>
        <div className="navActions"><a className="navLink" href="/viewer">Reader view</a><a className="navLink signed" href="/auth">Sign in</a></div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Ideas for curious minds</p>
          <h1>Stories that inform,<br /><em>inspire, and stay.</em></h1>
          <p className="heroCopy">A thoughtful space for sharing perspectives, practical knowledge, and fresh ideas.</p>
        </section>

        {error && <div className="error" role="alert">{error}</div>}

        <section className="publicCallout">
          <div><p className="eyebrow">Join Lumina</p><h2>Read, react, and contribute.</h2></div>
          <a href="/auth">Choose your role <span>→</span></a>
        </section>

        <section className="feed">
          <div className="sectionHeading">
            <div><p className="eyebrow">Latest</p><h2>Featured stories</h2></div>
            <button className="refresh" type="button" onClick={loadBlogs} disabled={loading}>{loading ? 'Loading…' : 'Refresh'}</button>
          </div>

          {loading ? (
            <div className="grid">{[1, 2, 3].map(item => <div className="skeleton" key={item}><span /><span /><span /></div>)}</div>
          ) : blogs.length === 0 ? (
            <div className="empty"><h3>No stories yet</h3><p>Be the first person to publish a story.</p></div>
          ) : (
            <div className="grid">
              {blogs.map((blog, index) => (
                <article className="card" key={blog._id}>
                  <div className="cardMeta"><span>0{index + 1}</span><span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'Today'}</span></div>
                  <h3>{blog.title}</h3>
                  <p>{blog.content}</p>
                  <div className="author"><span>{(blog.author || 'A').charAt(0).toUpperCase()}</span><small>{blog.author || 'Anonymous'}</small></div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <style jsx global>{`
        :root { --ink:#17201d; --cream:#f5f1e8; --paper:#fffdf8; --sage:#71877a; --line:#ddd6c8; --rust:#b65d3f; }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; color:var(--ink); background:var(--cream); font-family:Inter,Segoe UI,sans-serif; }
        .nav { height:76px; display:flex; align-items:center; justify-content:space-between; max-width:1180px; margin:auto; padding:0 24px; border-bottom:1px solid rgba(23,32,29,.12); }
        .brand { color:var(--ink); text-decoration:none; font-family:Georgia,serif; font-size:25px; font-weight:700; }.brand span { color:var(--rust); margin-right:8px; }
        .navActions { display:flex; gap:8px; }.navLink { color:var(--ink); text-decoration:none; border:1px solid var(--ink); border-radius:999px; padding:10px 16px; font-size:14px; }.navLink.signed { background:var(--ink); color:white; }
        main { max-width:1180px; margin:auto; padding:0 24px 80px; }.hero { min-height:430px; display:flex; flex-direction:column; justify-content:center; border-bottom:1px solid var(--line); }
        .eyebrow { color:var(--rust); text-transform:uppercase; letter-spacing:.18em; font-size:12px; font-weight:800; }.hero h1 { font-family:Georgia,serif; font-size:clamp(52px,8vw,92px); line-height:.94; letter-spacing:-.055em; margin:18px 0 24px; font-weight:500; }.hero h1 em { color:var(--sage); font-weight:500; }.heroCopy { max-width:540px; color:#5c665f; font-size:19px; line-height:1.6; }
        .notice,.error { margin:20px 0 0; padding:14px 18px; border-radius:10px; }.notice { background:#e6eee8; color:#355743; }.error { background:#f6dfd7; color:#813824; }
        .publicCallout { margin:70px 0; padding:38px; background:var(--ink); color:white; border-radius:18px; display:flex; align-items:center; justify-content:space-between; gap:30px; }.publicCallout h2,.sectionHeading h2 { font-family:Georgia,serif; font-size:36px; margin:8px 0; }.publicCallout a { color:var(--ink); background:var(--cream); text-decoration:none; border-radius:999px; padding:13px 18px; font-weight:800; white-space:nowrap; }.publicCallout a span { margin-left:8px; }
        input,textarea { width:100%; border:1px solid rgba(255,255,255,.18); background:rgba(255,255,255,.07); color:white; border-radius:8px; padding:14px 16px; font:inherit; outline:none; }input:focus,textarea:focus { border-color:#aebdb4; }textarea { resize:vertical; }input::placeholder,textarea::placeholder { color:#bac3bd; }
        .sectionHeading { display:flex; justify-content:space-between; align-items:end; margin-bottom:24px; }.refresh { border:0; background:none; color:var(--sage); cursor:pointer; font-weight:700; }.grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }.card { min-height:310px; background:var(--paper); border:1px solid var(--line); border-radius:14px; padding:24px; display:flex; flex-direction:column; transition:.2s ease; }.card:hover { transform:translateY(-4px); box-shadow:0 16px 35px rgba(23,32,29,.08); }.cardMeta { display:flex; justify-content:space-between; color:#899087; font-size:12px; }.card h3 { font-family:Georgia,serif; font-size:27px; line-height:1.15; margin:28px 0 14px; }.card p { color:#657069; line-height:1.65; display:-webkit-box; -webkit-line-clamp:4; -webkit-box-orient:vertical; overflow:hidden; }.author { margin-top:auto; display:flex; align-items:center; gap:9px; }.author span { width:32px; height:32px; display:grid; place-items:center; border-radius:50%; background:#dde5df; }.author small { font-weight:700; }.skeleton { height:310px; background:var(--paper); border:1px solid var(--line); border-radius:14px; padding:24px; }.skeleton span { display:block; height:12px; background:#e6e1d6; margin:18px 0; border-radius:10px; }.empty { text-align:center; padding:70px; background:var(--paper); border-radius:14px; }
        @media(max-width:820px) { .hero { min-height:360px }.grid { grid-template-columns:1fr }.hero h1 { font-size:58px }.publicCallout { align-items:flex-start; flex-direction:column } }
        @media(max-width:520px) { .nav { height:66px }.navLink { display:none }.hero h1 { font-size:46px }.heroCopy { font-size:16px }.publicCallout { padding:24px }.sectionHeading h2,.publicCallout h2 { font-size:30px } }
      `}</style>
    </>
  );
}

