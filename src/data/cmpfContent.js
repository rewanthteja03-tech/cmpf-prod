export const CMPF_CONTACT = {
  name: 'Common Man Protection Force (CMPF)',
  tagline: 'People Protect People',
  email: 'cmpfsupport@gmail.com',
  address: 'May Fair Gardens, Road No. 12, Banjara Hills, Hyderabad - 34',
  emergencyNotice:
    'Is someone in immediate danger? Contact the appropriate official emergency service immediately for serious injury, fire, active violence, or another urgent threat before submitting a CMPF request.',
};

export const CMPF_GALLERY = [
  {
    id: 'field-hero',
    src: '/images/cmpf-field-hero.webp',
    alt: 'CMPF volunteers and coordinators gathered around the Common Man Protection Force banner',
    tag: 'Outreach Desk',
    accent: 'blue',
    title: 'Field volunteers & local chapter desk',
    caption: 'Verified volunteers greeting residents at a neighborhood outreach desk.',
    pos: 'center 68%',
    orientation: 'landscape',
  },
  {
    id: 'field-awareness',
    src: '/images/cmpf-field-awareness.webp',
    alt: 'CMPF volunteers and local residents in an outdoor community awareness gathering',
    tag: 'Awareness Drive',
    accent: 'cyan',
    title: 'Safety & awareness session',
    caption: 'Volunteers sharing safety guidance and support pathways with neighborhood families.',
    pos: 'center 90%',
    orientation: 'landscape',
  },
  {
    id: 'field-desk',
    src: '/images/cmpf-field-desk.webp',
    alt: 'CMPF physician and volunteer coordinator reviewing requests at an outdoor table',
    tag: 'Case Review',
    accent: 'blue',
    title: 'Coordinator review & medical referral',
    caption: 'Local coordinators assessing needs privately and guiding next steps.',
    pos: 'center 52%',
    orientation: 'landscape',
  },
  {
    id: 'field-camp',
    src: '/images/cmpf-field-camp.webp',
    alt: 'Nurse checking blood pressure for a community member at a CMPF medical camp',
    tag: 'Medical Camp',
    accent: 'green',
    title: 'Community health camp',
    caption: 'On-site vitals check and medical consultation during a neighborhood camp.',
    pos: 'center 62%',
    orientation: 'portrait',
  },
  {
    id: 'field-care',
    src: '/images/cmpf-field-care.webp',
    alt: 'Health staff and CMPF coordinators assisting senior residents at an outdoor care desk',
    tag: 'Senior Care',
    accent: 'cyan',
    title: 'Older people & health consultation',
    caption: 'Qualified medical partners and coordinators helping seniors with checkups and referrals.',
    pos: 'center 60%',
    orientation: 'portrait',
  },
  {
    id: 'field-team',
    src: '/images/cmpf-field-team.webp',
    alt: 'Verified CMPF volunteer team lined up beside the Banjara Hills outreach banner',
    tag: 'Volunteer Team',
    accent: 'green',
    title: 'Verified volunteer team',
    caption: 'Trained community members serving across ward camps and citizen helpdesks.',
    pos: 'center 45%',
    orientation: 'team',
  },
];

