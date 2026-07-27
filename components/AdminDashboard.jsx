'use client';
import { useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

const labels = { customers: 'Customers', quotations: 'Quotations', projects: 'Projects', messages: 'Messages' };
function value(v){ return v === null || v === undefined || v === '' ? '—' : String(v); }
function date(v){ return v ? new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(new Date(v)) : '—'; }

export default function AdminDashboard({ locale, userEmail, initial }) {
  const [tab,setTab]=useState('quotations');
  async function signOut(){ const s=createSupabaseBrowserClient(); if(s) await s.auth.signOut(); window.location.href=`/${locale}/admin/login`; }
  const rows=initial[tab] || [];
  return <main className="dashboard">
    <header><div><span className="eyebrow">CUSTOMER SYSTEM V9.3</span><h1>Admin Dashboard</h1><p>Signed in as {userEmail}</p></div><div className="adminActions"><button className="button secondary" onClick={()=>window.location.reload()}>Refresh</button><button className="button primary" onClick={signOut}>Sign out</button></div></header>
    <section className="statGrid">
      {Object.entries(labels).map(([key,label])=><button key={key} onClick={()=>setTab(key)} className={`statCard ${tab===key?'active':''}`}><strong>{initial[key]?.length || 0}</strong><span>{label}</span></button>)}
    </section>
    <section><div className="adminTabs">{Object.entries(labels).map(([key,label])=><button key={key} onClick={()=>setTab(key)} className={tab===key?'active':''}>{label}</button>)}</div>
      <div className="tableWrap"><table><thead><tr>{tab==='customers'&&<><th>Name</th><th>Business</th><th>Contact</th><th>Status</th><th>Created</th></>}{tab==='quotations'&&<><th>Customer</th><th>Service</th><th>Budget</th><th>Requirements</th><th>Status</th><th>Created</th></>}{tab==='projects'&&<><th>Project</th><th>Customer</th><th>Status</th><th>Dates</th><th>Created</th></>}{tab==='messages'&&<><th>Sender</th><th>Subject</th><th>Message</th><th>Status</th><th>Created</th></>}</tr></thead>
      <tbody>{rows.length===0?<tr><td colSpan="6">No records yet.</td></tr>:rows.map(r=><tr key={r.id}>
        {tab==='customers'&&<><td><strong>{value(r.name)}</strong></td><td>{value(r.business_name)}</td><td>{value(r.email)}<br/>{value(r.phone)}</td><td><span className="statusPill">{value(r.status)}</span></td><td>{date(r.created_at)}</td></>}
        {tab==='quotations'&&<><td>{value(r.customers?.name)}<br/><small>{value(r.customers?.email)}</small></td><td>{value(r.service)}</td><td>{value(r.budget_range)}</td><td className="longCell">{value(r.requirements)}</td><td><span className="statusPill">{value(r.status)}</span></td><td>{date(r.created_at)}</td></>}
        {tab==='projects'&&<><td><strong>{value(r.name)}</strong><br/><small>{value(r.description)}</small></td><td>{value(r.customers?.name)}</td><td><span className="statusPill">{value(r.status)}</span></td><td>{value(r.start_date)} → {value(r.due_date)}</td><td>{date(r.created_at)}</td></>}
        {tab==='messages'&&<><td>{value(r.name)}<br/><small>{value(r.email)}</small></td><td>{value(r.subject)}</td><td className="longCell">{value(r.message)}</td><td><span className="statusPill">{value(r.status)}</span></td><td>{date(r.created_at)}</td></>}
      </tr>)}</tbody></table></div>
    </section><p><a href={`/${locale}`}>← View public website</a></p>
  </main>;
}
