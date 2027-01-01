export const roles={master_admin:'Master Admin',admin:'Admin',donor:'Donor',citizen:'Citizen',volunteer:'Volunteer'};
export const states={pending_review:'Pending review',awaiting_physical:'Awaiting physical verification',physical_scheduled:'Physical verification scheduled',verified:'Verified',rejected:'Rejected'};
export const blank={name:'',email:'',phone:'',city:'',address:'',occupation:'',motivation:''};
export const fields=[['name','Full name'],['email','Email address'],['phone','Phone number'],['city','City / district'],['address','Address'],['occupation','Occupation'],['motivation','Reason for volunteering']];
export const fmt=x=>x?new Date(x).toLocaleString():'—';
export const staff=u=>['admin','master_admin'].includes(u?.role);
