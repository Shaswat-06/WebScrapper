import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault(); setLoading(true); setMessage('');
    try { const data = mode === 'login' ? await loginUser(form) : await registerUser(form); localStorage.setItem('webscraper_token', data.token); localStorage.setItem('webscraper_user', JSON.stringify(data.user)); onAuthenticated(data.user); navigate('/'); }
    catch (error) { setMessage(error.response?.data?.message || error.message || 'Authentication failed.'); }
    finally { setLoading(false); }
  }
  return <div className="auth-page card"><h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1><p>Sign in to scrape websites and securely save your history.</p><form onSubmit={submit} className="auth-form">{mode === 'register' && <input required placeholder="Your name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>}<input required type="email" placeholder="Email address" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/><input required type="password" minLength="6" placeholder="Password (minimum 6 characters)" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/><button className="btn btn-primary" disabled={loading}>{loading ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Register'}</button></form>{message && <p className="alert alert-danger">{message}</p>}<button className="link-button" onClick={()=>{setMode(mode === 'login' ? 'register' : 'login');setMessage('')}}>{mode === 'login' ? 'New here? Create an account' : 'Already registered? Log in'}</button><style>{`.auth-page{max-width:460px;margin:3rem auto;padding:2rem}.auth-form{display:grid;gap:1rem}.auth-form input{padding:.8rem;border:1px solid #cbd5e1;border-radius:8px}.link-button{margin-top:1rem;border:0;background:none;color:#2563eb;cursor:pointer}`}</style></div>;
}
