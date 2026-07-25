import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, BarChart3, CheckCircle2, Clock3, CreditCard, HelpCircle,
  LayoutDashboard, LogIn, Menu, MessageCircle, PlayCircle, ShieldCheck,
  Sparkles, UserPlus, Users, X, Youtube, LogOut, Link2, Search, RefreshCw
} from 'lucide-react';
import './styles.css';

const SUPPORT = '7644863322';
const PRICE = 399;

const initialUsers = [
  {
    id: 1,
    name: 'Demo User',
    email: 'demo@example.com',
    channel: 'https://youtube.com/@demo',
    payment: 'Paid',
    status: 'In Progress',
    date: 'Today'
  }
];

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('ytmh_users')) || initialUsers;
  } catch {
    return initialUsers;
  }
}
function saveUsers(users) {
  localStorage.setItem('ytmh_users', JSON.stringify(users));
}
function whatsappUrl() {
  return `https://wa.me/91${SUPPORT}`;
}

function App() {
  const [page, setPage] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [users, setUsers] = useState(getUsers);
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ytmh_current')); } catch { return null; }
  });

  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo({top:0, behavior:'smooth'}); };

  const login = (user) => {
    setCurrentUser(user);
    localStorage.setItem('ytmh_current', JSON.stringify(user));
    go('dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ytmh_current');
    go('home');
  };

  const updateUser = (updated) => {
    const next = users.map(u => u.id === updated.id ? updated : u);
    setUsers(next);
    saveUsers(next);
    setCurrentUser(updated);
    localStorage.setItem('ytmh_current', JSON.stringify(updated));
  };

  return (
    <div className="app">
      <header className="nav">
        <button className="brand" onClick={() => go('home')}>
          <span className="brandIcon"><Youtube size={22}/></span>
          <span>YT <b>Monetize</b> Hub</span>
        </button>
        <button className="menuBtn" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X/> : <Menu/>}
        </button>
        <nav className={mobileOpen ? 'navLinks open' : 'navLinks'}>
          <button onClick={() => go('home')}>Home</button>
          <button onClick={() => go('how')}>How It Works</button>
          <button onClick={() => go('pricing')}>Pricing</button>
          <button onClick={() => go('faq')}>FAQ</button>
          {currentUser ? (
            <>
              <button onClick={() => go('dashboard')}><LayoutDashboard size={16}/> Dashboard</button>
              <button className="navLogin" onClick={logout}><LogOut size={16}/> Logout</button>
            </>
          ) : (
            <button className="navLogin" onClick={() => go('login')}><LogIn size={16}/> Login</button>
          )}
        </nav>
      </header>

      {page === 'home' && <Home go={go}/>}
      {page === 'how' && <How/>}
      {page === 'pricing' && <Pricing go={go}/>}
      {page === 'faq' && <FAQ/>}
      {page === 'login' && <Auth mode="login" onLogin={login} users={users} go={go}/>}
      {page === 'register' && <Auth mode="register" onLogin={login} users={users} setUsers={setUsers} go={go}/>}
      {page === 'dashboard' && currentUser && <Dashboard user={currentUser} updateUser={updateUser} go={go}/>}
      {page === 'admin' && <Admin users={users} setUsers={setUsers}/>}
      {page === 'support' && <Support/>}

      <footer className="footer">
        <div>
          <div className="brand footerBrand"><span className="brandIcon"><Youtube size={20}/></span> YT <b>Monetize</b> Hub</div>
          <p>Monetization assistance and eligibility support for creators.</p>
        </div>
        <div className="footerLinks">
          <button onClick={() => go('support')}>Contact Support</button>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
          <button onClick={() => go('faq')}>FAQ</button>
          <button onClick={() => go('admin')}>Admin Demo</button>
        </div>
        <p className="fine">© 2026 YT Monetize Hub. YouTube approval is subject to YouTube's requirements and review.</p>
      </footer>
    </div>
  );
}

