import React,{useEffect,useRef,useState} from 'react';
import {api} from '../api';

// The query is independent of the saved address, so typing cannot silently
// change an existing booking. Only choosing a result updates the venue.
export default function VenueSearch({onSelect,onLocatingChange,venueLabel="verification venue"}) {
 const [query,setQuery]=useState(''),[request,setRequest]=useState(null),[results,setResults]=useState([]),[status,setStatus]=useState('idle'),[error,setError]=useState('');
 const [locating,setLocating]=useState(false),[accuracy,setAccuracy]=useState(null);
 const mounted=useRef(false),gpsBusy=useRef(false);
 useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;if(gpsBusy.current)onLocatingChange?.(false);};},[]);
 function start(value,immediate=false){
  if(gpsBusy.current)return;setAccuracy(null);
  setQuery(value);setResults([]);setError('');
  const q=value.trim();setStatus(q.length>=3?'waiting':'idle');
  setRequest(q.length>=3?{q,immediate}:null);
 }
 useEffect(()=>{
  if(!request)return;
  let cancelled=false,timer;
  async function search(retry=true){
   setStatus('loading');
   try{
    const rows=await api('/manage/venue-search?q='+encodeURIComponent(request.q));
    if(!cancelled){setResults(Array.isArray(rows)?rows:[]);setStatus('done');}
   }catch(e){
    if(cancelled)return;
    if(retry&&e.message.includes('search is busy')){timer=window.setTimeout(()=>search(false),1300);return;}
    setError(e.message);setStatus('error');
   }
  }
  timer=window.setTimeout(()=>search(),request.immediate?0:1200);
  return ()=>{cancelled=true;window.clearTimeout(timer);};
 },[request]);
 function select(row){if(gpsBusy.current)return;setAccuracy(null);setRequest(null);setQuery(row.address);setResults([]);setStatus('selected');setError('');onSelect(row);}
 function useCurrentLocation(){
  if(gpsBusy.current)return;
  setError('');setAccuracy(null);
  if(!window.isSecureContext){setError('Current location requires HTTPS or localhost.');return;}
  if(!navigator.geolocation){setError('This browser does not support GPS location.');return;}
  gpsBusy.current=true;setLocating(true);onLocatingChange?.(true);setRequest(null);setResults([]);setStatus('idle');
  const finish=()=>{gpsBusy.current=false;if(mounted.current){setLocating(false);onLocatingChange?.(false);}};
  navigator.geolocation.getCurrentPosition(async position=>{
   if(!mounted.current){finish();return;}
   const {latitude,longitude,accuracy:meters}=position.coords;
   let address='',warning='';
   try{
    const lookup=()=>api('/manage/venue-reverse','POST',{latitude,longitude});
    let result;
    try{result=await lookup();}catch(e){if(!e.message.includes('search is busy'))throw e;await new Promise(resolve=>window.setTimeout(resolve,1300));if(!mounted.current)return;result=await lookup();}
    address=typeof result?.address==='string'?result.address:'';
    if(!address)warning='GPS coordinates captured, but no mapped address was found. Enter the venue address manually.';
   }catch(e){warning='GPS coordinates captured, but address lookup failed. Enter the venue address manually. '+e.message;}
   finally{
    if(mounted.current){setQuery(address||`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);setAccuracy(Number.isFinite(meters)?meters:null);setStatus('gps');setError(warning);onSelect({address,latitude,longitude});}
    finish();
   }
  },e=>{if(mounted.current)setError(e.code===1?'Location permission was denied. Allow location access in your browser and try again.':e.code===3?'Location request timed out. Try again or enter coordinates manually.':'Unable to determine your current location. Try again or enter coordinates manually.');finish();},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
 }
 return <div className="wide venue-search">
  <label>Search {venueLabel} (OpenStreetMap)
   <input disabled={locating} value={query} onChange={e=>start(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();start(query,true);}}} placeholder="e.g. ECIL, Hyderabad" maxLength={160} autoComplete="off"/>
  </label>
  <button type="button" className="outline" disabled={locating||query.trim().length<3||status==='loading'} onClick={()=>start(query,true)}>Search location</button>
  <button type="button" className="outline" disabled={locating} onClick={useCurrentLocation}>{locating?'Fetching current location…':'Use current location'}</button>
  <p className="muted">Use this only when you are at the {venueLabel}. Your browser will request permission; coordinates are sent to the configured map service to look up the address.</p>
  <div aria-live="polite">
   {status==='gps'&&<p>GPS coordinates captured{accuracy!==null?` (estimated accuracy ±${Math.round(accuracy)} m)`:null}. Check the venue address and pin before saving.</p>}
   {status==='waiting'&&<p className="muted">Finding suggestions…</p>}
   {status==='loading'&&<p className="muted">Searching locations…</p>}
   {status==='done'&&!results.length&&<p className="muted">No matching venues. Add a city or district to the search, or enter the address and coordinates manually.</p>}
   {error&&<p role="alert">{error}</p>}
   {status==='selected'&&<p>Location selected. Check the full address and coordinates below before saving.</p>}
  </div>
  {results.length>0&&<div aria-label="Suggested locations">{results.map((r,i)=><button key={`${r.latitude}-${r.longitude}-${i}`} type="button" className="outline venue-result" onClick={()=>select(r)}><strong>{r.address}</strong><br/><small>{r.latitude.toFixed(6)}, {r.longitude.toFixed(6)}</small></button>)}</div>}
  <p className="muted">Suggestions appear automatically after typing at least 3 characters. Search public venues only; do not enter private volunteer information. Select a result or enter the venue manually below. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a> · <a href="https://github.com/komoot/photon" target="_blank" rel="noreferrer">Photon</a></p>
 </div>;
}
