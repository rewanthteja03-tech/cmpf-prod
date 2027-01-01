export const designations = {
 volunteer:'Volunteer', group_coordinator:'Group Coordinator', group_organizer:'Group Organizer',
 area_coordinator:'Area Coordinator', area_organizer:'Area Organizer', mandal_coordinator:'Mandal Coordinator',
 mandal_organizer:'Mandal Organizer', state_coordinator:'State Coordinator', state_organizer:'State Organizer'
};
export const designationLabel = key => designations[key] || designations.volunteer;
export const canViewTeam = user => user?.role === 'volunteer' && user?.verification?.status === 'verified' &&
 (user.territory_assignment ? /^(state|mandal|area|group)_(coordinator|organizer)$/.test(user.volunteer_access?.designation||'') :
 Array.isArray(user?.volunteer_access?.managed_designations) && user.volunteer_access.managed_designations.some(key => Object.hasOwn(designations,key)));