function Home({go}) {
  return <main>
    <section className="hero">
      <div className="heroGlow"/>
      <div className="eyebrow"><Sparkles size={15}/> CREATOR MONETIZATION SUPPORT</div>
      <h1>Turn your channel into a <span>monetization-ready</span> creator business.</h1>
      <p className="heroText">Get structured guidance for YouTube monetization eligibility, channel review preparation, and creator support — all in one simple dashboard.</p>
      <div className="heroActions">
        <button className="primary" onClick={() => go('register')}>Get Started — ₹399 <ArrowRight size={18}/></button>
        <button className="secondary" onClick={() => go('how')}>How It Works</button>
      </div>
      <p className="disclaimer"><ShieldCheck size={15}/> No fake engagement. Approval is never guaranteed and remains subject to YouTube review.</p>
      <div className="metrics">
        <Metric icon={<Users/>} title="1K subscribers" text="Eligibility milestone" />
        <Metric icon={<Clock3/>} title="4K watch hours" text="Public watch-hour milestone" />
        <Metric icon={<PlayCircle/>} title="10M Shorts views" text="Alternative Shorts milestone" />
      </div>
    </section>

    <section className="section">
      <div className="sectionHead"><div><span className="eyebrow">WHY CREATORS CHOOSE US</span><h2>Everything in one place.</h2></div></div>
      <div className="cards three">
        <InfoCard icon={<LayoutDashboard/>} title="Creator Dashboard" text="Track your application, channel information, payment status, and support requests."/>
        <InfoCard icon={<ShieldCheck/>} title="Transparent Process" text="Clear steps and status updates instead of confusing promises."/>
        <InfoCard icon={<MessageCircle/>} title="Direct Support" text="Contact support quickly through WhatsApp or the support form."/>
      </div>
    </section>

    <section className="darkSection">
      <div className="darkInner">
        <div><span className="eyebrow">SIMPLE PRICING</span><h2>Creator assistance for <span>₹399</span></h2><p>One simple starting package. Real YouTube approval always depends on eligibility and YouTube's own review.</p></div>
        <button className="primary" onClick={() => go('register')}>Start Application <ArrowRight size={18}/></button>
      </div>
    </section>
  </main>
}

function Metric({icon,title,text}) {
  return <div className="metric"><div className="metricIcon">{icon}</div><div><b>{title}</b><small>{text}</small></div></div>
}
function InfoCard({icon,title,text}) {
  return <article className="infoCard"><div className="cardIcon">{icon}</div><h3>{title}</h3><p>{text}</p></article>
}

