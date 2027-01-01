import React,{useState,useEffect,useRef} from 'react';
import {BrowserRouter,Routes,Route,Navigate,Outlet,Link,NavLink,useNavigate,useLocation} from 'react-router-dom';
import {api} from './api';
import {clearLocationSession} from './locationSession';
import {roles,staff} from './shared';
import {Brand} from './components/Common';
import {ActivityIcon,ArrowRightIcon,ArrowUpIcon,ClockIcon,CloseIcon,HandHeartIcon,HeartHandshakeIcon,HeartIcon,HelpCircleIcon,HomeIcon,LogInIcon,MailIcon,MapPinIcon,MenuIcon,PhoneCallIcon,ShieldCheckIcon,UserPlusIcon,UsersRoundIcon} from './components/LandingIcons';
import {useScrollState} from './hooks/useReveal';
import './pages/landing.css';
import {WorkPermissions,WorkList,WorkEditor,WorkDetail} from './pages/WorkPages';
import {DonationPage,DonationAdmin,DonationSettings,SponsorshipList,SponsorshipDetail,SponsorshipAlert} from './pages/DonationPages';
import CitizenLocationPage from './pages/CitizenLocationPage';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import InitiativesPage from './pages/InitiativesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import ChildSafety from './pages/ChildSafety';
import {CMPF_CONTACT} from './data/cmpfContent';
import LoginPage from './pages/LoginPage';
import RegisterChoicePage from './pages/RegisterChoicePage';
import DonorRegistrationPage from './pages/DonorRegistrationPage';
import CitizenRegistrationPage from './pages/CitizenRegistrationPage';
import VolunteerRegistrationPage from './pages/VolunteerRegistrationPage';
import DashboardPage from './pages/DashboardPage';
import AccountsPage from './pages/AccountsPage';
import AccountEditorPage from './pages/AccountEditorPage';
import AccountDetailsPage from './pages/AccountDetailsPage';
import LocationRequestsPage from './pages/LocationRequestsPage';
import RescheduleRequestsPage from './pages/RescheduleRequestsPage';
import AuditPage from './pages/AuditPage';
import ProfilePage from './pages/ProfilePage';
import FilesPage from './pages/FilesPage';
import VolunteerStatusPage from './pages/VolunteerStatusPage';
import VolunteerRolesPage,{VolunteerRoleEditor} from './pages/VolunteerRolesPage';
import VolunteerTeamPage from './pages/VolunteerTeamPage';
import LocationDirectoryPage,{MyTerritoryPage} from './pages/LocationDirectoryPage';
import {AssistanceList,AssistanceDetail,AssistanceSettings,AdminCitizenVerification,CitizenVerification,AssistanceAlert,Availability,AvailabilityContext} from './pages/AssistancePages';
import {ComplaintList,ComplaintCreate,ComplaintDetail,ComplaintSettings,useComplaintAccess} from './pages/ComplaintPages';
import {PublicUpdates,PublicProtestDetail,CommunityAnnouncement,ProtestList,ProtestEditor,ProtestDetail,CommunityChat,ChatModeration} from './pages/CommunityPages';
import {canViewTeam,designationLabel} from './volunteerRoles';
import {roleRoot,workspaceLinks,groupWorkspaceLinks,workspacePath,verificationRequired,homePath,citizenLocationRequired,citizenFeatures} from './routes';

