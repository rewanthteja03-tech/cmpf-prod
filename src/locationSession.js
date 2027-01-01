// Session-scoped consent flags only. GPS coordinates are never stored here.
const prefix='cmpf:gps-intent:';
export function locationKey(userId,kind,requestId=''){
 return prefix+[userId,kind,requestId].map(v=>encodeURIComponent(String(v))).join(':');
}
export function locationRequested(key,storage=sessionStorage){
 try{return storage.getItem(key)==='on'}catch{return false}
}
export function saveLocationIntent(key,on,storage=sessionStorage){
 try{if(on)storage.setItem(key,'on');else storage.removeItem(key)}catch{/* Location still works without session storage. */}
}
export function clearLocationSession(storage=sessionStorage){
 try{for(let i=storage.length-1;i>=0;i--){const key=storage.key(i);if(key?.startsWith(prefix))storage.removeItem(key)}}catch{/* Storage unavailable. */}
}
