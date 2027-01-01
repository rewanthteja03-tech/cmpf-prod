import {test} from 'node:test';
import assert from 'node:assert/strict';
import {roleRoot,workspacePath,workspaceLinks} from '../src/routes.js';
test('all five roles have unique dashboard, profile and files URLs',()=>{
 const roles=['master_admin','admin','donor','citizen','volunteer'];
 assert.equal(new Set(roles.map(r=>workspacePath(r,'overview'))).size,5);
 for(const r of roles){assert.equal(workspacePath(r,'overview'),roleRoot(r)+'/dashboard');assert.equal(workspacePath(r,'profile'),roleRoot(r)+'/profile');assert.equal(workspacePath(r,'media'),roleRoot(r)+'/files')}
});
test('only staff have Activity; only Master Admin manages admins',()=>{
 for(const r of ['master_admin','admin','donor','citizen','volunteer']){const links=workspaceLinks(r).map(([id])=>id);assert.equal(links.includes('admin'),r==='master_admin');assert.equal(links.includes('activity'),['master_admin','admin'].includes(r));assert.equal(links.includes('verification'),['master_admin','admin'].includes(r));assert.equal(links.includes('status'),r==='volunteer');assert.equal(links.includes('donor'),['master_admin','admin'].includes(r))}
});
test('management and verification URLs match workspace route segments',()=>{
 assert.equal(workspacePath('master_admin','admin'),'/master-admin/admins');assert.equal(workspacePath('admin','donor'),'/admin/donors');assert.equal(workspacePath('admin','verification'),'/admin/verification');assert.equal(workspacePath('volunteer','status'),'/volunteer/verification-status');assert.equal(workspacePath('master_admin','audit'),'/master-admin/audit-logs');
});

test('staff activity URLs',()=>{assert.equal(workspacePath('master_admin','activity'),'/master-admin/activity');assert.equal(workspacePath('admin','activity'),'/admin/activity')});
test('location approval menu is staff only',()=>{for(const r of ['master_admin','admin','donor','citizen','volunteer']) assert.equal(workspaceLinks(r).some(([id])=>id==='locations'),['master_admin','admin'].includes(r));assert.equal(workspacePath('admin','locations'),'/admin/location-requests')});
test('rescheduling queue only available to staff',()=>{for(const r of ['master_admin','admin','donor','citizen','volunteer'])assert.equal(workspaceLinks(r).some(([id])=>id==='reschedules'),['master_admin','admin'].includes(r));assert.equal(workspacePath('admin','reschedules'),'/admin/reschedule-requests');assert.equal(workspacePath('master_admin','reschedules'),'/master-admin/reschedule-requests')});

import {verificationRequired,homePath} from '../src/routes.js';
test('volunteers are restricted until verified, including missing or unknown statuses',()=>{
 for(const status of ['pending_review','awaiting_physical','physical_scheduled','rejected',undefined,'unknown']){
  const user={role:'volunteer',verification:{status}};
  assert.equal(verificationRequired(user),true);
  assert.equal(homePath(user),'/volunteer/verification-status');
  assert.deepEqual(workspaceLinks('volunteer',user),[['status','Verification status']]);
 }
 const verified={role:'volunteer',verification:{status:'verified'}};
 assert.equal(verificationRequired(verified),false);
 assert.equal(homePath(verified),'/volunteer/dashboard');
 assert.deepEqual(workspaceLinks('volunteer',verified).map(([key])=>key),['overview','sponsorships','status','myTerritory','work','help','protests','camps','chat','media','profile']);
 for(const role of ['master_admin','admin','donor','citizen']){
  assert.equal(verificationRequired({role}),false);
  assert.equal(homePath({role}),workspacePath(role,role==='citizen'?'citizenLocation':'overview'));
 }
});

test('assistance menus follow account role and verification status',()=>{
 const keys=(role,user={role})=>workspaceLinks(role,user).map(x=>x[0]);
 assert.ok(keys('citizen').includes('citizenVerification'));
 assert.ok(keys('admin').includes('helpSettings'));
 assert.ok(!keys('donor').includes('help'));
 assert.ok(!keys('volunteer',{role:'volunteer',verification:{status:'pending_review'}}).includes('help'));
 assert.ok(keys('volunteer',{role:'volunteer',verification:{status:'verified'}}).includes('help'));
});

