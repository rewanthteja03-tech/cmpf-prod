export function verificationSteps(user){
 const status=user.verification?.status;
 const accepted=['awaiting_physical','physical_scheduled','verified'].includes(status);
 const booked=['physical_scheduled','verified'].includes(status);
 const a=!!user.kyc_status?.aadhaar,b=!!user.kyc_status?.bank;
 return [
  {id:'review',label:'Initial review',done:accepted,enabled:status==='pending_review'||status==='rejected'||status==='verified'},
  {id:'appointment',label:'Physical appointment',done:booked,enabled:accepted},
  {id:'aadhaar',label:'Identity verification',done:a,enabled:accepted},
  {id:'bank',label:'Bank verification',done:b,enabled:accepted},
  {id:'final',label:'Final physical approval',done:status==='verified',enabled:status==='physical_scheduled'||status==='verified'},
 ];
}
export function nextVerificationStep(user){
 const status=user.verification?.status;
 if(status==='pending_review'||status==='rejected')return 'review';
 if(status==='verified')return '';
 if(status==='awaiting_physical')return 'appointment';
 if(!user.kyc_status?.aadhaar)return 'aadhaar';
 if(!user.kyc_status?.bank)return 'bank';
 return 'final';
}