export const SERVICES_PAGE_DATA = {
  eyebrow: 'Services',
  title: 'Practical support & trusted referrals.',
  lead: 'Find practical community support or guidance on where to turn. Depending on your situation and local availability, CMPF may connect you with a verified volunteer, qualified professional, partner organization, or official service.',
  coverageNote:
    'Enter where the person or incident is located, even if you are reporting from somewhere else. CMPF uses that location to route the request to an authorized coordinator covering the area. The coordinator considers urgency, safety, skills, and availability when arranging support or making a referral.',
  categories: [
    {
      id: 'emergency-road',
      badge: 'Urgent Coordination',
      title: 'Emergency, road & disaster support',
      items: [
        {
          name: 'Emergency help',
          detail:
            'After contacting the appropriate emergency service, you may be able to request coordination support, such as connecting with an approved service or helping family members find the right point of contact.',
        },
        {
          name: 'Road and transport help',
          detail:
            'If you are stranded or facing a vehicle problem, CMPF may guide you to an appropriate roadside or transport service. For a serious crash or immediate traffic danger, contact official emergency services first.',
        },
        {
          name: 'Rescue and disaster support',
          detail:
            'During floods, fires, or other disasters, CMPF may share verified official information or coordinate approved relief support, such as essential supplies or shelter referrals. Rescue and evacuation are led by the appropriate authorities.',
        },
      ],
    },
    {
      id: 'personal-safety',
      badge: 'Safety & Vulnerable Care',
      title: 'Personal safety & support for vulnerable people',
      items: [
        {
          name: "Women's safety",
          detail:
            'Find appropriate support or reporting channels for harassment, stalking, domestic danger, or other safety concerns. Share a safe way to contact you when asking for help.',
        },
        {
          name: 'Child safety',
          detail:
            "Find the appropriate police or child protection channel for a missing child, suspected abuse, or another serious concern. Keep the child's identity and location private when sharing information.",
        },
        {
          name: 'Older people and vulnerable adults',
          detail:
            'CMPF may help connect someone with local support for essential needs, hospital visits, or contact with family, depending on the circumstances and available volunteers or partners.',
        },
        {
          name: 'Personal safety',
          detail:
            'If someone feels unsafe, CMPF can help identify an appropriate official contact or support service. Contact emergency services immediately if a threat is active.',
        },
        {
          name: 'Missing persons',
          detail:
            "Contact the police or appropriate authority promptly. CMPF may help coordinate lawful follow-up or share approved, verified information while protecting the person's privacy.",
        },
        {
          name: 'Crime and public safety',
          detail:
            'Find where to report theft, assault, threats, or other public-safety incidents. Official authorities handle investigation and enforcement.',
        },
      ],
    },
    {
      id: 'medical-blood',
      badge: 'Healthcare Partners',
      title: 'Medical & blood support',
      items: [
        {
          name: 'Medical and hospital coordination',
          detail:
            'CMPF may help you find the relevant hospital contact, approved transport provider, or practical support for a hospital visit. Qualified healthcare professionals handle diagnosis and treatment.',
        },
        {
          name: 'Blood support',
          detail:
            'Where available, CMPF can help coordinate a request after verification through an approved blood centre. Authorized staff may contact available donors who have opted in. The centre handles donor eligibility, testing, and clinical decisions.',
        },
      ],
    },
    {
      id: 'scams-consumer',
      badge: 'Digital & Consumer Guidance',
      title: 'Scams, fraud & consumer concerns',
      items: [
        {
          name: 'Online scams and digital fraud',
          detail:
            'If you receive a suspicious message or suspect online fraud, CMPF can point you to the appropriate official reporting channel. Keep passwords, one-time codes, and payment credentials private.',
        },
        {
          name: 'Financial fraud',
          detail:
            'If you suspect an unauthorized payment or other financial fraud, contact your bank or payment provider promptly through its official channels. CMPF may help you identify where else to report the matter.',
        },
        {
          name: 'Product or food safety concerns',
          detail:
            'CMPF can guide you to the relevant consumer or food-safety authority for concerns about suspected adulteration or unsafe products. Share confirmed information and avoid circulating unverified accusations.',
        },
      ],
    },
    {
      id: 'community-referrals',
      badge: 'Civic Assistance',
      title: 'Community support & referrals',
      items: [
        {
          name: 'Community assistance',
          detail:
            'CMPF may help vulnerable families or local groups find practical support, partner services, or the appropriate public office for a community concern.',
        },
        {
          name: 'Volunteer assistance',
          detail:
            'Where a request is suitable, CMPF may match it with a verified volunteer whose approved role, training, and availability fit the situation.',
        },
        {
          name: 'Information and awareness',
          detail:
            'Find verified public updates, safety awareness information, and guidance on available services.',
        },
        {
          name: 'Legal and official referrals',
          detail:
            'CMPF can help you identify a relevant government office, reporting channel, or qualified legal professional. If you need legal advice, consult an appropriately qualified professional.',
        },
        {
          name: 'Campaigns and community service',
          detail:
            'Explore published health camps, blood donation drives, relief activities, and other community initiatives. Check event details before travelling.',
        },
      ],
    },
  ],
  accountability: [
    {
      title: 'Volunteer verification',
      body: 'If someone claims to represent CMPF and you are unsure, contact the official desk at cmpfsupport@gmail.com to ask for verification before sharing personal information.',
    },
    {
      title: 'Complaints and grievances',
      body: 'Sign in and use your portal complaint desk to report suspected misuse, inappropriate conduct, or a problem with CMPF service. Include your request reference and share sensitive details only through the designated private channel.',
    },
  ],
  afterRequest:
    'Once CMPF receives your request, you will see a reference number. A coordinator may ask for more information, arrange suitable support, or refer you to the appropriate service. Sign in to track updates and any next steps. Assistance depends on local coverage, verification, safety, and whether suitable people or services are available.',
};

