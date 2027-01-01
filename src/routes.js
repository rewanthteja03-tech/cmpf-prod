import {canViewTeam} from './volunteerRoles.js';
export const roleRoot=role=>'/'+role.replaceAll('_','-');
const staff=role=>role==='admin'||role==='master_admin';
const segments={overview:'dashboard',admin:'admins',donor:'donors',citizen:'citizens',volunteer:'volunteers',verification:'verification',audit:'audit-logs',activity:'activity',locations:'location-requests',locationDirectory:'location-directory',myTerritory:'my-assigned-location',reschedules:'reschedule-requests',media:'files',profile:'profile',status:'verification-status',volunteerRoles:'volunteer-roles',team:'managed-volunteers',help:'help',citizenVerification:'citizen-verification',helpSettings:'help-settings',complaints:'complaints',complaintSettings:'complaint-settings',protests:'protests',camps:'camps',citizenLocation:'location',chat:'chat',chatModeration:'chat-moderation',work:'work',workPermissions:'work-permissions',donation:'donation',donationSettings:'donation-settings',sponsorships:'sponsorships'};
export const workspacePath=(role,page)=>roleRoot(role)+'/'+(segments[page]||'dashboard');
export const verificationRequired=user=>user?.role==='volunteer'&&user?.verification?.status!=='verified';
export const citizenFeatures=user=>user?.role==='citizen'||(user?.role==='donor'&&user?.citizen_features_enabled===true);
export const citizenLocationRequired=user=>user?.role==='citizen'&&!(user.community_location?.consent===true&&user.community_location?.address&&Number.isFinite(user.community_location?.latitude)&&Number.isFinite(user.community_location?.longitude));
export const homePath=user=>workspacePath(user.role,verificationRequired(user)?'status':citizenLocationRequired(user)?'citizenLocation':'overview');
export function workspaceLinks(role,user={role}){if(verificationRequired(user))return [['status','Verification status']];return [['overview','Dashboard'],...(staff(role)?[...(role==='master_admin'?[['admin','Admins']]:[]),['donor','Donors'],['donation','Donation management'],['donationSettings','Donation payment settings'],['sponsorships','Sponsorships & activities'],['citizen','Citizens'],['volunteer','Volunteers'],['volunteerRoles','Volunteer roles & access'],['locationDirectory','Location directory'],['work','Work management'],['workPermissions','Work allocation permissions'],['verification','Verification queue'],['locations','Location requests'],['reschedules','Reschedule requests'],['activity','Activity'],['citizenVerification','Citizen verification'],['help','Help dispatch'],['helpSettings','Help settings'],['complaints','Safety complaints'],['complaintSettings','Complaint escalation']]:[]),...(role==='donor'?[['donation','Donations'],['sponsorships','Sponsorships']]:[]),...(role==='volunteer'?[['sponsorships','Sponsored activities'],['status','Verification status'],['myTerritory','My assigned location'],['work','Work management'],['help','Help requests'],...(user.complaintReview?[['complaints','Safety complaints']]:[]),...(canViewTeam(user)?[['team','Managed volunteers']]:[])]:[]),...(citizenFeatures(user)?[['citizenLocation','Location address'],['citizenVerification','Digital verification'],['help','Help requests'],['complaints','Safety complaints']]:[]),['protests','Protests & live updates'],...((citizenFeatures(user)||['volunteer','admin','master_admin'].includes(role))?[['camps','Camps & activities']]:[]),['chat','Chat'],...(staff(role)?[['chatModeration','Chat moderation']]:[]),['media','My files'],['profile','My profile']]}

/**
 * Organizes the flat workspaceLinks list into logical sidebar navigation groups
 * without altering the underlying workspaceLinks contract.
 */
export function groupWorkspaceLinks(role,user={role}){
 const links=workspaceLinks(role,user);
 if(links.length<=1)return [{id:'main',label:'',items:links}];
 const byId=Object.fromEntries(links);
 const pick=(ids)=>ids.filter(id=>id in byId).map(id=>[id,byId[id]]);
 const isStaff=staff(role);
 const sections=[
  {id:'overview',label:'',items:pick(['overview'])},
  {id:'operations',label:'Support & Operations',items:pick(['help','work','myTerritory','team','complaints'])},
  {id:'community',label:'Community',items:pick(['protests','camps','chat','chatModeration','sponsorships','donation'])},
  ...(isStaff?[
   {id:'directory',label:'Accounts & Directory',items:pick(['admin','volunteer','citizen','donor','volunteerRoles','locationDirectory'])},
   {id:'queues',label:'Verification & Queues',items:pick(['verification','citizenVerification','locations','reschedules','activity'])},
   {id:'settings',label:'Configuration',items:pick(['helpSettings','complaintSettings','workPermissions','donationSettings'])},
  ]:[]),
  {id:'account',label:'Account & Verification',items:pick(isStaff?['media','profile']:['status','citizenLocation','citizenVerification','media','profile'])},
 ].filter(g=>g.items.length>0);
 const groupedIds=new Set(sections.flatMap(g=>g.items.map(([id])=>id)));
 const extra=links.filter(([id])=>!groupedIds.has(id));
 if(extra.length)sections.push({id:'other',label:'Other',items:extra});
 return sections;
}