function How() {
  const steps = [
    ['01','Create Account','Register with your email and add your YouTube channel URL.'],
    ['02','Submit Details','Review your channel information and application details.'],
    ['03','Complete Payment','Pay the ₹399 service fee through the real payment gateway you connect later.'],
    ['04','Track Status','Use your dashboard to follow the application and contact support.']
  ];
  return <main className="page">
    <span className="eyebrow">HOW IT WORKS</span><h1>Four simple steps.</h1><p className="lead">A clean workflow for creators who want help preparing for monetization eligibility.</p>
    <div className="steps">{steps.map(s=><div className="step" key={s[0]}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div>
    <div className="notice"><ShieldCheck/><div><b>Important</b><p>We provide assistance only. We don't sell subscribers, watch hours, or Shorts views and don't promise approval.</p></div></div>
  </main>
}

function Pricing({go}) {
  return <main className="page narrow">
    <span className="eyebrow">PRICING</span><h1>One clear plan.</h1>
    <div className="priceCard">
      <div><span className="pill">CREATOR ASSISTANCE</span><h2>₹399</h2><p>One-time service fee</p></div>
      <ul><li><CheckCircle2/> Channel eligibility guidance</li><li><CheckCircle2/> Application preparation support</li><li><CheckCircle2/> Dashboard status tracking</li><li><CheckCircle2/> WhatsApp support</li></ul>
      <button className="primary full" onClick={() => go('register')}>Continue — ₹399 <ArrowRight size={18}/></button>
      <small>Payment integration is intentionally left as a safe placeholder until you connect your own verified payment account.</small>
    </div>
  </main>
}

function FAQ() {
  const q = [
    ['What is included in ₹399?','The starter service is positioned as monetization eligibility assistance, application preparation support, status tracking, and support.'],
    ['Is monetization guaranteed?','No. YouTube makes the final decision based on its current eligibility requirements and review.'],
    ['Do you provide subscribers or watch hours?','No. The site does not sell or promise artificial engagement.'],
    ['How do I submit my channel?','Create an account and add your YouTube channel URL in your dashboard.'],
  ];
  return <main className="page"><span className="eyebrow">FAQ</span><h1>Frequently asked questions.</h1><div className="faq">{q.map(([a,b])=><details key={a}><summary><HelpCircle size={18}/>{a}<span>+</span></summary><p>{b}</p></details>)}</div></main>
}

function Auth({mode,onLogin,users,setUsers,go}) {
  const register = mode === 'register';
  const [form,setForm] = useState({name:'',email:'',password:'',channel:''});
  const [error,setError] = useState('');
  const submit = e => {
    e.preventDefault(); setError('');
    if (!form.email || !form.password || (register && (!form.name || !form.channel))) return setError('Please fill all required fields.');
    if (register && !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(form.channel)) return setError('Please enter a valid YouTube channel URL.');
    if (register) {
      const exists = users.find(u=>u.email.toLowerCase()===form.email.toLowerCase());
      if (exists) return setError('An account with this email already exists.');
      const user={id:Date.now(),name:form.name,email:form.email,channel:form.channel,payment:'Unpaid',status:'Not Started',date:new Date().toLocaleDateString('en-IN')};
      const next=[...users,user]; setUsers(next); saveUsers(next); onLogin(user);
    } else {
      const found=users.find(u=>u.email.toLowerCase()===form.email.toLowerCase());
      if (!found) return setError('Demo mode: register first, then login.');
      onLogin(found);
    }
  };
  return <main className="authPage"><div className="authCard"><div className="authIcon">{register?<UserPlus/>:<LogIn/>}</div><span className="eyebrow">{register?'CREATE ACCOUNT':'WELCOME BACK'}</span><h1>{register?'Start your application':'Sign in to your dashboard'}</h1><p>{register?'Add your channel link so your application can be tracked.':'Access your creator dashboard.'}</p>
    <form onSubmit={submit}>
      {register&&<label>Full Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>}
      <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••"/></label>
      {register&&<label>YouTube Channel Link<input value={form.channel} onChange={e=>setForm({...form,channel:e.target.value})} placeholder="https://youtube.com/@yourchannel"/></label>}
      {error&&<div className="error">{error}</div>}
      <button className="primary full">{register?'Create Account':'Login'} <ArrowRight size={18}/></button>
    </form>
    <button className="textBtn" onClick={()=>go(register?'login':'register')}>{register?'Already have an account? Login':'New here? Create an account'}</button>
  </div></main>
}

function Dashboard({user,updateUser,go}) {
  const [channel,setChannel]=useState(user.channel||'');
  const [saved,setSaved]=useState(false);
  const save = e => { e.preventDefault(); const updated={...user,channel}; updateUser(updated); setSaved(true); setTimeout(()=>setSaved(false),1500); };
  const progress = user.payment==='Paid' ? 50 : 10;
  return <main className="page dashboard"><div className="dashTop"><div><span className="eyebrow">CREATOR DASHBOARD</span><h1>Welcome, {user.name || 'Creator'}.</h1></div><button className="secondary" onClick={()=>go('support')}><MessageCircle size={17}/> Contact Support</button></div>
    <div className="dashboardGrid">
      <section className="panel"><div className="panelHead"><div><h3>Application status</h3><p>Track your current request.</p></div><span className={`status ${user.status.replaceAll(' ','-').toLowerCase()}`}>{user.status}</span></div>
        <div className="progress"><div style={{width:`${progress}%`}}/></div><small>{progress}% complete</small>
        <div className="stats"><div><Users/><b>1K</b><span>Subscribers milestone</span></div><div><Clock3/><b>4K</b><span>Watch hours milestone</span></div><div><PlayCircle/><b>10M</b><span>Shorts views milestone</span></div></div>
      </section>
      <section className="panel"><div className="panelHead"><div><h3>Channel details</h3><p>Keep your channel URL updated.</p></div><Link2/></div>
        <form onSubmit={save}><label>YouTube Channel Link<input value={channel} onChange={e=>setChannel(e.target.value)} placeholder="https://youtube.com/@channel"/></label><button className="primary">{saved?'Saved ✓':'Save Channel Link'}</button></form>
      </section>
      <section className="panel"><div className="panelHead"><div><h3>Payment</h3><p>Service fee</p></div><CreditCard/></div><div className="paymentRow"><b>₹399</b><span className={user.payment==='Paid'?'paid':''}>{user.payment}</span></div><button className="primary full" onClick={()=>alert('Payment gateway placeholder. Connect Razorpay/another verified gateway before accepting payments.')}>{user.payment==='Paid'?'Payment Complete':'Pay ₹399'}</button></section>
    </div>
  </main>
}

function Admin({users,setUsers}) {
  const [search,setSearch]=useState('');
  const [refresh,setRefresh]=useState(0);
  const filtered=useMemo(()=>users.filter(u=>(u.name+' '+u.email+' '+u.channel).toLowerCase().includes(search.toLowerCase())),[users,search,refresh]);
  const changeStatus=(id,status)=>{const next=users.map(u=>u.id===id?{...u,status}:u);setUsers(next);saveUsers(next)};
  return <main className="page"><div className="dashTop"><div><span className="eyebrow">ADMIN PANEL — DEMO</span><h1>Applications.</h1></div><button className="secondary" onClick={()=>setRefresh(refresh+1)}><RefreshCw size={16}/> Refresh</button></div>
    <div className="adminBar"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, email or channel..."/></div>
    <div className="tableWrap"><table><thead><tr><th>Creator</th><th>Channel</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead><tbody>{filtered.map(u=><tr key={u.id}><td><b>{u.name}</b><small>{u.email}</small></td><td><a href={u.channel} target="_blank" rel="noreferrer">{u.channel}</a></td><td>{u.payment}</td><td><span className="status">{u.status}</span></td><td><select value={u.status} onChange={e=>changeStatus(u.id,e.target.value)}><option>Not Started</option><option>In Progress</option><option>Approved</option><option>Rejected</option></select></td></tr>)}</tbody></table></div>
    <div className="notice"><ShieldCheck/><div><b>Demo admin only</b><p>This admin screen uses local browser storage. It is not secure for production. Add real authentication, database rules, and server-side authorization before launch.</p></div></div>
  </main>
}

function Support() {
  const [sent,setSent]=useState(false);
  return <main className="page narrow"><span className="eyebrow">CONTACT SUPPORT</span><h1>We're here to help.</h1><p className="lead">Send a message or contact us directly on WhatsApp.</p>
    <div className="supportGrid"><a className="whatsapp" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle/><div><b>WhatsApp Support</b><small>Chat on +91 {SUPPORT}</small></div><ArrowRight/></a>
    <form className="supportForm" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Name<input placeholder="Your name" required/></label><label>Email<input type="email" placeholder="you@example.com" required/></label><label>Message<textarea placeholder="How can we help?" required/></label><button className="primary full">{sent?'Message Sent ✓':'Send Message'}</button></form></div>
  </main>
}

createRoot(document.getElementById('root')).render(<App />);