export const INITIATIVES_PAGE_DATA = {
  eyebrow: 'Initiatives',
  title: 'Health camps, blood drives & neighborhood service.',
  lead: 'Find health camps, blood donation drives, safety awareness programmes, and community service activities. CMPF brings together residents, volunteers, professionals, and partner organizations to address local needs.',
  types: [
    {
      title: 'Health camps',
      body: 'Attend a community health camp for checks, consultations, or health education. Qualified healthcare partners handle consultations, clinical decisions, and medical records. For serious or urgent symptoms, contact an appropriate healthcare or emergency service.',
    },
    {
      title: 'Blood donation drives',
      body: 'Find a scheduled drive organized with an approved blood centre. Centre staff assess donor eligibility and manage collection and testing. If you need blood for a patient, contact the treating hospital or an approved blood centre directly.',
    },
    {
      title: 'Safety and awareness programmes',
      body: 'Take part in community sessions on road safety, scam awareness, emergency preparedness, or how to find the right reporting channel.',
    },
    {
      title: 'Food, clothing & essential supplies',
      body: 'Find local activities that collect or distribute essentials. Check who the activity is for, how distribution works, and which items are needed before bringing supplies.',
    },
    {
      title: 'Cleanliness & neighbourhood service',
      body: 'Join an organized activity to care for a public space or address a shared local need, with clear volunteer instructions and meeting points.',
    },
    {
      title: 'Education & community learning',
      body: 'Explore workshops, learning activities, and educational support programmes listed on upcoming community schedules.',
    },
    {
      title: 'Disaster relief & recovery support',
      body: 'Where organized with appropriate partners or authorities, CMPF may coordinate essential supplies, volunteer logistics, or approved relief activities. Follow official instructions during an emergency.',
    },
  ],
  attendSteps: [
    {
      step: '01',
      title: 'Choose an event',
      detail: 'Check the location, date, participation requirements, accessibility information, and available places in Live Updates.',
    },
    {
      step: '02',
      title: 'Register if required',
      detail: 'Use your citizen account or registration option on the event listing before travelling.',
    },
    {
      step: '03',
      title: 'Prepare for the day',
      detail: 'Check where to arrive, when check-in opens, and what to bring. Contact the organizer if you have access needs.',
    },
    {
      step: '04',
      title: 'Manage your registration',
      detail: 'Check your account for venue or timing updates, and withdraw early if you can no longer attend.',
    },
  ],
  statuses: [
    { label: 'Registration open', note: 'Follow the instructions on the event listing to join.' },
    { label: 'Full or registration closed', note: 'Check back for updates or browse other local initiatives.' },
    { label: 'Postponed or cancelled', note: 'Review the latest notice for a revised date, venue, or participant guidance.' },
    { label: 'Concluded', note: 'Published summaries may highlight participation figures and outcomes.' },
    { label: 'No upcoming events listed', note: 'Check Live Updates regularly for newly scheduled camps.' },
  ],
};

