import React,{useEffect,useState} from 'react';
import {api} from '../api';
import {roles,states,fmt} from '../shared';
import {Notice} from '../components/Common';

const labels={volunteer_role_access_updated:'Volunteer designation and work access updated',master_admin_bootstrapped:'Master Admin initialized',account_created:'Account registered / created',account_updated:'Account updated',profile_updated:'Profile updated',account_deleted:'Account deleted',account_activated:'Account activated',account_deactivated:'Account deactivated',otp_login:'OTP sign-in successful',otp_requested:'OTP sent / generated',otp_delivery_failed:'OTP delivery failed',otp_verification_failed:'OTP verification failed',logout:'Sign-out requested',volunteer_accept_review:'Volunteer review accepted',volunteer_reject_review:'Volunteer review rejected',volunteer_schedule:'Physical verification scheduled',volunteer_pass:'Physical verification passed',volunteer_fail:'Physical verification failed',volunteer_reopen:'Volunteer application reopened',file_uploaded:'File uploaded',file_downloaded:'File downloaded',file_deleted:'File deleted'};
const nameAction=a=>labels[a]||String(a||'').replaceAll('_',' ');
const roleName=r=>roles[r]||(r==='public'?'Public / unauthenticated':r)||'—';
const initial={q:'',role:'',action:'',from:'',to:''};
const midnight=(value,next=false)=>{const [y,m,d]=value.split('-').map(Number);return new Date(y,m-1,d+(next?1:0)).toISOString()};
export default function ActivityPage(){
 const [draft,setDraft]=useState(initial),[filters,setFilters]=useState(initial),[page,setPage]=useState(1),[size,setSize]=useState(25),[revision,setRevision]=useState(0);
 const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[formError,setFormError]=useState('');
 useEffect(()=>{
  let active=true;setLoading(true);setError('');setData(null);
  const params=new URLSearchParams({page:String(page),page_size:String(size)});
  for(const k of ['q','role','action'])if(filters[k])params.set(k,filters[k]);
  if(filters.from)params.set('start',midnight(filters.from));
  if(filters.to)params.set('end',midnight(filters.to,true));
  api('/manage/activity?'+params.toString()).then(result=>{if(active)setData(result)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});
  return()=>{active=false};
 },[filters,page,size,revision]);
 const change=(k,v)=>setDraft(old=>({...old,[k]:v}));
 const apply=e=>{e.preventDefault();if(draft.from&&draft.to&&draft.from>draft.to){setFormError('End date must not be before start date.');return}setFormError('');setPage(1);setFilters({...draft,q:draft.q.trim()})};
 const reset=()=>{setDraft(initial);setFilters({...initial});setFormError('');setPage(1)};
 const items=data?.items||[], total=data?.total||0, pages=Math.max(1,Math.ceil(total/size));
 return <>
  <div className="heading"><div><span className="eyebrow">CMPF monitoring</span><h1>Activity</h1><p className="muted">Review application events and administrative actions, newest first.</p></div><button className="outline" disabled={loading} onClick={()=>setRevision(n=>n+1)}>Refresh activity</button></div>
  <Notice error={formError||error}/>
  <section className="panel"><h2>Filter activity</h2>
   <form onSubmit={apply}><div className="formgrid">
    <label className="wide">Search by name, action or reference<input value={draft.q} maxLength={150} placeholder="Search activity…" onChange={e=>change('q',e.target.value)}/></label>
    <label>Account / actor role<select value={draft.role} onChange={e=>change('role',e.target.value)}><option value="">All visible roles</option>{Object.entries({...roles,location:'Location directory',work:'Work management',public:'Public / unauthenticated'}).map(([key,label])=><option value={key} key={key}>{label}</option>)}</select></label>
    <label>Activity type<select value={draft.action} onChange={e=>change('action',e.target.value)}><option value="">All activities</option>{[...new Set([...Object.keys(labels),...(data?.actions||[]),draft.action].filter(Boolean))].sort((a,b)=>nameAction(a).localeCompare(nameAction(b))).map(a=><option key={a} value={a}>{nameAction(a)}</option>)}</select></label>
    <label>From date<input type="date" value={draft.from} max={draft.to||undefined} onChange={e=>change('from',e.target.value)}/></label>
    <label>To date (inclusive)<input type="date" value={draft.to} min={draft.from||undefined} onChange={e=>change('to',e.target.value)}/></label>
   </div><div className="actions" style={{marginTop:16}}><button type="submit">Apply filters</button><button className="outline" type="button" onClick={reset}>Clear filters</button></div></form>
  </section>
  <section className="panel" aria-busy={loading}>
   <div className="heading"><div><h2>Activity history</h2><p className="muted" aria-live="polite">{loading?'Loading events…':error?'Unable to load activity':`${total} matching ${total===1?'event':'events'}`}</p></div><label>Rows per page<select value={size} onChange={e=>{setSize(Number(e.target.value));setPage(1)}}>{[25,50,100].map(n=><option key={n}>{n}</option>)}</select></label></div>
   {!loading&&!error&&<><div className="tablewrap"><table><thead><tr><th>Time</th><th>Performed by</th><th>Activity</th><th>Related account</th><th>Details</th></tr></thead><tbody>{items.map(x=><tr key={x.id}><td>{fmt(x.created_at)}</td><td><strong>{x.actor_name||roleName(x.actor_role)}</strong>{x.actor_name&&<small>{roleName(x.actor_role)}</small>}</td><td>{nameAction(x.action)}</td><td><strong>{x.target_name||roleName(x.target_role)}</strong>{x.target_name&&<small>{roleName(x.target_role)}</small>}</td><td><details><summary>View details</summary><small>Event ID: {x.id}</small>{x.actor_id&&<small>Actor ID: {x.actor_id}</small>}<small>Account ID: {x.target_id||'—'}</small>{x.detail&&<small>Reference / status: {states[x.detail]||String(x.detail)}</small>}</details></td></tr>)}</tbody></table>{!items.length&&<p className="empty">No matching activity records.</p>}</div>
   <div className="heading" style={{marginTop:16,marginBottom:0}}><span className="muted">Page {page} of {pages}</span><div className="actions"><button className="outline" disabled={page<=1} onClick={()=>setPage(n=>n-1)}>Previous</button><button className="outline" disabled={page>=pages} onClick={()=>setPage(n=>n+1)}>Next</button></div></div></>}
  </section><p className="muted">Times are shown in your browser’s local timezone. Activity records are read-only and do not contain OTP codes or tokens.</p>
 </>;
}