test('complaint navigation follows role, explicit delegated access and verification lock',()=>{
 for(const role of ['admin','master_admin']){
  assert.ok(workspaceLinks(role).some(([k])=>k==='complaints'));
  assert.ok(workspaceLinks(role).some(([k])=>k==='complaintSettings'));
 }
 assert.equal(workspacePath('admin','complaintSettings'),'/admin/complaint-settings');
 assert.equal(workspacePath('citizen','complaints'),'/citizen/complaints');
 assert.ok(workspaceLinks('citizen').some(([k])=>k==='complaints'));
 assert.ok(!workspaceLinks('donor').some(([k])=>k==='complaints'));
 const v={role:'volunteer',verification:{status:'verified'}};
 assert.ok(!workspaceLinks('volunteer',v).some(([k])=>k==='complaints'));
 assert.ok(workspaceLinks('volunteer',{...v,complaintReview:true}).some(([k])=>k==='complaints'));
 assert.deepEqual(workspaceLinks('volunteer',{...v,complaintReview:true,verification:{status:'pending_review'}}),[['status','Verification status']]);
});

 test('community routes are shared by all eligible roles, with staff-only moderation',()=>{for(const role of ['master_admin','admin','donor','citizen','volunteer']){const user={role,verification:{status:'verified'}};const links=workspaceLinks(role,user).map(([key])=>key);assert.ok(links.includes('protests'));assert.ok(links.includes('chat'));assert.equal(links.includes('chatModeration'),['master_admin','admin'].includes(role));assert.equal(workspacePath(role,'chat'),roleRoot(role)+'/chat');}assert.deepEqual(workspaceLinks('volunteer',{role:'volunteer',verification:{status:'pending_review'}}),[['status','Verification status']]);});

import {citizenLocationRequired} from '../src/routes.js';
test('citizen location setup redirects missing coordinates and camps are role scoped',()=>{const user={role:'citizen'};assert.equal(homePath(user),'/citizen/location');assert.equal(citizenLocationRequired(user),true);const ready={...user,community_location:{address:'Test address',latitude:0,longitude:0,consent:true}};assert.equal(homePath(ready),'/citizen/dashboard');assert.equal(citizenLocationRequired(ready),false);assert.ok(workspaceLinks('citizen',ready).some(([k])=>k==='camps'));assert.ok(!workspaceLinks('donor').some(([k])=>k==='camps'));assert.equal(workspacePath('admin','camps'),'/admin/camps');});
test('location directory staff only, assigned leaders can see geographically scoped team',()=>{for(const role of ['admin','master_admin','citizen','donor','volunteer']){const user={role,verification:{status:'verified'}};assert.equal(workspaceLinks(role,user).some(([k])=>k==='locationDirectory'),['admin','master_admin'].includes(role));assert.equal(workspaceLinks(role,user).some(([k])=>k==='myTerritory'),role==='volunteer');}const lead={role:'volunteer',verification:{status:'verified'},territory_assignment:{level:'area'},volunteer_access:{designation:'area_organizer',managed_designations:[]}};assert.ok(workspaceLinks('volunteer',lead).some(([k])=>k==='team'));assert.ok(!workspaceLinks('volunteer',{...lead,volunteer_access:{designation:'volunteer'}}).some(([k])=>k==='team'));assert.equal(workspacePath('admin','locationDirectory'),'/admin/location-directory');});

test("work pages are available to staff and verified volunteers only",()=>{for(const role of ["admin","master_admin","volunteer","citizen","donor"]){const keys=workspaceLinks(role,{role,verification:{status:"verified"}}).map(x=>x[0]);assert.equal(keys.includes("work"),["admin","master_admin","volunteer"].includes(role));assert.equal(keys.includes("workPermissions"),["admin","master_admin"].includes(role));}assert.equal(workspacePath("volunteer","work"),"/volunteer/work");assert.equal(workspacePath("admin","workPermissions"),"/admin/work-permissions");});
test('donation and sponsorship menus enforce role and verification',()=>{
 for(const role of ['master_admin','admin','donor','citizen','volunteer']){
  const keys=workspaceLinks(role,{role,verification:{status:'verified'}}).map(([k])=>k);
  assert.equal(keys.includes('donation'),['master_admin','admin','donor'].includes(role));
  assert.equal(keys.includes('donationSettings'),['master_admin','admin'].includes(role));
  assert.equal(keys.includes('sponsorships'),role!=='citizen');
 }
 assert.equal(workspacePath('donor','donation'),'/donor/donation');
 assert.equal(workspacePath('volunteer','sponsorships'),'/volunteer/sponsorships');
 assert.deepEqual(workspaceLinks('volunteer',{role:'volunteer',verification:{status:'pending_review'}}),[['status','Verification status']]);
});
test('donor citizen features are opt-in and retain donation access',()=>{const user={role:'donor',citizen_features_enabled:true};const keys=workspaceLinks('donor',user).map(([k])=>k);for(const k of ['help','citizenVerification','citizenLocation','complaints','camps','donation','sponsorships','chat','protests'])assert.ok(keys.includes(k));assert.equal(homePath(user),'/donor/dashboard');const off=workspaceLinks('donor',{...user,citizen_features_enabled:false}).map(([k])=>k);for(const k of ['help','citizenVerification','citizenLocation','complaints','camps'])assert.ok(!off.includes(k));assert.ok(off.includes('donation'));});