export const HOW_IT_WORKS_DATA = {
  eyebrow: 'How It Works',
  title: 'From request intake to verified coordination.',
  lead: 'If you or someone nearby needs help, CMPF helps identify the right next step — practical support from a verified volunteer, connection to a qualified professional, or referral to an official service.',
  steps: [
    {
      num: '01',
      phase: 'Phase 1 · Discovery',
      title: 'Check what help is available in your area',
      body: 'Look up coverage where help is needed. If online intake is unavailable for your area or situation, use official emergency or referral contacts.',
      tip: 'Coverage varies by locality; urgent physical emergencies always go to emergency services first.',
    },
    {
      num: '02',
      phase: 'Phase 1 · Intake',
      title: 'Submit a request for yourself or someone else',
      body: 'Choose the type of help needed, briefly describe what happened, share urgency and a safe callback contact, and confirm the incident location — even if reporting from elsewhere.',
      tip: 'Provide the location of the person needing help so local coordinators can respond.',
    },
    {
      num: '03',
      phase: 'Phase 2 · Confirmation',
      title: 'Check that CMPF received your request',
      body: 'Once submitted, you receive a request reference number. Keep it for follow-up and sign in via Email OTP to view updates.',
      tip: 'If your connection drops before seeing confirmation, check My Requests first before retrying.',
    },
    {
      num: '04',
      phase: 'Phase 2 · Triage',
      title: 'CMPF checks details & assesses urgency',
      body: 'An authorized coordinator reviews risk level and may reach out to confirm location or changes. If the situation turns dangerous while waiting, call official emergency services immediately.',
      tip: 'High-risk medical or safety danger escalates straight to official public authorities.',
    },
    {
      num: '05',
      phase: 'Phase 3 · Dispatch',
      title: 'CMPF routes your request based on location',
      body: 'Confirmed incident coordinates or locality route your request to an authorized local coordinator covering that area, matching urgency, safety, and volunteer skills.',
      tip: 'If the person moves to another neighborhood, update your request so routing stays accurate.',
    },
    {
      num: '06',
      phase: 'Phase 3 · Action',
      title: 'CMPF coordinates support or gives a referral',
      body: 'Where local help is available, a coordinator connects you with a verified volunteer acting within their training, a qualified professional, an approved partner, or an official authority.',
      tip: 'Volunteers operate strictly within assigned duties and never impersonate enforcement agencies.',
    },
    {
      num: '07',
      phase: 'Phase 4 · Closure',
      title: 'Follow your request & share any changes',
      body: 'Track statuses (received, under review, more details needed, referred, or closed), update contact changes, or raise a concern if something goes wrong.',
      tip: 'When a case concludes, you can inspect the recorded outcome inside your portal.',
    },
  ],
  examples: [
    {
      id: 'older-neighbour',
      tag: 'Neighborhood Care',
      title: 'Help for an older neighbour',
      body: 'Submit a request on their behalf for practical local assistance. CMPF confirms the details and may connect them with suitable support or guide them to an appropriate service.',
      flow: ['Submit for neighbour', 'Coordinator confirms locality', 'Verified local help or referral'],
      image: '/images/cmpf-field-care.webp',
      pos: 'center 62%',
    },
    {
      id: 'blood-support',
      tag: 'Clinical Coordination',
      title: 'Blood support',
      body: 'Where available, CMPF verifies a request through an approved centre and may coordinate with available opted-in donors. The centre makes all clinical decisions.',
      flow: ['Submit patient centre request', 'Verified with blood centre', 'Opted-in donor outreach'],
      image: '/images/cmpf-field-camp.webp',
      pos: 'center 68%',
    },
    {
      id: 'online-fraud',
      tag: 'Digital Safety',
      title: 'Suspected online fraud',
      body: 'CMPF guides you to the appropriate official reporting channel. Share only details needed for the referral and keep passwords, OTPs, and payment credentials private.',
      flow: ['Describe suspicious activity', 'Credentials kept private', 'Guided to official cyber desk'],
      image: '/images/cmpf-field-awareness.webp',
      pos: 'center 56%',
    },
  ],
  privacyNote:
    'CMPF handles help requests privately. Authorized people receive only the case and location details needed for their role. Submitting a request generates a reference confirming receipt; availability and response times vary, and assistance cannot be guaranteed.',
};

