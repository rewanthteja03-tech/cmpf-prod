import {test} from 'node:test';
import assert from 'node:assert/strict';
import {canViewTeam,designations} from '../src/volunteerRoles.js';
import {workspaceLinks,workspacePath} from '../src/routes.js';
test('new designation access is staff-assigned and has no default inheritance',()=>{
 assert.equal(Object.keys(designations).length,9);
 for (const role of ['master_admin','admin','donor','citizen','volunteer']) {
  assert.equal(workspaceLinks(role).some(([id])=>id==='volunteerRoles'),['admin','master_admin'].includes(role));
 }
 const user={role:'volunteer',verification:{status:'verified'},volunteer_access:{designation:'state_organizer',managed_designations:[]}};
 assert.equal(canViewTeam(user),false);
 user.volunteer_access.managed_designations=['group_coordinator'];
 assert.equal(canViewTeam(user),true);
 assert.ok(workspaceLinks('volunteer',user).some(([key])=>key==='team'));
 assert.equal(workspacePath('volunteer','team'),'/volunteer/managed-volunteers');
 assert.equal(workspacePath('admin','volunteerRoles'),'/admin/volunteer-roles');
 user.verification.status='pending_review';
 assert.equal(canViewTeam(user),false);
 assert.deepEqual(workspaceLinks('volunteer',user),[['status','Verification status']]);
});
