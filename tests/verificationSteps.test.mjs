import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verificationSteps,nextVerificationStep} from '../src/verificationSteps.js';
const u=(status,aadhaar=false,bank=false)=>({verification:{status},kyc_status:{aadhaar,bank}});
test('next stage follows persisted status and recorded checks',()=>{
 for(const [user,step] of [[u('pending_review'),'review'],[u('awaiting_physical'),'appointment'],[u('physical_scheduled'),'aadhaar'],[u('physical_scheduled',true),'bank'],[u('physical_scheduled',true,true),'final'],[u('verified',true,true),''],[u('rejected'),'review']])assert.equal(nextVerificationStep(user),step);
});
test('final approval remains incomplete until verified',()=>{
 const steps=verificationSteps(u('physical_scheduled',true,true));
 assert.equal(steps.filter(s=>s.done).length,4);
 assert.equal(steps.find(s=>s.id==='final').done,false);
 assert.equal(verificationSteps(u('verified',true,true)).filter(s=>s.done).length,5);
 assert.equal(verificationSteps(u('pending_review')).find(s=>s.id==='final').enabled,false);
});