export const GET_INVOLVED_DATA = {
  eyebrow: 'Get Involved',
  title: 'Give hours, skills, or community partnership.',
  lead: 'Give a few hours at a local event, share a professional skill, support a community initiative, or partner with CMPF in your neighborhood.',
  volunteerWays: [
    'Support local events: Help participants navigate health camps, assist at registration tables, or coordinate supplies and logistics.',
    'Contribute behind the scenes: Help prepare awareness materials, support language access, or assist with community coordination.',
    'Help with approved community requests: After completing role verification and checks, assist local requests within your training.',
  ],
  volunteerSteps: [
    {
      step: '01',
      title: 'Send an application',
      body: 'Tell us your area, languages, skills, availability, and preferred role during volunteer registration.',
    },
    {
      step: '02',
      title: 'Complete relevant checks',
      body: 'CMPF reviews applications against local needs and verifies identity and experience through private channels.',
    },
    {
      step: '03',
      title: 'Complete orientation & training',
      body: 'Learn the CMPF code of conduct, respectful communication, data privacy, and safety escalation.',
    },
    {
      step: '04',
      title: 'Receive an assignment',
      body: 'Begin field duties only after CMPF confirms your role, briefing, reporting time, and coordinator.',
    },
    {
      step: '05',
      title: 'Stay available & keep training current',
      body: 'Keep your availability and contact info updated. Step back and contact your coordinator for unsafe tasks.',
    },
  ],
  tracks: [
    {
      title: 'Contribute as a community professional',
      body: 'Healthcare, legal, education, counselling, technology, or accessibility professionals can offer skills within their credentials and an approved CMPF role. Qualified professionals always handle clinical work.',
      cta: 'Apply via Volunteer Portal',
      to: '/register/volunteer',
    },
    {
      title: 'Partner with CMPF',
      body: 'Community groups, healthcare providers, schools, and nonprofits can propose joint health camps, provide event venues, or strengthen local specialist referral pathways.',
      cta: 'Explore Donor / Partner Track',
      to: '/register/donor',
    },
    {
      title: 'Support an initiative',
      body: 'Contribute essential supplies, transport, or financial support through official CMPF channels. Verified donors receive official receipts for reconciled contributions.',
      cta: 'Register as Donor',
      to: '/register/donor',
    },
  ],
  faqs: [
    {
      q: 'Can I help if I have limited time?',
      a: 'Yes. Share when you are available. Depending on local needs, you may help at a single camp or short assignment.',
    },
    {
      q: 'Can I volunteer without a professional qualification?',
      a: 'Many event and community roles rely on practical skills and task-specific orientation. Specialist clinical or legal duties require formal credentials.',
    },
    {
      q: 'Can I choose my area or the type of work I do?',
      a: 'You can share preferences; final assignments match local needs, availability, completed training, and role scope.',
    },
    {
      q: 'What if applications are closed in my area?',
      a: 'Check Live Updates for open public events or contact cmpfsupport@gmail.com to ask about upcoming drives.',
    },
    {
      q: 'How do I raise a concern while volunteering?',
      a: 'Contact your event coordinator for assignment support, or use the portal complaints channel to report suspected misuse or conduct concerns.',
    },
  ],
};

export const ABOUT_PAGE_DATA = {
  eyebrow: 'About Us',
  title: 'People protect people, responsibly.',
  whoWeAre:
    'When someone needs help, figuring out whom to contact can be difficult. Common Man Protection Force (CMPF) is building a community support network to help people find the right next step — bringing together verified volunteers, qualified professionals, partner organizations, and official services.',
  mission:
    'To help people find appropriate support when they face a difficult situation, while respecting their safety, privacy, and dignity.',
  vision:
    'A community where people know where to turn for help and have a safe, responsible way to support one another.',
  whatWeDo:
    "CMPF's approach is to understand what happened, verify the information, and work out what kind of help is appropriate. Depending on local availability, CMPF connects someone with a verified volunteer, guides them to a qualified professional, or refers them to the relevant official authority — from helping an older neighbour to guiding a family toward an approved blood centre or fraud reporting desk.",
  workResponsibly:
    'Volunteers take on duties that match their training and authorization. CMPF handles personal information privately and shares it only with people authorized to use it. This platform does not confer police or enforcement authority; in an emergency, always contact official emergency services first.',
};
