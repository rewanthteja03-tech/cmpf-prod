import React,{useState} from 'react';
import {api} from '../api';
import {Badge,Notice} from './Common';
import {fmt,states} from '../shared';
import {verificationSteps,nextVerificationStep} from '../verificationSteps';
import VerificationForm from './VerificationForm';
import VolunteerKyc from './VolunteerKyc';
import AppointmentDetails from './AppointmentDetails';

function FinalApproval({user,onDone,onOpen}){
 const [confirmed,setConfirmed]=useState(false),[notes,setNotes]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const ready=!!user.kyc_status?.aadhaar&&!!user.kyc_status?.bank;
 const early=Date.parse(user.verification.scheduled_at)>Date.now();
 async function submit(action){
  if(busy||!user.active||!notes.trim()||action==='pass'&&(!confirmed||!ready))return;
  if(action==='fail'&&!window.confirm('Mark physical verification as failed?'))return;
  setBusy(true);setError('');
  try{await onDone(await api('/manage/verification/'+encodeURIComponent(user.id),'POST',{action,notes,physical_confirmed:action==='pass'&&confirmed}));}
  catch(e){setError(e.message)}finally{setBusy(false)}
 }
 if(user.verification.status==='verified')return <div className="notice success">Physical verification completed. Volunteer dashboard access is enabled.</div>;
 return <div>
  <p className="muted">Recording identity and bank information is not the final approval. Complete this step after meeting the volunteer in person.</p>
  <div className="verification-checks"><span>Identity: <strong>{user.kyc_status?.aadhaar?'Completed':'Pending'}</strong></span><span>Bank: <strong>{user.kyc_status?.bank?'Completed':'Pending'}</strong></span></div>
  {!ready&&<div className="notice">Complete the missing checks first. <div className="actions">{!user.kyc_status?.aadhaar&&<button type="button" className="outline" onClick={()=>onOpen('aadhaar')}>Open identity form</button>}{!user.kyc_status?.bank&&<button type="button" className="outline" onClick={()=>onOpen('bank')}>Open bank form</button>}</div></div>}
  <AppointmentDetails appointment={user.verification}/>
  {early&&<p className="notice">The scheduled time is in the future. Approve early only if the volunteer has actually attended and completed the in-person check.</p>}
  {!user.active&&<p className="notice error">Activate this account before approval.</p>}
  <Notice error={error}/>
  <form onSubmit={e=>{e.preventDefault();submit('pass')}}>
   <label>Physical verification notes<textarea required maxLength={1500} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Record the outcome of the in-person check. Do not include sensitive identity numbers."/></label>
   <label className="check"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I met the volunteer in person, completed the physical checks and confirm that verification has passed.</label>
   <div className="actions verification-final-actions"><button disabled={busy||!user.active||!ready||!confirmed||!notes.trim()}>{busy?'Saving…':'Complete verification & unlock access'}</button><button type="button" className="danger" disabled={busy||!user.active||!notes.trim()||early} onClick={()=>submit('fail')}>Mark verification failed</button></div>
  </form>
 </div>
}
export default function VerificationWorkspace({user,onUpdate,onReload,onMessage}){
 const [open,setOpen]=useState(()=>nextVerificationStep(user));
 const steps=verificationSteps(user),status=user.verification.status;
 async function updated(next){onUpdate(next);onMessage(next.verification.status==='verified'?'Physical verification completed. Volunteer access is now unlocked.':'Verification updated successfully.');setOpen(nextVerificationStep(next));}
 async function checked(kind,saved){const next=await onReload();onMessage(saved?'Verification check saved.':'Verification check cleared.');setOpen(saved?nextVerificationStep(next):kind);}
 return <section className="panel verification-workspace">
  <div className="heading"><div><h2>Volunteer verification</h2><p className="muted">Complete each stage in order. Only one section is open at a time. Save changes before switching sections.</p></div><Badge status={status}/></div>
  <div className="verification-progress"><span>{steps.filter(s=>s.done).length} of {steps.length} stages completed</span><progress max={steps.length} value={steps.filter(s=>s.done).length}/></div>
  {status==='verified'&&<p className="notice success">Verified — all volunteer pages are unlocked.</p>}
  {steps.map((step,i)=>{const expanded=open===step.id;return <section className={'verification-section'+(expanded?' expanded':'')} key={step.id}>
   <button type="button" className="verification-toggle" aria-expanded={expanded} aria-controls={'verification-'+step.id} disabled={!step.enabled} onClick={()=>setOpen(expanded?'':step.id)}><span className={'verification-index'+(step.done?' done':'')}>{step.done?'✓':i+1}</span><span className="verification-label">{step.label}<small>{step.done?'Completed':step.enabled?'Ready / pending':'Complete previous requirements'}</small></span><span aria-hidden="true">{expanded?'−':'+'}</span></button>
   {expanded&&step.enabled&&<div id={'verification-'+step.id} className="verification-section-body">
    {step.id==='review'&&<VerificationForm key={user.id+status} user={user} onDone={updated} mode="review"/>}
    {step.id==='appointment'&&(status==='verified'?<AppointmentDetails appointment={user.verification}/>:<VerificationForm key={user.id+user.verification.updated_at} user={user} onDone={updated} mode="appointment"/>)}
    {['aadhaar','bank'].includes(step.id)&&<VolunteerKyc key={step.id+user.id} kind={step.id} user={user} onDone={checked}/>}
    {step.id==='final'&&<FinalApproval user={user} onDone={updated} onOpen={setOpen}/>}
   </div>}
  </section>})}
  <details className="verification-history"><summary>Verification history ({user.verification.history?.length||0})</summary>{[...(user.verification.history||[])].reverse().map((h,i)=><div className="history" key={i}><strong>{states[h.from]} → {states[h.to]}</strong><small>{fmt(h.at)} · Admin ID: {h.by}</small><p>{h.notes||'No notes'}</p>{h.appointment?.scheduled_at&&<p>{fmt(h.appointment.scheduled_at)} · {h.appointment.location} · Slot {h.appointment.slot_number??'—'}</p>}</div>)}</details>
 </section>
}