function PublicLayout({user}={}){
  const [navOpen,setNavOpen]=useState(false);
  const [activeHash,setActiveHash]=useState('#top');
  const {scrolled,progress}=useScrollState();
  const location=useLocation();
  const isHome=location.pathname==='/';
  const navItems=[
    {label:'How it works',to:'/how-it-works'},
    {label:'About',to:'/about'},
    {label:'Gallery',to:'/gallery'},
  ];

  const scrollTop=()=>window.scrollTo({top:0,behavior:'smooth'});

  useEffect(()=>{
    setNavOpen(false);
    if(location.hash){
      const timer=setTimeout(()=>{
        document.querySelector(location.hash)?.scrollIntoView({behavior:'smooth'});
      },60);
      return()=>clearTimeout(timer);
    }
    window.scrollTo({top:0,left:0,behavior:'auto'});
  },[location.pathname,location.hash]);
  useEffect(()=>{
    const onKeyDown=e=>{if(e.key==='Escape')setNavOpen(false)};
    window.addEventListener('keydown',onKeyDown);
    return()=>window.removeEventListener('keydown',onKeyDown);
  },[]);

  return (
    <div className="cmpf-home" id="top">
      <div className="topline">
        <div className="section-wrap topline-row">
          <div className="topline-left">
            <span className="topline-dot" aria-hidden="true"/>
            <span>Everyday people. Stronger communities.</span>
          </div>
          <span className="topline-right">
            <ShieldCheckIcon/>
            <span>PEOPLE PROTECT PEOPLE · Verified Community Network</span>
          </span>
        </div>
      </div>

      <div className={scrolled?'site-header-outer is-scrolled':'site-header-outer'}>
        <header className="section-wrap site-header-bar">
          <Link className="brand-lockup" to="/" aria-label="Common Man Protection Force home">
            <img src="/cmpf-logo.png" alt="Common Man Protection Force logo"/>
            <span className="brand-lockup-text">
              <strong>COMMON MAN</strong>
              <span>PROTECTION FORCE</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" onClick={()=>{setActiveHash('#top');window.scrollTo({top:0,behavior:'smooth'})}} className={isHome?'nav-link-item is-active':'nav-link-item'}>Home</Link>
            {navItems.map(item=>(
              <NavLink key={item.to} to={item.to} className={({isActive})=>isActive?'nav-link-item is-active':'nav-link-item'}>{item.label}</NavLink>
            ))}
            <NavLink to="/live-updates" className={({isActive})=>isActive?'nav-link-item is-active':'nav-link-item'}>Live updates</NavLink>
            <NavLink to="/register" className={({isActive})=>isActive?'nav-link-item is-active':'nav-link-item'}>Register</NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/get-involved" className="see-work-link">Get involved</Link>
            {user?(
              <Link to={homePath(user)} className="btn-primary-brand">
                <span>My workspace</span>
                <ArrowRightIcon/>
              </Link>
            ):(
              <Link to="/login" className="btn-primary-brand">
                <span>Sign in</span>
                <ArrowRightIcon/>
              </Link>
            )}
          </div>

          <button type="button" className="mobile-menu-btn" aria-label={navOpen?'Close navigation':'Open navigation'} aria-expanded={navOpen} aria-controls="mobile-navigation" onClick={()=>setNavOpen(v=>!v)}>
            {navOpen?<CloseIcon/>:<MenuIcon/>}
          </button>
        </header>

        <div className="scroll-progress-bar" style={{width:progress+'%'}} aria-hidden="true"/>

        <div id="mobile-navigation" className={navOpen?'mobile-drawer is-open':'mobile-drawer'}>
          <nav className="section-wrap mobile-drawer-nav" aria-label="Mobile navigation">
            <Link to="/" onClick={()=>{setActiveHash('#top');setNavOpen(false);window.scrollTo({top:0,behavior:'smooth'})}} className="mobile-drawer-link">
              <span>Home</span>
              <ArrowRightIcon/>
            </Link>
            {navItems.map(item=>(
              <Link key={item.to} to={item.to} onClick={()=>setNavOpen(false)} className="mobile-drawer-link">
                <span>{item.label}</span>
                <ArrowRightIcon/>
              </Link>
            ))}
            <Link to="/get-involved" onClick={()=>setNavOpen(false)} className="mobile-drawer-link">
              <span>Get involved</span>
              <ArrowRightIcon/>
            </Link>
            <Link to="/live-updates" onClick={()=>setNavOpen(false)} className="mobile-drawer-link">
              <span>Live updates</span>
              <ArrowRightIcon/>
            </Link>
            <Link to="/register" onClick={()=>setNavOpen(false)} className="mobile-drawer-link">
              <span>Register</span>
              <ArrowRightIcon/>
            </Link>
            <div className="mobile-drawer-actions">
              <Link to="/get-involved" onClick={()=>setNavOpen(false)} className="mobile-drawer-outline">Get involved</Link>
              {user?(
                <Link to={homePath(user)} onClick={()=>setNavOpen(false)} className="btn-primary-brand">
                  <span>My workspace</span>
                  <ArrowRightIcon/>
                </Link>
              ):(
                <Link to="/login" onClick={()=>setNavOpen(false)} className="btn-primary-brand">
                  <span>Sign in</span>
                  <ArrowRightIcon/>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>

      <main className={isHome?'':'public'}>
        <Outlet/>
      </main>

      <footer className="site-footer">
        <div className="section-wrap site-footer-main">
          <div className="site-footer-grid">
            <div className="footer-brand-col">
              <Link className="footer-brand" to="/">
                <img src="/cmpf-logo.png" alt="Common Man Protection Force emblem" loading="lazy"/>
                <span>
                  <strong className="footer-brand-title">COMMON MAN</strong>
                  <span className="footer-brand-sub">PROTECTION FORCE</span>
                </span>
              </Link>
              <p className="footer-mission-copy">Helping people find appropriate support while respecting their safety, privacy, and dignity.</p>
              <div className="footer-quick-row" aria-label="Quick portal links">
                <Link to="/" onClick={scrollTop} className="footer-quick-btn" title="Home" aria-label="Home">
                  <HomeIcon/>
                </Link>
                <Link to="/register/citizen" onClick={scrollTop} className="footer-quick-btn" title="Citizen account" aria-label="Citizen account">
                  <UsersRoundIcon/>
                </Link>
                <Link to="/register/volunteer" onClick={scrollTop} className="footer-quick-btn" title="Volunteer application" aria-label="Volunteer application">
                  <HandHeartIcon/>
                </Link>
                <Link to="/register/donor" onClick={scrollTop} className="footer-quick-btn" title="Donor support" aria-label="Donor support">
                  <HeartIcon/>
                </Link>
                <a href={'mailto:'+CMPF_CONTACT.email} className="footer-quick-btn" title="Email Community Desk" aria-label="Email Community Desk">
                  <MailIcon/>
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-col-heading">Explore</h3>
              <ul className="footer-col-list">
                <li><Link to="/" onClick={scrollTop}><HomeIcon/><span>Home</span></Link></li>
                <li><Link to="/services" onClick={scrollTop}><HeartHandshakeIcon/><span>Services</span></Link></li>
                <li><Link to="/initiatives" onClick={scrollTop}><ActivityIcon/><span>Initiatives</span></Link></li>
                <li><Link to="/gallery" onClick={scrollTop}><ActivityIcon/><span>Gallery</span></Link></li>
                <li><Link to="/how-it-works" onClick={scrollTop}><HelpCircleIcon/><span>How it works</span></Link></li>
                <li><Link to="/about" onClick={scrollTop}><UsersRoundIcon/><span>About CMPF</span></Link></li>
                <li><Link to="/live-updates" onClick={scrollTop}><ShieldCheckIcon/><span>Live updates</span></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-heading">Get Involved</h3>
              <ul className="footer-col-list">
                <li><Link to="/get-involved" onClick={scrollTop}><UserPlusIcon/><span>Get involved guide</span></Link></li>
                <li><Link to="/register" onClick={scrollTop}><ShieldCheckIcon/><span>Join CMPF</span></Link></li>
                <li><Link to="/register/citizen" onClick={scrollTop}><UsersRoundIcon/><span>Citizen account</span></Link></li>
                <li><Link to="/register/volunteer" onClick={scrollTop}><HandHeartIcon/><span>Volunteer application</span></Link></li>
                <li><Link to="/register/donor" onClick={scrollTop}><HeartIcon/><span>Donor support</span></Link></li>
                <li><Link to="/login" onClick={scrollTop}><LogInIcon/><span>Member sign in</span></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-heading">Community Desk</h3>
              <ul className="footer-desk-list">
                <li><MapPinIcon/><span>{CMPF_CONTACT.address}</span></li>
                <li><ClockIcon/><span>Coverage varies by locality &amp; availability</span></li>
                <li><PhoneCallIcon/><span>In danger, call official emergency services (112)</span></li>
                <li><MailIcon/><span>{CMPF_CONTACT.email}</span></li>
              </ul>
              <Link to={user?homePath(user):'/register'} onClick={scrollTop} className="footer-cta-btn">
                <span>{user?'Open Workspace':'Request Support'}</span>
                <ArrowRightIcon/>
              </Link>
            </div>
          </div>
        </div>

        <div className="site-footer-legal">
          <div className="section-wrap site-footer-legal-inner">
            <span>&copy; {new Date().getFullYear()} Common Man Protection Force. All rights reserved.</span>
            <div className="site-footer-legal-links">
              <Link to="/privacy-policy" onClick={scrollTop}>Privacy Policy</Link>
              <span className="site-footer-legal-sep" aria-hidden="true">|</span>
              <Link to="/terms" onClick={scrollTop}>Terms &amp; Conditions</Link>
              <span className="site-footer-legal-sep" aria-hidden="true">|</span>
              <Link to="/child-safety" onClick={scrollTop}>Child Safety</Link>
              <span className="site-footer-legal-sep" aria-hidden="true">|</span>
              <span>Together, for a safer tomorrow.</span>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
        aria-label="Back to top"
        title="Back to top"
        className={progress>6?'back-top-btn is-visible':'back-top-btn is-hidden'}
      >
        <ArrowUpIcon/>
      </button>
    </div>
  );
}
function WorkspaceLayout({user,onLogout,onUpdate}){const [menu,setMenu]=useState(false);const [online,setOnline]=useState(false);const location=useLocation();const complaintAccess=useComplaintAccess(user,verificationRequired(user));const linkGroups=groupWorkspaceLinks(user.role,{...user,complaintReview:complaintAccess.review});useEffect(()=>{setMenu(false)},[location.pathname]);return <div className="shell">{menu&&<div className="sidebar-backdrop" aria-hidden="true" onClick={()=>setMenu(false)}/>}<aside className={menu?'sidebar open':'sidebar'}><Link className="brandlink" to={homePath(user)}><Brand/></Link><span className="navlabel">{roles[user.role]} workspace</span><nav aria-label="Workspace navigation">{linkGroups.map((group)=><div key={group.id} className="sidebar-group">{group.label&&<span className="sidebar-section-label">{group.label}</span>}{group.items.map(([id,label])=><NavLink key={id} to={workspacePath(user.role,id)} className={({isActive})=>isActive?'selected':''}>{label}{id==='complaints'&&complaintAccess.open_count>0?' ('+complaintAccess.open_count+')':''}</NavLink>)}</div>)}</nav><div className="sidebottom"><small>{user.name}</small><strong>{user.role==='volunteer'?designationLabel(user.volunteer_access?.designation):roles[user.role]}</strong><button onClick={onLogout}>Sign out</button></div></aside><div className="workspace"><header className="dashhead"><button className="outline menubtn" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>Menu</button><span className="workspace-title">CMPF <span className="head-separator">/</span> {roles[user.role]} workspace</span><button className="outline" onClick={async()=>{try{onUpdate(await api('/auth/me'))}catch(e){alert(e.message)}}}>{verificationRequired(user)?'Refresh verification':'Refresh profile'}</button></header><main className="content"><CommunityAnnouncement user={user}/><SponsorshipAlert user={user}/><AvailabilityContext.Provider value={online}>{(staff(user)||user.role==='volunteer'&&!verificationRequired(user))&&<AssistanceAlert user={user}/>} {user.role==='volunteer'&&!verificationRequired(user)&&<Availability key={user.id} userId={user.id} onStatus={setOnline}/>}<Outlet/></AvailabilityContext.Provider></main></div></div>}
function NotFound({to='/'}){return <section className="panel"><h1>Page not found</h1><p className="muted">This page does not exist or is not available for your account.</p><Link className="buttonlink" to={to}>Back to dashboard or home</Link></section>}
function DashboardRoute({user}){const navigate=useNavigate();return <DashboardPage user={user} go={id=>navigate(workspacePath(user.role,id))}/>}
function AuthenticatedRoutes({user,onLogout,onUpdate}){const root=roleRoot(user.role);const currentPath=useLocation().pathname;
// Do not block urgent help, complaints, or public information for location setup.
if(citizenLocationRequired(user)&&!['/citizen/location','/citizen/citizen-verification'].includes(currentPath)&&!/^\/citizen\/(help|complaints)(\/|$)/.test(currentPath)&&!/^\/(gallery|terms|privacy-policy|child-safety|live-updates)(\/|$)/.test(currentPath))return <Navigate to="/citizen/location" replace/>;
// Mount only the verification route while locked, including on direct URL visits.
if(verificationRequired(user))return <Routes><Route element={<PublicLayout user={user}/> }><Route path="/gallery" element={<GalleryPage/>}/><Route path="/terms" element={<TermsPage/>}/><Route path="/privacy-policy" element={<PrivacyPolicyPage/>}/><Route path="/child-safety" element={<ChildSafety/>}/><Route path="/live-updates" element={<PublicUpdates/>}/><Route path="/live-updates/:id" element={<PublicProtestDetail/>}/></Route><Route path={root} element={<WorkspaceLayout user={user} onLogout={onLogout} onUpdate={onUpdate}/>}><Route path="verification-status" element={<VolunteerStatusPage user={user}/>}/><Route path="*" element={<Navigate to={homePath(user)} replace/>}/><Route index element={<Navigate to={homePath(user)} replace/>}/></Route><Route path="*" element={<Navigate to={homePath(user)} replace/>}/></Routes>;
const managed=staff(user)?[...(user.role==='master_admin'?['admin']:[]),'donor','citizen','volunteer']:[];return <Routes><Route element={<PublicLayout user={user}/> }><Route path="/gallery" element={<GalleryPage/>}/><Route path="/terms" element={<TermsPage/>}/><Route path="/privacy-policy" element={<PrivacyPolicyPage/>}/><Route path="/child-safety" element={<ChildSafety/>}/><Route path="/live-updates" element={<PublicUpdates/>}/><Route path="/live-updates/:id" element={<PublicProtestDetail/>}/></Route><Route path="/" element={<Navigate to={root+'/dashboard'} replace/>}/><Route path="/login" element={<Navigate to={root+'/dashboard'} replace/>}/><Route path="/register/*" element={<Navigate to={root+'/dashboard'} replace/>}/><Route path="/dashboard" element={<Navigate to={root+'/dashboard'} replace/>}/><Route path={root} element={<WorkspaceLayout user={user} onLogout={onLogout} onUpdate={onUpdate}/> }><Route index element={<Navigate to="dashboard" replace/>}/><Route path="dashboard" element={<DashboardRoute user={user}/>}/>{user.role==='donor'&&<Route path="donation" element={<DonationPage user={user}/>}/ >}{staff(user)&&<><Route path="donation" element={<DonationAdmin user={user}/>}/><Route path="donation-settings" element={<DonationSettings/>}/></>}{(staff(user)||['donor','volunteer'].includes(user.role))&&<><Route path="sponsorships" element={<SponsorshipList user={user}/>}/><Route path="sponsorships/:id" element={<SponsorshipDetail key={currentPath} user={user}/>}/></>}{(staff(user)||user.role==='volunteer')&&<><Route path="work" element={<WorkList user={user}/>}/><Route path="work/new" element={<WorkEditor user={user}/>}/><Route path="work/:id" element={<WorkDetail key={currentPath} user={user}/>}/></>}{staff(user)&&<Route path="work-permissions" element={<WorkPermissions/>}/>}<Route path="protests" element={<ProtestList user={user}/>}/>{(staff(user)||citizenFeatures(user)||user.role==='volunteer')&&<><Route path="camps" element={<ProtestList key="camps" user={user} kind="camp"/>}/><Route path="camps/:id" element={<ProtestDetail key="camp" user={user} kind="camp"/>}/></>}{citizenFeatures(user)&&<Route path="location" element={<CitizenLocationPage user={user} onUpdate={onUpdate}/>}/>}<Route path="protests/:id" element={<ProtestDetail user={user}/>}/><Route path="chat" element={<CommunityChat user={user}/>}/><Route path="chat/:room" element={<CommunityChat user={user}/>}/>{staff(user)&&<><Route path="camps/new" element={<ProtestEditor key="camp-create" user={user} kind="camp" create/>}/><Route path="camps/:id/edit" element={<ProtestEditor key="camp-edit" user={user} kind="camp"/>}/><Route path="protests/new" element={<ProtestEditor key="create" user={user} create/>}/><Route path="protests/:id/edit" element={<ProtestEditor key="edit" user={user}/>}/><Route path="chat-moderation" element={<ChatModeration/>}/></>}<Route path="profile" element={<ProfilePage key={user.id} user={user} onUpdate={onUpdate}/>}/><Route path="files" element={<FilesPage/>}/>{(staff(user)||citizenFeatures(user)||user.role==='volunteer')&&<><Route path="help" element={<AssistanceList user={user}/>}/><Route path="help/:id" element={<AssistanceDetail user={user}/>}/></>}{(staff(user)||citizenFeatures(user)||user.role==='volunteer')&&<><Route path="complaints" element={<ComplaintList user={user}/>}/><Route path="complaints/:id" element={<ComplaintDetail user={user}/>}/></>}{citizenFeatures(user)&&<Route path="complaints/new" element={<ComplaintCreate user={user}/>}/ >}{staff(user)&&<Route path="complaint-settings" element={<ComplaintSettings/>}/ >}{citizenFeatures(user)&&<Route path="citizen-verification" element={<CitizenVerification user={user} onUpdate={onUpdate}/>}/ >}{staff(user)&&<><Route path="citizen-verification" element={<AdminCitizenVerification user={user}/>}/><Route path="help-settings" element={<AssistanceSettings/>}/></>}{user.role==='volunteer'&&<Route path="verification-status" element={<VolunteerStatusPage user={user}/>}/>}{user.role==='volunteer'&&<Route path="my-assigned-location" element={<MyTerritoryPage user={user}/>}/>}{staff(user)&&<Route path="location-directory" element={<LocationDirectoryPage/>}/>}{canViewTeam(user)&&<Route path="managed-volunteers" element={<VolunteerTeamPage user={user}/>}/>} {staff(user)&&<><Route path="volunteer-roles" element={<VolunteerRolesPage root={root+'/volunteer-roles'}/>}/><Route path="volunteer-roles/:id" element={<VolunteerRoleEditor root={root+'/volunteer-roles'}/>}/></>}{managed.map(role=>{const segment=role+'s',listRoot=root+'/'+segment;return <React.Fragment key={role}><Route path={segment} element={<AccountsPage key={role} role={role} root={listRoot}/>}/><Route path={segment+'/new'} element={<AccountEditorPage key={role+'new'} role={role} root={listRoot} create/>}/><Route path={segment+'/:id'} element={<AccountDetailsPage key={role+'view'} role={role} root={listRoot} verificationRoot={root+'/verification'}/>}/><Route path={segment+'/:id/edit'} element={<AccountEditorPage key={role+'edit'} role={role} root={listRoot}/>}/><Route path={segment+'/:id/files'} element={<AccountDetailsPage key={role+'files'} role={role} root={listRoot} verificationRoot={root+'/verification'} files/>}/></React.Fragment>})}{staff(user)&&<><Route path="verification" element={<AccountsPage key="verification" role="volunteer" verification root={root+'/verification'}/>}/><Route path="verification/:id" element={<AccountDetailsPage key="verification-review" role="volunteer" verification root={root+'/verification'}/>}/><Route path="verification/:id/files" element={<AccountDetailsPage key="verification-files" role="volunteer" verification files root={root+'/verification'}/>}/></>}{staff(user)&&<><Route path="location-requests" element={<LocationRequestsPage/>}/><Route path="reschedule-requests" element={<RescheduleRequestsPage root={root}/>}/><Route path="activity" element={<AuditPage/>}/><Route path="audit-logs" element={<Navigate to={root+'/activity'} replace/>}/></>}<Route path="*" element={<NotFound to={root+'/dashboard'}/>}/></Route><Route path="*" element={<Navigate to={root+'/dashboard'} replace/>}/></Routes>}
function SessionApp(){const [user,setUser]=useState(null);const [loading,setLoading]=useState(!!sessionStorage.getItem('cmpf_token'));const navigate=useNavigate();const generation=useRef(0);
function updateUser(next){if(!sessionStorage.getItem('cmpf_token'))return;if(verificationRequired(next))clearLocationSession();generation.current++;setUser(previous=>JSON.stringify(previous)===JSON.stringify(next)?previous:next)}
function logout(){generation.current++;clearLocationSession();sessionStorage.removeItem('cmpf_token');setUser(null);navigate('/login',{replace:true})}useEffect(()=>{let live=true;const expired=()=>{if(live)logout()};window.addEventListener('cmpf-expired',expired);if(sessionStorage.getItem('cmpf_token'))api('/auth/me').then(u=>{if(live)setUser(u)}).catch(()=>{if(live)logout()}).finally(()=>{if(live)setLoading(false)});return()=>{live=false;window.removeEventListener('cmpf-expired',expired)}},[]);useEffect(()=>{
 if(!['volunteer','donor'].includes(user?.role))return;
 let active=true,busy=false,again=false;
 async function refresh(){
  if(!active)return;
  if(busy){again=true;return;}
  const token=sessionStorage.getItem('cmpf_token');if(!token)return;
  const version=generation.current;busy=true;
  try{const next=await api('/auth/me');if(active&&token===sessionStorage.getItem('cmpf_token')&&version===generation.current)updateUser(next)}catch(e){/* A failed refresh never grants new access. */}
  finally{busy=false;if(again){again=false;refresh()}}
 }
 const timer=setInterval(()=>{if(document.visibilityState==='visible')refresh()},10000);
 function relock(){
  generation.current++;
  clearLocationSession();
  setUser(previous=>previous?.role==='volunteer'&&previous.verification?.status==='verified'?{...previous,verification:{...previous.verification,status:'pending_review'}}:previous);
  refresh();
 }
 window.addEventListener('focus',refresh);window.addEventListener('cmpf-verification-required',relock);window.addEventListener('cmpf-refresh-verification',refresh);
 document.addEventListener('visibilitychange',refresh);
 return()=>{active=false;clearInterval(timer);window.removeEventListener('focus',refresh);window.removeEventListener('cmpf-verification-required',relock);window.removeEventListener('cmpf-refresh-verification',refresh);document.removeEventListener('visibilitychange',refresh)};
},[user?.id,user?.role]);
function login(u){clearLocationSession();updateUser(u);navigate(homePath(u),{replace:true})}if(loading)return <p className="empty">Loading CMPF…</p>;if(user)return <AuthenticatedRoutes user={user} onLogout={async()=>{try{const pending=[];window.dispatchEvent(new CustomEvent('cmpf-stop-live-gps',{detail:{waitUntil:p=>{if(p)pending.push(p)}}}));await Promise.allSettled(pending);await api('/auth/logout','POST')}catch(e){console.warn('Sign-out event could not be recorded.')}finally{logout()}}} onUpdate={updateUser}/>;return <Routes><Route element={<PublicLayout/>}><Route index element={<HomePage/>}/><Route path="services" element={<ServicesPage/>}/><Route path="initiatives" element={<InitiativesPage/>}/><Route path="gallery" element={<GalleryPage/>}/><Route path="how-it-works" element={<HowItWorksPage/>}/><Route path="get-involved" element={<GetInvolvedPage/>}/><Route path="about" element={<AboutPage/>}/><Route path="terms" element={<TermsPage/>}/><Route path="privacy-policy" element={<PrivacyPolicyPage/>}/><Route path="child-safety" element={<ChildSafety/>}/><Route path="live-updates" element={<PublicUpdates/>}/><Route path="live-updates/:id" element={<PublicProtestDetail/>}/><Route path="login" element={<LoginPage onLogin={login}/>}/><Route path="register" element={<RegisterChoicePage/>}/><Route path="register/donor" element={<DonorRegistrationPage/>}/><Route path="register/citizen" element={<CitizenRegistrationPage/>}/><Route path="register/volunteer" element={<VolunteerRegistrationPage/>}/><Route path="*" element={<Navigate to="/login" replace/>}/></Route></Routes>}
export default function App(){return <BrowserRouter><SessionApp/></BrowserRouter>}
