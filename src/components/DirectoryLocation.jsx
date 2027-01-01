import React,{useState,useEffect} from 'react';
import {api} from '../api';
import {Notice} from './Common';
const levels=['state','mandal','area','group'];
const labels=['State','Mandal','Area','Group / Colony'];
export function DirectoryLocationFields({value,onChange}){
 const [nodes,setNodes]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;api('/location-directory/options').then(d=>{if(active)setNodes(d.locations)}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[]);
 const path={};let id=value;while(id&&nodes){const n=nodes.find(n=>n.id===id);if(!n||path[n.level])break;path[n.level]=n.id;id=n.parent_id}
 if(!nodes)return <><Notice error={error}/><p className="muted">{error?'Directory unavailable.':'Loading locations…'}</p></>;
 if(!nodes.length)return <p className="muted">No locations configured yet. Contact an administrator.</p>;
 return <div className="formgrid">{levels.map((level,i)=>{const parent=i?path[levels[i-1]]:null;const choices=nodes.filter(n=>n.level===level&&n.parent_id===parent).sort((a,b)=>a.name.localeCompare(b.name));return <label key={level}>{labels[i]}<select value={path[level]||''} disabled={i>0&&!parent} onChange={e=>onChange(e.target.value||parent||'')}><option value="">{i?'No '+labels[i].toLowerCase()+' selected':'Select state'}</option>{choices.map(n=><option key={n.id} value={n.id}>{n.name}</option>)}</select></label>})}</div>
}
export function MemberDirectoryLocation({user,onUpdate}){
 const [data,setData]=useState(null),[selected,setSelected]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState('');
 useEffect(()=>{let active=true;api('/member/location-directory').then(d=>{if(active){setData(d);setSelected(d.request?.status==='pending'?d.request.location_id:d.assignment?.location_id||'')}}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[user.id,user.updated_at]);
 async function save(e){e.preventDefault();setBusy(true);setError('');setSuccess('');try{const d=await api('/member/location-directory','PUT',{location_id:selected});setData(d);if(onUpdate)onUpdate(await api('/auth/me'));else window.dispatchEvent(new Event('cmpf-refresh-verification'));setSuccess(user.role==='volunteer'?'Location request submitted for admin approval.':'Directory location saved.')}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <section className="panel"><h2>My directory location</h2><p className="muted">Choose a state, mandal, area or colony. This is separate from your residential address and GPS coordinates.{user.role==='volunteer'?' An administrator must approve your service territory and designation. Your existing assignment remains active until approval.':''}</p><Notice error={error} success={success}/><p><strong>Current location:</strong> {data?.assignment?.path||'Not assigned'}</p>{data?.request&&<div className="notice"><strong>{data.request.status.toUpperCase()}</strong> — {data.request.path}{data.request.notes&&<p>Admin notes: {data.request.notes}</p>}</div>}<form onSubmit={save}><DirectoryLocationFields value={selected} onChange={setSelected}/><button disabled={busy||!data||!selected||selected===data.assignment?.location_id||(data.request?.status==='pending'&&selected===data.request.location_id)}>{busy?'Saving…':user.role==='volunteer'?'Request location approval':'Save directory location'}</button></form></section>
}
