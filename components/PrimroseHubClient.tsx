'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Phone, Star, Users, Target, TrendingUp, Calendar, CheckCircle2, Circle } from 'lucide-react';

// Import Google Fonts
const fontImport = `
@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,200;0,400;0,600;0,700&family=Poppins:wght@300;400;500;600&display=swap');

/* Force strong contrast within Primrose hub — overrides inherited text-white from dark app shell */
.primrose-hub-root { color: #111827; }
.primrose-hub-root p,
.primrose-hub-root li,
.primrose-hub-root span,
.primrose-hub-root td,
.primrose-hub-root th,
.primrose-hub-root label { color: inherit; }
.primrose-hub-root .text-gray-400 { color: #4b5563 !important; }
.primrose-hub-root .text-gray-500 { color: #374151 !important; }
.primrose-hub-root .text-gray-600 { color: #1f2937 !important; }
.primrose-hub-root .text-gray-700 { color: #111827 !important; }
.primrose-hub-root .text-gray-800 { color: #0f172a !important; }
.primrose-hub-root .text-gray-900 { color: #030712 !important; }
.primrose-hub-root .text-white { color: #ffffff !important; }
.primrose-hub-root .text-sm { font-size: 0.875rem; }
.primrose-hub-root .text-xs { font-size: 0.75rem; }
`;

const locations = [
  {
    id: 318,
    acronym: 'PSB',
    name: 'Burlington',
    city: 'Burlington, MA',
    address: '10 Greenleaf Way, Burlington, MA 01803',
    phone: '(781) 265-4400',
    website: 'https://www.primroseschools.com/schools/burlington',
    aclUrl: '/clients/PSB',
    gbpMapUrl: 'https://maps.google.com/?cid=ChIJj1tbJayf44kRNLCHGndhtP4',
    notionUrl: 'https://notion.so/329ca865-e197-813f-83cf-f7186db7525b',
    gbpRating: 4.8,
    gbpReviews: 37,
    enrolled: 99,
    capacity: 177,
    target: 160,
    tuitionTier: 'high',
    targetMarkets: [
      { name: 'Burlington', income: 146436, asian: 14.5, degree: 58.2, censusUrl: 'https://www.census.gov/quickfacts/burlingtontownmassachusetts' },
      { name: 'Lexington', income: 219402, asian: 33.0, degree: 85.0, censusUrl: 'https://www.census.gov/quickfacts/lexingtontownmassachusetts' },
      { name: 'Bedford', income: 172400, asian: 18.0, degree: 69.0, censusUrl: 'https://www.census.gov/quickfacts/bedfordtownmassachusetts' }
    ],
    messagingAngle: 'Reputation recovery + academic excellence positioning. Target Lexington/Bedford families (wealthy, education-focused, heavy Asian/Indian demographics). Overcome "too far" perception.',
    primaryChallenge: 'Word-of-mouth broke down under bad principal era. Culture recovered, enrollment hasn\'t.',
    notes: 'Had a bad principal a couple years ago — damaged culture, killed word-of-mouth. New principal in place, culture recovered, but referrals never bounced back. Lexington parents (10 min away) think Burlington is "too far." Asian/Indian families major segment.',
    services: ['SEO', 'Command', 'Blueprint', 'PaidMedia']
  },
  {
    id: 16393,
    acronym: 'PSW',
    name: 'Woburn',
    city: 'Woburn, MA',
    address: '168 Lexington St, Woburn, MA 01801',
    phone: '(781) 497-8388',
    website: 'https://www.primroseschools.com/schools/woburn',
    aclUrl: '/clients/PSB',  // All 3 locations consolidated under PSB
    gbpMapUrl: 'https://maps.google.com/?cid=ChIJIdEq_A5144kRIaz6fS1gIrQ',
    notionUrl: null,
    gbpRating: 5.0,
    gbpReviews: 19,
    enrolled: 131,
    capacity: 177,
    target: 160,
    tuitionTier: 'high',
    targetMarkets: [
      { name: 'Woburn', income: 111185, asian: 8.5, degree: 45.4, censusUrl: 'https://www.census.gov/quickfacts/woburnmassachusetts' },
      { name: 'Winchester', income: 218176, asian: 15.7, degree: 78.4, censusUrl: 'https://www.census.gov/quickfacts/winchestertownmassachusetts' }
    ],
    messagingAngle: 'Elite/status framing for Winchester families (social prestige motivation, not academic). Quality + safety + reliability for Woburn base.',
    primaryChallenge: 'Opened during COVID. Building awareness in a blue-collar town while targeting affluent Winchester.',
    notes: 'Opened during COVID. Town itself is blue-collar — majority of students from Winchester (wealthier neighbor). Winchester families less motivated by academics, more by social status — "elite," "superior offer" messaging works.',
    services: ['SEO', 'Command', 'Blueprint', 'PaidMedia']
  },
  {
    id: 16394,
    acronym: 'PSC',
    name: 'Chelmsford',
    city: 'Chelmsford, MA',
    address: '205 North Rd, Chelmsford, MA 01824',
    phone: '(978) 710-6123',
    website: 'https://www.primroseschools.com/schools/chelmsford',
    aclUrl: '/clients/PSB',  // All 3 locations consolidated under PSB
    gbpMapUrl: 'https://maps.google.com/?cid=ChIJv_ITEUGj44kR-63MQdAwZ-Y',
    notionUrl: null,
    gbpRating: 4.5,
    gbpReviews: 37,
    enrolled: 136,
    capacity: 177,
    target: 160,
    tuitionTier: 'lower',
    targetMarkets: [
      { name: 'Chelmsford', income: 140519, asian: 9.1, degree: 54.6, censusUrl: 'https://www.census.gov/quickfacts/chelmsfordtownmassachusetts' },
      { name: 'Westford', income: 187198, asian: 21.7, degree: 72.0, censusUrl: 'https://www.census.gov/quickfacts/westfordtownmassachusetts' }
    ],
    messagingAngle: 'Value + quality balance. Price-conscious messaging for Chelmsford base. Premium academic framing for Westford expansion.',
    primaryChallenge: 'Maintaining momentum under new ownership (acquired 2.5yr ago). Different community culture. Price-sensitive market.',
    notes: 'Purchased by Kate ~2.5yr ago from another Primrose franchisee. Different culture/community — required adjustment. Chelmsford families (blue-collar) fill the school; Westford (wealthier) is expansion target. Lower tuition tier than Burlington/Woburn.',
    services: ['SEO', 'Command', 'Blueprint', 'PaidMedia']
  }
];

const calls = [
  {
    date: 'December 3, 2026',
    type: 'Growth Working Session — LSA Pilot + Corporate Transition',
    attendees: 'Zu Vuong (GYC Blueprint) · Kate Latham (Primrose Burlington/Woburn/Chelmsford)',
    duration: '39 minutes',
    summary: 'M3 accidentally re-triggered Kate\'s onboarding flow, but the session produced a meaningful growth plan. Kate approved testing Google Local Services Ads under the franchisees\' independent legal entities, reported that SEO/AIO/GBP now generate 52% of leads versus 27% when GYC started, and identified Primrose\'s interim-CEO transition as a potentially favorable corporate outreach window.',
    topics: [
      { heading: 'Google LSA / Search Pilot Approved', detail: 'Kate approved an attempt to create Google advertising infrastructure under each franchisee legal entity and DBA. Zu collected initial intake data and plans to start around $200 per location after Christmas for January demand. If LSA verification cannot work without direct GBP control, the fallback is Google Search ads.' },
      { heading: 'Corporate Leadership Transition', detail: 'Primrose is private-equity owned and operating under a temporary CEO after former CEO David Berg departed following a late-stage cancer diagnosis. Kate believes the interim CEO is less tied to legacy partnerships and said now may be a very good time for Bruce to open a conversation. She will locate and share the CEO\'s contact information.' },
      { heading: 'GYC Organic Visibility Impact', detail: 'Total leads have declined steadily since August, but Kate\'s manual attribution shows SEO/AIO/GBP sources growing from roughly 27% of leads when GYC started to 52% last month. Website forms retain source data and school staff ask phone leads how they heard about the school.' },
      { heading: 'Corporate Ad Restrictions Tightened', detail: 'Another regional Primrose reportedly got in trouble for having a parent run social ads. Kate\'s defense is that GYC publishes organically and then boosts posts, which schools are allowed to do. Corporate-approved Drive Social is the only path for local Google ads, but Kate refuses to fund non-customizable copy and imagery she considers poor.' },
      { heading: 'Franchisee-Controlled Assets', detail: 'Burlington operates as STARZ Learning Corporation, Chelmsford as ARCH Learning Corp, and Woburn as Douglas Learning Corp, each doing business as its Primrose location. Curt Van Emon is an owner across all three. The franchisees also control primroseburlington.com, primrosechelmsford.com, and primrosewoburn.com through GoDaddy; the domains currently redirect to corporate pages.' },
      { heading: 'Yext / GBP Workaround', detail: 'Direct GBP manager access remains blocked, but Kate authorized GYC to use the schools\' Yext login. Yext permits Google Business Profile posting and provides more data than GYC previously expected. Zu will obtain the login from Sebastian and test what can be operated through it.' },
      { heading: 'M3 Publishing Setup', detail: 'Kate had already scheduled a Kindergarten Showcase post in M3. Zu enabled test auto-generation for Facebook and Instagram, showed how media pulls from the image optimizer, and asked Kate to clean and separate assets by location. The same preferences still need to be configured for Woburn and Chelmsford.' },
      { heading: 'ProCare to LineLeader Migration', detail: 'Primrose announced it will end its ProCare partnership and move to LineLeader by the next school year, sometime before September 2027. Exact timing is unknown. This could improve reporting and create a future CRM integration opportunity.' },
      { heading: 'Tour Analyzer Blocker', detail: 'Kate still has no campus-visit recordings. Rachel and Mackenzie promised voice recordings but have not delivered them, so Tour Analyzer work remains blocked.' },
    ],
    quotes: [
      '"Last month it was like 52% of our leads were from those sources, up from 27% when we first started with you guys." — Kate Latham',
      '"Now is potentially a very good time for that." — Kate Latham, on outreach to Primrose\'s interim CEO',
      '"I\'m not willing to spend our marketing dollars with [Drive Social], because we\'re not able to customize any of the copy, any of the imaging." — Kate Latham',
      '"Let me know what you need as far as paperwork, and I can get it over to you." — Kate Latham',
    ],
    actionItems: [
      { text: 'Zu: Send LSA verification checklist and create M3 document-upload tasks', done: false },
      { text: 'Kate: Supply owner ID, registrations, childcare licenses, insurance documents, and current liability insurer', done: false },
      { text: 'Zu: Obtain Yext login from Sebastian and test GBP posting / LSA usefulness', done: false },
      { text: 'Kate: Find and share the interim Primrose CEO contact information', done: false },
      { text: 'Bruce/GYC: Decide whether to approach the interim CEO during the leadership transition', done: false },
      { text: 'Kate/Rachel/Mackenzie: Supply campus-visit recordings for Tour Analyzer', done: false },
      { text: 'Kate/Zu: Configure M3 social calendars for Woburn and Chelmsford and clean location image folders', done: false },
      { text: 'GYC: Prepare January kindergarten-enrollment creative options', done: false },
    ]
  },
  {
    date: 'June 23, 2026',
    type: 'Corporate C-Suite Pitch',
    attendees: 'Sebastian Estrada (GYC), Bruce Spurr (GYC CEO), Kate Latham, Rachel Van Emon, Greg Foglesong (CCO, Primrose Corporate), Andrea Freeman (VP Marketing, Primrose Corporate)',
    duration: '114 minutes',
    summary: 'The pivotal meeting. Kate organized this introduction between GYC and Primrose corporate executives. Functioned as a full pitch without being framed as one. Bruce walked through the Reputation Engine thesis, market math, AI/SEO strategy, and paid ads. Kate shared Drive agency benchmarks that GYC used to destroy the competition in real time.',
    topics: [
      { heading: 'Reputation Engine Thesis (40+ minutes)', detail: 'Bruce walked Greg and Andrea through the full GYC playbook: 45+ reviews is game-changing (market avg is 28-29). 100+ reviews lets clients cut media spend in half or eliminate it. Below 4.2 stars, ChatGPT ignores you. Tour conversion: 30-40% for logistical tours vs. 90% for relationship-based campus visits. Market math: 25,000 people = 1,400 kids aged 0-4, with 4-6% actively looking at any given time.' },
      { heading: 'Competitive Benchmark Revealed', detail: 'Kate shared Drive agency results: 25 million impressions, 489 clicks across 31 schools at $2,100/month average. That is $107/click. Bruce: "That\'s insane. You might have gotten 5 leads at $10,000 per lead." This single data point destroyed Drive and Eulerity\'s credibility in front of Primrose\'s own CCO. Kate confirmed GYC\'s stats "far exceeded" both pilot agencies.' },
      { heading: 'AI & SEO Strategy', detail: 'Greg asked pointed questions about AI optimization. Bruce explained: what ranked on Google Maps overlaps 60-80% with what AI platforms look for. AI emphasizes trust signals over keywords. First-mover advantage is significant and hard to displace. Key AI platforms: ChatGPT (dominant), Google Summaries/Gemini, Perplexity, Claude. 8 key directories still matter (Yellow Pages included). Schema markup, Apple Maps citations, and review velocity are critical.' },
      { heading: 'Paid Ads Pivot', detail: 'Meta ad costs have surged (GYC average: $1/click to $14/click industry-wide). Google Search ads being phased out. GYC pivoting to Google Local Service Ads (pay-per-lead, phone-heavy) and Meta for engagement. $10-15/day Meta budget for influence; $50-80/day for conversion campaigns. AI-generated creative discussed (including AI children imagery).' },
      { heading: 'Corporate Access Constraints', detail: 'Kate and Rachel have no direct GBP access (goes through Yext or corporate contact Katie). No website backend access. Google Ads managed by Primrose corporate (soon to be outsourced). Facebook/Instagram access is page-level only. Corporate controls brand, copy, and platforms across 590 locations.' },
      { heading: 'Brand Exclusivity Question', detail: 'Andrea (VP Marketing) raised concern: "We don\'t like agencies working with competitors." Bruce positioned GYC as brand-compliant and franchisee-focused. GYC has worked with Goddard, Kiddie Academy, Lightbridge, and other national brands — experience handling brand standards.' },
      { heading: "Sebastian's Technical Close", detail: 'At the end, Sebastian gave Greg exactly what he needed for the Friday dinner with Kate/Rachel: (1) Manager access to Google Business Profile for daily posting, review responses, and local connections. (2) Admin access to Google Ads accounts or permission to create new ones funded by franchisees. (3) Permission to add schema code to location websites for AI optimization.' },
    ],
    quotes: [
      '"The stats you shared today far exceed what they saw from the two pilots they just finished." — Kate Latham',
      '"I am hook, line, and sinker interested now in seeing what else we can do." — Rachel Van Emon',
      '"Every client we\'ve ever had that\'s gotten to 100+ reviews has been able to cut their media cost in half or more." — Bruce Spurr',
      '"$107 a click. That\'s insane! That\'s terrible. You might have gotten 5 leads at $10,000 per lead." — Bruce Spurr',
    ],
    actionItems: [
      { text: 'Kate/Rachel: Friday June 27 dinner with Greg to discuss the 3 access asks', done: true },
      { text: 'Sebastian: Send reviews generation + response playbooks to Kate', done: false },
      { text: 'Follow-up meeting week of July 10 to discuss expanded services and bundled pricing', done: true },
    ]
  },
  {
    date: 'June 29/30, 2026',
    type: 'Core Package Upgrade + Corporate Pilot',
    attendees: 'Bruce Spurr (GYC CEO), Sebastian Estrada (GYC), Kate Latham, Rachel Van Emon',
    duration: '53 minutes',
    summary: 'The upgrade call. Kate and Rachel committed to Core package for all 3 locations ($2,398/mo, 6-month commitment, July 1 start). Kate volunteered her locations as the Primrose corporate pilot — unprompted. Bruce committed to contact Greg that day. Co-op deadline (July 1) created the urgency GYC needed.',
    topics: [
      { heading: 'Core Package Details Confirmed', detail: 'Includes: SEO/AIO, heat maps, GBP optimization, Meta ad campaign management (GYC creates templates, Kate approves, GYC runs), M3 platform (automated tasks, brand studio, competitive analysis, weekly heat maps, teammate access), Blueprint training (ad creative, monthly workshops, tour sales training, GBP management, email campaigns), daily GBP posting (pending access), photo optimization and auto-tagging, Facebook/Instagram posting automation (mid-August), Meta ad automation (mid-late September), email campaign templates to activate 3,500+ lead database. Does NOT include media budgets (Kate pays Meta directly). Recommended Meta: $450/mo per location.' },
      { heading: 'Primrose Co-Op Shutdown (Key Timing)', detail: 'Primrose\'s market-level business co-op ends July 1. Franchisees must choose from two approved agencies (Drive and Eulerity) — both of which Kate/Rachel are dissatisfied with based on their terrible results. Kate does not want to wait for Primrose corporate to approve a third option and is moving with GYC regardless.' },
      { heading: 'Kate Volunteers the Pilot', detail: 'Kate: "Let us be the pilot. Give them some management access, and then you can see what it does for us." Kate volunteered her 3 locations as GYC\'s pilot with Primrose corporate (590 schools). GYC did not have to ask. She did it herself. This is the result of trust built over ~18 months.' },
      { heading: 'GBP Access Strategy', detail: 'No direct GBP access. Workaround: manual posting via Katie (Primrose corporate contact) until corporate grants manager access. Plan is to make this annoying enough that Kate makes the direct ask to corporate. Kate willing to say: "Here\'s what we need, here\'s why, here\'s the value." Bruce to contact Greg directly with heat map results.' },
      { heading: 'Kate\'s Advice to Bruce on Approaching Greg', detail: '"I wouldn\'t come at them with the ask. Just be an offer of help. Here\'s what we can do for you guys. Here\'s what we\'ve already done for us. You guys have the results." Don\'t lead with GBP access request. Lead with value, heat maps, results, pilot offer.' },
      { heading: 'Budget Concern Flagged', detail: 'Kate concerned about Meta budget: current $450/mo total across all locations vs. recommended $450/mo per location. Resolved by agreeing to start at current budget and scale as results come in. Realistic projection: 3-12 enrollments per month from paid ads.' },
      { heading: 'Other Platform Access', detail: 'Yext: Kate granted Sebastian access (pushes to all directories except Manta). Bing and Apple Maps controlled by corporate. Bruce wants Kate to claim Bing directly (important for ChatGPT search). Facebook/Instagram: page-level access only, Kate runs ads via personal account.' },
    ],
    quotes: [
      '"Let us be the pilot. Give them some management access, and then you can see what it does for us." — Kate Latham',
      '"I wouldn\'t come at them with the ask. Just be an offer of help." — Kate Latham (advising Bruce on Greg)',
      '"I don\'t care if I can track it. I need to fill my schools, and one of them isn\'t, and that\'s the one we\'re working with you on." — Rachel Van Emon',
    ],
    actionItems: [
      { text: 'Bruce contact Greg (Primrose corporate) TODAY', done: true },
      { text: 'Core package agreement sent to Kate/Rachel (all 3 locations, July 1 start)', done: true },
      { text: 'Check Yext capabilities now that Sebastian has access', done: true },
      { text: 'Kate/Rachel: Review budgets and decide on Meta spend per location', done: true },
      { text: 'Kate: Make direct ask to Primrose corporate for GBP manager access', done: false },
    ]
  },
  {
    date: 'July 7, 2026',
    type: 'Blueprint Onboarding',
    attendees: 'Zu Vuong (GYC Blueprint), Sebastian Estrada (GYC Web/SEO), Kate Latham, Rachel Van Emon',
    duration: '50+ minutes',
    summary: 'First formal Blueprint onboarding session post-upgrade. Zu ran the Done With You kickoff while Sebastian simultaneously set up Facebook/Instagram access. Full enrollment mapping, geographic targeting, demographic strategy. Referral program and email gaps identified.',
    topics: [
      { heading: 'Enrollment Numbers (Current)', detail: 'Burlington: 99/177 (56% — #1 priority, largest gap). Woburn: 131/177 (74%). Chelmsford: 136/177 (77%). All 3 targeting 160 students (90% capacity). Total gap: 114 students across 531 total capacity. Note: July numbers slightly inflated — kids leaving end of August not yet counted. September numbers will be lower.' },
      { heading: 'Burlington Context', detail: 'Had a bad principal 2-3 years ago who damaged culture. Has since been replaced. New principal in place, happy teachers, happy families — culture has fully recovered. BUT word-of-mouth never recovered. Previously, word of mouth was what kept Burlington full. Families stopped recommending during bad principal era. That trust has not been rebuilt enough to fill the school. Lexington parents (10 min away) perceive Burlington as too far — a geography/awareness problem.' },
      { heading: 'Geographic Targeting by Location', detail: 'Burlington targets: Bedford and Lexington (wealthy, white-collar, education-focused, heavy Asian/Indian demographics). Woburn targets: Winchester primarily (wealthier neighbor, majority of current students), plus Lexington and Woburn. Winchester families motivated by social status/prestige rather than academic outcomes — "elite" framing. Chelmsford targets: Chelmsford itself (blue-collar base fills school), expanding into Westford (wealthier neighbor). Also markets to Billerica and Lowell.' },
      { heading: 'Demographics & Target Audience', detail: 'Large Asian and Indian population across all 3 schools. Lexington school system now 40% Asian — families moving in specifically for school quality. Winchester also heavily Asian. Rachel example: Indian family visited 8+ centers, came with notebook of questions, chose Primrose at $3,488/month. Win factors: cleanliness, quality, reliability. No scholarships, no sliding scale. Primrose targets families who can afford full tuition. Typically most expensive childcare in their markets.' },
      { heading: 'Why Families Choose Primrose', detail: 'Academic/character development outcomes (primary). Reliability — never closes last minute (competitors do). On-site chef, all meals provided. Uniforms (zero parent mental load). Large, bright, clean classrooms (increasingly cited in tours). Prestige/status (Winchester). Higher education values (Asian/Indian families). High-demand working parents (surgeons, executives) who need certainty.' },
      { heading: 'Meta Ads Setup (In Progress)', detail: 'Each location has its own Facebook page and ad account. Kate manages all ad accounts personally — corporate does national ads only. Pages claimed by Primrose corporate portfolio. Kate uses personal account to run ads. Sebastian successfully added to Burlington Facebook assets. Zu accepted Burlington page invite. Production team lead not yet added. Woburn and Chelmsford access still in progress. Facebook Pixel status: UNKNOWN — Kate does not know if one is installed.' },
      { heading: 'Email & Lead Nurture', detail: 'Using ProCare for both existing families and leads. Sending to leads minimum 1x/week. Content mix: developmental/educational content (potty training tips, parenting resources) alternating with enrollment CTAs (open houses, event invitations). Zu recommendation: always include a soft enrollment CTA even in educational emails. No campaigns currently going to existing families — opportunity to activate.' },
      { heading: 'Referral Program', detail: 'Exists on paper but has never been launched or marketed. Rachel: "I will give away a thousand bucks." Zu to share Bruce\'s referral program presentation as starting framework. Best timing: back-to-school season when families are settling into routines.' },
      { heading: 'Promotions Strategy', detail: 'No widespread discounts or limited-time offers. Partner group perk: registration fee waived for members of certain parent groups. Zu suggestion: referral program launch as the first formal promotion — easy win for fall.' },
    ],
    quotes: [
      '"Burlington had a bad principal a couple years ago — damaged culture, killed word-of-mouth. Culture recovered, but referrals never bounced back." — Kate Latham',
      '"Lexington school system is now 40% Asian — families moving in specifically for school quality." — Rachel Van Emon',
      '"I\'ll give away a thousand bucks." — Rachel Van Emon on launching referral program',
      '"Coming from a Vietnamese background, that was for us too — quality over everything. It\'s an investment." — Zu Vuong',
    ],
    actionItems: [
      { text: 'Complete Woburn + Chelmsford Facebook page/ad account access', done: false },
      { text: 'Investigate whether Facebook Pixel is installed on any location', done: false },
      { text: 'Zu: Share Bruce\'s referral program presentation with Kate/Rachel', done: false },
      { text: 'Zu: Walk Kate through M3 workspace features module (next session)', done: false },
      { text: 'Kate: Provide "what parents value" list per location for creative', done: false },
      { text: 'Zu: Email campaign review + add persistent enrollment CTA', done: false },
    ]
  },
  {
    date: 'July 15, 2026',
    type: 'Paid Media Onboarding',
    attendees: 'Zu Vuong (GYC), Zac Alcampo (GYC Creative Director), Sebastian Estrada (GYC Web/SEO), Kate Latham',
    duration: '~23 minutes',
    summary: 'Focused paid media onboarding. Sebastian walked Kate through the Meta Planner/content calendar — ads scheduled for Monday the 20th. Zac presented two advanced ad concepts (POV walkthrough + Google Earth zoom-in). Budget finalized across all three locations. Retargeting and lookalike audience strategy outlined. Lead list export request confirmed. Teacher of the Year press release flagged as a major amplification opportunity.',
    topics: [
      { heading: 'Content Calendar Walkthrough (Sebastian)', detail: 'Sebastian showed Kate the Meta Planner/content calendar. Ads for the 20th (Monday) are scheduled. Kate will inform in-school social media coordinators not to touch content they did not add — if they have questions, submit to GYC via Sebastian or Zu.' },
      { heading: 'Current Creative — Status', detail: 'One updated video creative reviewed. Going out as an organic post first on Monday, then converted to an ad. Each location gets a slightly different version. Kate\'s feedback: the AI classrooms aren\'t exactly what the real rooms look like, but "no parent looking at them is going to know that." Zac committed to getting it 1-to-1 but Kate confirmed it does the job.' },
      { heading: 'Advanced Ad Concepts (Zac)', detail: 'Zac presented two new formats: (1) POV/behind-the-scenes "runaround" ad — first-person walkthrough with voiceover script: "Looking for a childcare center that truly fuels your child\'s potential? At our center, we are completely screen-free. Every single day is packed with hands-on, brain-building activities that spark lifelong curiosity. Spaces are filling fast! Contact us today and book your personal tour!" — Requires specific room footage from Kate. (2) Google Earth zoom-in "hangout" ad — pulls Google Earth footage zooming out from the school. Needs: exterior building photo + walk-through video from entrance.' },
      { heading: 'Real Content vs. AI Content', detail: 'Kate has photo/video releases for real students and faculty (many staff have their own kids enrolled). She has a large library of real classroom photos and video — committed to uploading to Google Drive. Preferred order: real footage first; AI to fill gaps. Zac: "Please throw it all up there." AI kids were being used because most clients don\'t have releases — Primrose is an exception.' },
      { heading: 'Budget Finalized', detail: 'Burlington (56% occupancy, top priority): $25–30/day. Woburn: ~$10/day. Chelmsford: ~$10/day. Total in line with Rachel\'s $4,500/month cap. Organic posts go live Monday; ads follow a few days later once organic data is collected.' },
      { heading: 'Retargeting & Audience Strategy', detail: 'Phase 1: Broad data collection — let the algorithm learn from the accounts, ad sets, and content. Phase 2: Retargeting — last 90–120 days of leads that did NOT enroll. Phase 3: Lookalike audiences built from actual customer data (not Facebook\'s pre-built interest categories). Sebastian: "We let the system learn on what we have, and have it find more users like it."' },
      { heading: 'Lead List Request', detail: 'Kate has thousands of leads (not the ~600 Sebastian initially estimated). Sebastian wants: (1) Full lifetime lead list for broad audience data, (2) Last 120-day segment filtered by non-enrollment status, per location. Zu to add as M3 task items for Kate.' },
      { heading: 'Teacher of the Year — Amplification Opportunity', detail: 'A teacher at the Woburn location was just selected National Teacher of the Year. Primrose corporate is preparing the press release. Plan: share to Facebook + Instagram as organic posts when it drops; potentially amplify as an ad for community awareness. GYC to request a backlink from the corporate press release page back to the Woburn school website — a free SEO boost.' },
      { heading: 'Blueprint Drop + GBP Backlink', detail: 'Kate saw the latest Blueprint training drop and is working with head of sales Mackenzie (already on her Friday calendar) to record it — will submit via Google Form. On GBP: no direct access yet. When the Teacher of the Year press release goes live on the Primrose corporate site, the plan is to ask Primrose to add a backlink to the Woburn school page — this creates a high-authority backlink from the corporate domain.' },
    ],
    quotes: [
      '"They\'re not exactly spot-on for what the classrooms look like, but no parent looking at them is going to know that." — Kate Latham on AI creatives',
      '"If we have the imagery or footage that you need to produce the creative, fantastic. Would love for you to use our faculty, our students." — Kate Latham',
      '"A teacher at Woburn was just recently selected Teacher of the Year for the country." — Kate Latham',
      '"We let the system learn on what we have, and have it find more users like it." — Sebastian Estrada on lookalike strategy',
    ],
    actionItems: [
      { text: 'Kate: Upload Burlington building entrance + walk-through footage to Google Drive — notify Zac when done', done: false },
      { text: 'Kate: Upload real classroom photos and video to Google Drive — notify Zac when done', done: false },
      { text: 'Kate: Export lead lists per location — (1) lifetime list + (2) last 120 days, no-enrollment segment', done: false },
      { text: 'Kate: Inform in-school social media coordinators not to touch GYC-scheduled content', done: false },
      { text: 'Kate: Record Blueprint drop with Mackenzie (head of sales) — already on Friday calendar', done: false },
      { text: 'Zu: Add lead list export + building photo tasks to Kate\'s M3 workspace (per location)', done: true },
      { text: 'Sebastian/Zu: Complete Woburn + Chelmsford Facebook page and ad account access', done: false },
      { text: 'GYC Team: Monitor for Woburn Teacher of the Year press release — amplify with ads + social when it drops', done: false },
      { text: 'Sebastian: Confirm whether Facebook Pixel is installed on any Primrose location website', done: false },
    ]
  },
];
export default function PrimroseHubClient() {
  const [opportunityOpen, setOpportunityOpen] = useState(false);
  const [brandGuideOpen, setBrandGuideOpen] = useState(true);
  const [creativeStandardsOpen, setCreativeStandardsOpen] = useState(false);
  const [facebookTemplatesOpen, setFacebookTemplatesOpen] = useState(false);
  const [instagramTemplatesOpen, setInstagramTemplatesOpen] = useState(false);
  const [expandedCall, setExpandedCall] = useState<number | null>(null);
  const [clientOpsOpen, setClientOpsOpen] = useState(false);
  const [transcriptsOpen, setTranscriptsOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(true);

  const totalEnrolled = locations.reduce((sum, loc) => sum + loc.enrolled, 0);
  const totalCapacity = locations.reduce((sum, loc) => sum + loc.capacity, 0);
  const totalTarget = locations.reduce((sum, loc) => sum + loc.target, 0);
  const totalGap = totalTarget - totalEnrolled;
  const avgRating = (locations.reduce((sum, loc) => sum + loc.gbpRating, 0) / locations.length).toFixed(1);

  const getEnrollmentColor = (pct: number) => {
    if (pct < 65) return 'bg-red-500';
    if (pct < 90) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getEnrollmentBarColor = (pct: number) => {
    if (pct < 65) return 'bg-red-400';
    if (pct < 90) return 'bg-yellow-400';
    return 'bg-green-400';
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: fontImport }} />
      <div className="primrose-hub-root min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif', color: '#111827' }}>
        {/* Header */}
        <div className="bg-[#5e6738] text-white py-8 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl font-bold" style={{ fontFamily: 'Source Serif 4, serif' }}>
                PRIMROSE SCHOOLS
              </h1>
              <span className="bg-[#ff9e1b] text-white px-4 py-2 rounded-full text-sm font-semibold">
                PILOT — HIGH PRIORITY
              </span>
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1.5rem',flexWrap:'wrap',gap:10}}>
              <p className="text-lg" style={{margin:0}}>Brand Intelligence Hub</p>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                <a href="/clients/PSB" style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(255,255,255,0.2)',color:'#fff',padding:'6px 14px',borderRadius:8,textDecoration:'none',fontSize:13,fontWeight:600,border:'1px solid rgba(255,255,255,0.3)'}}>
                  📋 Full Client Card (PSB)
                </a>
                <a href="/primrose/journey" style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(255,158,27,0.3)',color:'#fff',padding:'6px 14px',borderRadius:8,textDecoration:'none',fontSize:13,fontWeight:600,border:'1px solid rgba(255,158,27,0.5)'}}>
                  📖 Journey Page
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
              <div>
                <div className="text-white/70">Contact</div>
                <div className="font-semibold">Kate Latham</div>
              </div>
              <div>
                <div className="text-white/70">Locations</div>
                <div className="font-semibold">{locations.length} • Massachusetts</div>
              </div>
              <div>
                <div className="text-white/70">Total Capacity</div>
                <div className="font-semibold">{totalCapacity} students</div>
              </div>
              <div>
                <div className="text-white/70">Current Enrollment</div>
                <div className="font-semibold">{totalEnrolled} ({Math.round((totalEnrolled / totalCapacity) * 100)}%)</div>
              </div>
              <div>
                <div className="text-white/70">Gap to Target</div>
                <div className="font-semibold">{totalGap} students</div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold">Avg GBP: {avgRating}★</span>
            </div>
          </div>
        </div>

        {/* Quick Nav Bar */}
        <div style={{ background: '#f0f3e8', borderBottom: '1px solid #d4d9c4', padding: '0.75rem 1.5rem' }}>
          <div className="max-w-7xl mx-auto" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#5e6738' }}>QUICK LINKS:</span>
            <a href="/clients/PSB" style={{fontSize:13,fontWeight:700,color:'#fff',background:'#374151',padding:'4px 14px',borderRadius:6,textDecoration:'none',display:'flex',alignItems:'center',gap:6}}>📋 Client Card</a>
            <a href="#opportunity" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>The Opportunity</a>
            <a href="#brand-guide" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>Brand Guide</a>
            <a href="#creative" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>Creative Standards</a>
            <a href="#locations" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>Locations</a>
            <a href="#calls" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>Call History</a>
            <a href="#transcripts" style={{ fontSize: 13, color: '#374151', textDecoration: 'none', padding: '4px 12px', background: '#fff', border: '1px solid #d4d9c4', borderRadius: 6 }}>Transcripts</a>
            <a href="/primrose/journey" style={{ fontSize: 13, fontWeight: 700, color: '#fff', textDecoration: 'none', padding: '4px 14px', background: '#5e6738', border: '1px solid #5e6738', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              📖 Full Journey →
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* The Opportunity */}
          <div id="opportunity" className="border border-[#e8eadf] rounded-lg overflow-hidden">
            <button
              onClick={() => setOpportunityOpen(!opportunityOpen)}
              className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                The Opportunity
              </h2>
              {opportunityOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {opportunityOpen && (
              <div className="p-6 pt-0" style={{display:'flex',flexDirection:'column',gap:20}}>

                {/* Who They Are */}
                <div style={{background:'#f0f3e8',borderLeft:'4px solid #5e6738',padding:'1rem 1.25rem',borderRadius:'0 8px 8px 0'}}>
                  <div style={{fontFamily:'Source Serif 4, serif',fontWeight:700,fontSize:18,color:'#5e6738',marginBottom:8}}>Who Primrose Schools Is</div>
                  <p style={{fontSize:14,color:'#1f2937',lineHeight:1.7,margin:'0 0 10px'}}>
                    Primrose School Franchising Company is the <strong>#1 ranked childcare franchise in America</strong> — Entrepreneur Franchise 500 for 18 consecutive years, including 6 straight years at #1 in the childcare category. They operate <strong>558 franchised schools</strong> across 34 states and Washington DC, with 40+ new schools opening in 2025 alone and 200+ in the development pipeline. Total enrollment exceeds <strong>100,000 children</strong>.
                  </p>
                  <p style={{fontSize:14,color:'#1f2937',lineHeight:1.7,margin:0}}>
                    Primrose is <strong>owned by Roark Capital</strong> (the PE firm behind Arby's, Buffalo Wild Wings, and Sonic) since 2008. In 2024, Roark explored a sale at a <strong>$2B+ valuation</strong> — a signal of just how valuable and defensible this brand is. System-wide revenue runs approximately <strong>$1.4–1.6 billion annually</strong>.
                  </p>
                </div>

                {/* Stat Cards */}
                <style>{`
                  .stat-card { position: relative; cursor: default; }
                  .stat-card .stat-tip {
                    display: none;
                    position: absolute;
                    bottom: calc(100% + 8px);
                    left: 50%;
                    transform: translateX(-50%);
                    background: #1f2937;
                    color: #f9fafb;
                    font-size: 12px;
                    line-height: 1.5;
                    padding: 8px 12px;
                    border-radius: 6px;
                    width: 220px;
                    z-index: 50;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                    pointer-events: none;
                  }
                  .stat-card .stat-tip::after {
                    content: '';
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    border: 6px solid transparent;
                    border-top-color: #1f2937;
                  }
                  .stat-card:hover .stat-tip { display: block; }
                `}</style>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:12}}>
                  {[
                    ['558', 'Franchised Schools', 'Individual Primrose locations currently open under active franchise agreements. Each is independently owned and operated by a franchisee who pays royalties and fees to corporate Primrose.'],
                    ['34 States + DC', 'Geographic Reach', 'Number of U.S. states where at least one Primrose school is currently operating. Concentration is highest in Southeast and Mid-Atlantic, with expansion into Midwest and West.'],
                    ['100,000+', 'Children Enrolled', 'Estimated total number of children currently attending Primrose schools across all 558 locations. This is across infants through kindergarten and after-schoolers.'],
                    ['$1.4–1.6B', 'System Revenue (est.)', 'Total annual revenue generated across ALL 558 Primrose locations combined. This is franchisee tuition revenue — not corporate revenue. Corporate earns 7% royalty + 4–5% marketing fees on top of this.'],
                    ['$2B+', '2024 Valuation Explored', 'In 2024, owner Roark Capital explored selling Primrose at an estimated $2B+ enterprise valuation. This reflects the value of the brand, franchise agreements, and royalty stream — not individual school assets.'],
                    ['#1 × 6', 'Entrepreneur Franchise 500', 'Primrose has been ranked #1 in the childcare category of Entrepreneur Magazine’s Franchise 500 for 6 consecutive years, and has appeared on the overall list for 18 consecutive years. One of the most prestigious franchise rankings in the industry.'],
                    ['$2.65M', 'Avg Unit Revenue', 'Average annual gross revenue earned by a single Primrose school location, per the 2025 Franchise Disclosure Document (FDD). Median is $2.4M. Top quartile schools earn $3.6M+. Kate’s Burlington location is likely in the $2M–3M range.'],
                    ['200+', 'Schools in Pipeline', 'Signed franchise agreements for new Primrose schools currently in development — being designed, permitted, built, or staffed — but not yet open. Represents near-term network growth. Different from the 558 that are already operating.'],
                  ].map(([v, l, tip]) => (
                    <div key={l} className="stat-card" style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,padding:'12px 14px',textAlign:'center'}}>
                      <div className="stat-tip">{tip}</div>
                      <div style={{fontWeight:700,fontSize:20,color:'#5e6738'}}>{v}</div>
                      <div style={{fontSize:11,color:'#374151',marginTop:2}}>{l}</div>
                      <div style={{fontSize:10,color:'#9ca3af',marginTop:3}}>hover for definition</div>
                    </div>
                  ))}
                </div>

                {/* Leadership */}
                <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem 1.25rem'}}>
                  <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:10}}>CORPORATE LEADERSHIP</div>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:10}}>
                    {[
                      ['David P. Berg', 'CEO', 'Joined 2019'],
                      ['Greg Foglesong', 'Chief Commercial Officer', 'Joined Feb 2026 — our contact. Retail/e-commerce background. Digital-forward.'],
                      ['Andrea Freeman', 'VP of Marketing', 'Our contact. On the June 23 call. Controls approved vendor decisions.'],
                    ].map(([name, title, note]) => (
                      <div key={name} style={{background:'#f8f9f5',borderRadius:6,padding:'10px 12px'}}>
                        <div style={{fontWeight:700,fontSize:13,color:'#111827'}}>{name}</div>
                        <div style={{fontSize:12,color:'#5e6738',fontWeight:600,marginBottom:4}}>{title}</div>
                        <div style={{fontSize:11,color:'#374151'}}>{note}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Market Position */}
                <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem 1.25rem'}}>
                  <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:10}}>MARKET POSITION</div>
                  <p style={{fontSize:13,color:'#374151',lineHeight:1.65,margin:'0 0 10px'}}>
                    Primrose plays in the <strong>premium tier only</strong> — competing with Goddard School and Bright Horizons, not KinderCare or La Petite. Tuition ranges from <strong>$1,850–$2,950/month nationally</strong> vs. $1,200–$1,650 national average. Target family profile: <strong>median household income $150K+</strong>, suburban, dual-income, education-focused. Kate's Burlington location charges up to $3,488/month for infant care — among the highest in their portfolio.
                  </p>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
                    <div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:6,padding:'8px 12px'}}>
                      <div style={{fontWeight:600,fontSize:12,color:'#166534',marginBottom:4}}>BRAND PRESTIGE</div>
                      <ul style={{margin:0,paddingLeft:16,fontSize:12,color:'#15803d',lineHeight:1.8}}>
                        <li>Entrepreneur Franchise 500 — 18 consecutive years</li>
                        <li>FRANdata FUND Score: 930 (elite tier)</li>
                        <li>Newsweek #1 — Child Care Customer Service</li>
                        <li>Cognia-accredited system-wide</li>
                      </ul>
                    </div>
                    <div style={{background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:6,padding:'8px 12px'}}>
                      <div style={{fontWeight:600,fontSize:12,color:'#1e40af',marginBottom:4}}>UNIT ECONOMICS (2025 FDD)</div>
                      <ul style={{margin:0,paddingLeft:16,fontSize:12,color:'#1d4ed8',lineHeight:1.8}}>
                        <li>Avg revenue: $2.65M | Median: $2.4M</li>
                        <li>EBITDA: $265K–$475K (top quartile: $769K)</li>
                        <li>7% royalty + 4–5% marketing fees</li>
                        <li>Investment: $742K–$8.6M per school</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Digital Marketing Landscape */}
                <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem 1.25rem'}}>
                  <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:10}}>WHO'S CURRENTLY DOING THEIR MARKETING</div>
                  <div style={{display:'flex',flexDirection:'column',gap:10}}>
                    {[
                      {
                        name: 'Digital Spice',
                        type: 'SEO — PILOT (~50 schools)',
                        color: '#166534', bg: '#f0fdf4', border: '#bbf7d0',
                        detail: 'Franchise-focused SEO agency. Currently piloting with approximately 50 Primrose schools on metro-level SEO architecture. Case study: 18 childcare centers achieving top-of-pack performance. Estimated $1,500–$2,500/month per location. GYC is positioned to compete directly against this as a pilot expands.'
                      },
                      {
                        name: 'Drive Social Media',
                        type: 'APPROVED VENDOR — Paid Social, Search, Video, Email',
                        color: '#92400e', bg: '#fffbeb', border: '#fde68a',
                        detail: 'One of two approved franchise vendors for paid advertising. 1,000+ franchise partners. IFA-listed supplier. On the June 23 call, Kate revealed their Primrose results: 25M impressions, 489 clicks across 31 schools at $2,100/month = $107/click. Bruce called it insane. Kate confirmed GYC stats far exceeded them.'
                      },
                      {
                        name: 'Eulerity',
                        type: 'APPROVED VENDOR — AI-Powered Marketing Automation',
                        color: '#1e40af', bg: '#eff6ff', border: '#bfdbfe',
                        detail: 'AI-powered digital marketing platform. Omni-channel: search, social, display, video, OTT/CTV. Strong childcare results elsewhere (My Gym: 2.2x ROI, $0.77 CPC). But Kate and Rachel are dissatisfied with both Drive and Eulerity for Primrose. The co-op shutting July 1 forced franchisees to choose between them — which is exactly why Kate moved to GYC instead.'
                      },
                    ].map((vendor) => (
                      <div key={vendor.name} style={{background:vendor.bg,border:`1px solid ${vendor.border}`,borderRadius:8,padding:'10px 14px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
                          <span style={{fontWeight:700,fontSize:14,color:vendor.color}}>{vendor.name}</span>
                          <span style={{fontSize:11,fontWeight:600,color:vendor.color,background:'rgba(0,0,0,0.06)',padding:'2px 8px',borderRadius:9999}}>{vendor.type}</span>
                        </div>
                        <p style={{fontSize:13,color:'#374151',margin:0,lineHeight:1.6}}>{vendor.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* The GYC Opportunity */}
                <div style={{background:'#fff',border:'2px solid #5e6738',borderRadius:8,padding:'1rem 1.25rem'}}>
                  <div style={{fontWeight:700,fontSize:14,color:'#5e6738',marginBottom:10}}>THE GYC OPPORTUNITY — BY THE NUMBERS</div>
                  <p style={{fontSize:13,color:'#374151',lineHeight:1.65,margin:'0 0 12px'}}>
                    If GYC becomes an approved vendor and achieves even modest penetration across the Primrose network, the revenue opportunity is transformational for the company.
                  </p>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:10,marginBottom:12}}>
                    {[
                      ['30% penetration', '177 locations', '$424K/mo', '$5.09M/yr'],
                      ['20% penetration', '118 locations', '$283K/mo', '$3.44M/yr'],
                      ['Conservative 15%', '88 locations', '$211K/mo', '$2.53M/yr'],
                    ].map(([label, locs, mo, yr]) => (
                      <div key={label} style={{background:'#f0f3e8',borderRadius:6,padding:'10px 12px'}}>
                        <div style={{fontWeight:600,fontSize:12,color:'#5e6738',marginBottom:4}}>{label}</div>
                        <div style={{fontSize:13,color:'#111827'}}>{locs} • {mo}</div>
                        <div style={{fontWeight:700,fontSize:15,color:'#166534'}}>{yr}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{background:'#fffbeb',border:'1px solid #fde68a',borderRadius:6,padding:'8px 12px'}}>
                    <div style={{fontWeight:600,fontSize:12,color:'#92400e',marginBottom:4}}>WHERE WE ARE NOW</div>
                    <p style={{fontSize:13,color:'#78350f',margin:0}}>Kate Latham’s 3 locations are the live pilot at $2,398/mo each = $7,194/mo. If results prove out, Bruce brings heat maps + data to Greg (CCO). Kate’s advice: “Lead with value, not the ask.” Greg joined Primrose in February 2026 from a retail/e-commerce background — he thinks digitally and responds to data.</p>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Brand Guide */}
          <div id="brand-guide" className="border border-[#e8eadf] rounded-lg overflow-hidden">
            <button
              onClick={() => setBrandGuideOpen(!brandGuideOpen)}
              className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Brand Guide
              </h2>
              {brandGuideOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {brandGuideOpen && (
              <div className="p-6 pt-0 space-y-6">
                {/* Brand DNA */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Brand DNA
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong>Mission:</strong> To forge a path that leads to a brighter future for all children.
                    </div>
                    <div>
                      <strong>Vision:</strong> To deliver the best and most trusted early education and care for children and families across America.
                    </div>
                    <div>
                      <strong>Brand Persona:</strong> The Knowledgeable Nurturer
                    </div>
                    <div>
                      <strong>Four Attributes:</strong> Premium • Joyful • Educational • Inspirational
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <strong>Core Philosophy:</strong> Balanced Learning® → Active Minds, Healthy Bodies, Happy Hearts®
                    </div>
                  </div>
                </div>

                {/* Color Palette */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Color Palette
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#5e6738] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Primrose Green</div>
                        <div className="text-gray-600">#5e6738</div>
                        <div className="text-xs text-gray-500">PRIMARY — 30%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#373a36] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Dark/Black</div>
                        <div className="text-gray-600">#373a36</div>
                        <div className="text-xs text-gray-500">Neutrals</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">White</div>
                        <div className="text-gray-600">#ffffff</div>
                        <div className="text-xs text-gray-500">DOMINANT — 50%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#b9bcbc] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Gray</div>
                        <div className="text-gray-600">#b9bcbc</div>
                        <div className="text-xs text-gray-500">Neutrals</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#ff9e1b] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Orange</div>
                        <div className="text-gray-600">#ff9e1b</div>
                        <div className="text-xs text-gray-500">SECONDARY — 15%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#814c9e] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Purple</div>
                        <div className="text-gray-600">#814c9e</div>
                        <div className="text-xs text-gray-500">SECONDARY — 15%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#006ba6] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Blue</div>
                        <div className="text-gray-600">#006ba6</div>
                        <div className="text-xs text-gray-500">TERTIARY — 5%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#00a5b5] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Turquoise</div>
                        <div className="text-gray-600">#00a5b5</div>
                        <div className="text-xs text-gray-500">TERTIARY — 5%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#e03c31] border-2 border-gray-300" />
                      <div className="text-sm">
                        <div className="font-semibold">Red</div>
                        <div className="text-gray-600">#e03c31</div>
                        <div className="text-xs text-gray-500">TERTIARY — 5%</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-semibold mb-2">Usage Ratio</div>
                    <div className="flex h-8 rounded overflow-hidden">
                      <div className="bg-white border-r border-gray-300" style={{ width: '50%' }} />
                      <div className="bg-[#5e6738]" style={{ width: '30%' }} />
                      <div className="bg-[#ff9e1b]" style={{ width: '15%' }} />
                      <div className="bg-[#006ba6]" style={{ width: '5%' }} />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>50% white/neutral</span>
                      <span>30% green</span>
                      <span>15% secondary</span>
                      <span>5% tertiary</span>
                    </div>
                  </div>
                </div>

                {/* Typography */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Typography
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-bold mb-2" style={{ fontFamily: 'Source Serif 4, serif' }}>
                        Source Serif Pro
                      </div>
                      <div className="text-sm text-gray-600">Web headlines (18pt minimum)</div>
                    </div>
                    <div>
                      <div className="text-xl font-normal mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Poppins
                      </div>
                      <div className="text-sm text-gray-600">Body copy and subheads</div>
                    </div>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 text-sm">
                      <strong>Rules:</strong> Never ALL CAPS • Headline min 18pt • Title Case or Sentence case only
                    </div>
                  </div>
                </div>

                {/* Logo Rules */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Logo Rules
                  </h3>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 font-semibold">Logo Type</th>
                        <th className="text-left py-2 font-semibold">When to Use</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="py-2">Primary Logo</td>
                        <td className="py-2">Default — use as often as possible</td>
                      </tr>
                      <tr>
                        <td className="py-2">Primary Logo with Tagline</td>
                        <td className="py-2">Brand campaigns, key materials</td>
                      </tr>
                      <tr>
                        <td className="py-2">Circle Logo</td>
                        <td className="py-2">Limited space (email signatures, banner ads)</td>
                      </tr>
                      <tr>
                        <td className="py-2">Badge Logo</td>
                        <td className="py-2">Busy backgrounds or when green is lacking; signage</td>
                      </tr>
                      <tr>
                        <td className="py-2">Apparel Logo</td>
                        <td className="py-2">Clothing and branded merchandise ONLY</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="mt-4 bg-red-50 border-l-4 border-red-500 p-4 text-sm">
                    <strong>Critical:</strong> Only green/black/white colors • Never alter proportion, color, or crop • Clear space = height of &quot;P&quot;
                  </div>
                </div>

                {/* Voice & Language */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Voice & Language Rules
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✅ Always Say</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• &quot;early education and care school&quot; (not daycare)</li>
                        <li>• &quot;children&quot; or &quot;child&quot; (not &quot;kids&quot;)</li>
                        <li>• &quot;campus visit&quot; (not &quot;tour&quot;) — Rachel’s specific correction</li>
                        <li>• &quot;Balanced Learning®&quot; with trademark</li>
                        <li>• Gender-neutral pronouns: they/them/their</li>
                        <li>• Title Case OR Sentence case</li>
                        <li>• Active, specific CTAs: &quot;Book your campus visit&quot;, &quot;Come learn more&quot;, &quot;Reach out to learn more&quot;, &quot;Schedule your campus visit&quot;</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">❌ Never Say</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• &quot;daycare&quot; — always &quot;early education and care&quot;</li>
                        <li>• &quot;kids&quot; — always &quot;children&quot;</li>
                        <li>• <strong>&quot;Enroll Now&quot;</strong> — weak passive CTA. Rachel flagged it, Bruce confirmed it on June 23 call.</li>
                        <li>• &quot;tours&quot; — always &quot;campus visits&quot;</li>
                        <li>• ALL CAPS headlines</li>
                        <li>• Ampersands in sentences (OK in titles/bullets)</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="bg-orange-50 border-l-4 border-[#ff9e1b] p-4 text-sm">
                      <strong>Most Critical:</strong> NEVER say &quot;daycare&quot; in any Primrose ad copy, emails, or social posts — this is a brand violation
                    </div>
                    <div style={{background:'#fff7ed',borderLeft:'4px solid #ea580c',padding:'12px 16px',fontSize:13}}>
                      <strong style={{color:'#9a3412'}}>No &quot;Enroll Now&quot; (or any variation)</strong>
                      <p style={{margin:'6px 0 0',color:'#7c2d12',lineHeight:1.6}}>
                        From the June 23 call — Bruce: &quot;<em>We don’t invite to just ‘enroll now.’ It’s passive language — a weak CTA. We’re always looking for an active call to action that directs the next thing to do.</em>&quot;
                        Rachel was the one who first flagged it. Use specific, active CTAs instead:
                      </p>
                      <ul style={{margin:'8px 0 0',paddingLeft:20,color:'#7c2d12',fontSize:12,lineHeight:1.8}}>
                        <li>✅ &quot;Book your campus visit&quot;</li>
                        <li>✅ &quot;Schedule your campus visit&quot;</li>
                        <li>✅ &quot;Come learn more&quot;</li>
                        <li>✅ &quot;Reach out to learn more&quot;</li>
                        <li>✅ &quot;Join us at our open house&quot; (event-specific)</li>
                        <li>❌ &quot;Enroll Now&quot; / &quot;Sign Up&quot; / &quot;Register Today&quot; — all passive</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Photography Standards */}
                <div className="bg-white border border-[#e8eadf] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    Photography Standards
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Shot at child&apos;s level — children in focus, backgrounds blurred</li>
                    <li>• Shallow depth of field (bokeh)</li>
                    <li>• Bright, airy, colorful environments</li>
                    <li>• Authentic, candid, joyful — NOT posed or stock</li>
                    <li>• <strong>NO stock photos</strong></li>
                  </ul>
                  <div className="mt-4 bg-blue-50 border-l-4 border-[#006ba6] p-4 text-sm">
                    <strong>GYC Note:</strong> Real classroom images required from Kate. Zac/production team must follow these standards.
                  </div>
                </div>

                {/* GYC Action Rules */}
                <div className="bg-amber-50 border border-[#ff9e1b] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-[#ff9e1b]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                    GYC Action Rules (Team Checklist)
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>Primrose Green (#5e6738) is dominant color in all creative</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>Source Serif Pro for headlines (min 18pt), Poppins for body</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>NO &quot;Enroll Now&quot; or any variation — use active CTAs: &quot;Book your campus visit&quot;, &quot;Come learn more&quot;, &quot;Schedule your campus visit&quot;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>NO &quot;tours&quot; — always &quot;campus visits&quot; (Rachel’s specific correction)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>NO &quot;daycare&quot; — only &quot;early education and care school&quot;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>NO &quot;kids&quot; — only &quot;children&quot;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>NO ALL CAPS in any headline</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>Real classroom photos from Kate (no stock images)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>Photos at child&apos;s level, bright/airy, shallow depth of field</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span>&quot;Balanced Learning®&quot; with trademark symbol</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Creative Standards */}
          <div id="creative" className="border border-[#e8eadf] rounded-lg overflow-hidden">
            <button
              onClick={() => setCreativeStandardsOpen(!creativeStandardsOpen)}
              className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                CREATIVE STANDARDS — AD TEMPLATES
              </h2>
              {creativeStandardsOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {creativeStandardsOpen && (
              <div className="p-6 pt-0 space-y-6">
                {/* Hill Holliday Credit */}
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                  <p className="text-sm font-semibold text-amber-900 mb-1">🏆 Hill Holliday Partnership</p>
                  <p className="text-sm text-amber-800">
                    These templates were developed with guidance from an SVP at Hill Holliday (Boston) who is a Primrose parent. 
                    They represent agency-level strategic architecture — GYC should extend this system, not replace it.
                  </p>
                </div>

                {/* Facebook Template System */}
                <div className="border border-[#e8eadf] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setFacebookTemplatesOpen(!facebookTemplatesOpen)}
                    className="w-full flex items-center justify-between p-4 bg-[#f8f9f5] hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                      Facebook Template System
                    </h3>
                    {facebookTemplatesOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {facebookTemplatesOpen && (
                    <div className="p-6 pt-4 space-y-6">
                      {/* Design Spec */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">Template Design Spec</h4>
                        <ul className="space-y-2 text-sm">
                          <li><strong>Layout:</strong> Split-screen — left half authentic classroom photo, right half solid Primrose Green panel</li>
                          <li><strong>Typography:</strong> White elegant serif headlines (Sagona/Source Serif Pro) + smaller sans-serif body (Poppins)</li>
                          <li><strong>Logo:</strong> Circular white Primrose Schools rooster logo, bottom-right of green panel — every template</li>
                          <li><strong>Photography:</strong> Real classrooms, real children, real staff — no stock. Child-level shots, warm authentic moments</li>
                          <li><strong>Format:</strong> Landscape ~1200x628 (Facebook feed optimized)</li>
                          <li><strong>Color:</strong> Primrose Green (#5e6738) — exact match required</li>
                        </ul>
                      </div>

                      {/* Strategic Angles */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">6 Strategic Angles (Message Ladder)</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left py-2 px-2 font-semibold">Angle</th>
                                <th className="text-left py-2 px-2 font-semibold">Hook</th>
                                <th className="text-left py-2 px-2 font-semibold">Example Copy</th>
                                <th className="text-left py-2 px-2 font-semibold">When to Use</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              <tr>
                                <td className="py-2 px-2 font-semibold">Academic Proof</td>
                                <td className="py-2 px-2">Hard statistics, measurable outcomes</td>
                                <td className="py-2 px-2 text-xs">"100% of pre-k students test at or above grade level"</td>
                                <td className="py-2 px-2 text-xs">Cold audiences, high-education demographics</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-2 font-semibold">Community/Hyper-Local</td>
                                <td className="py-2 px-2">Local identity, belonging</td>
                                <td className="py-2 px-2 text-xs">"Lexington Parents Wanted a School — That's what we built."</td>
                                <td className="py-2 px-2 text-xs">Re-targeting, community building, warm audiences</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-2 font-semibold">Premium Infant</td>
                                <td className="py-2 px-2">Luxury positioning, aspirational language</td>
                                <td className="py-2 px-2 text-xs">"Your Infant's Elevated Beginning — Where excellence begins."</td>
                                <td className="py-2 px-2 text-xs">Parents of infants 0-12 months, highest-income demos</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-2 font-semibold">Urgency/Scarcity</td>
                                <td className="py-2 px-2">FOMO + social proof</td>
                                <td className="py-2 px-2 text-xs">"Secure your child's place... Limited spots remain"</td>
                                <td className="py-2 px-2 text-xs">Bottom-funnel, re-targeting, enrollment season push</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-2 font-semibold">Diversity/Inclusion</td>
                                <td className="py-2 px-2">Cultural representation + superlative claim</td>
                                <td className="py-2 px-2 text-xs">"Diverse Minds, Bright Futures — diverse perspectives enrich..."</td>
                                <td className="py-2 px-2 text-xs">Indian-American and Asian-American segments, Lexington/Winchester/Chelmsford</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-2 font-semibold">Seasonal/Convenience</td>
                                <td className="py-2 px-2">Pain point relief</td>
                                <td className="py-2 px-2 text-xs">"Skip the Battle for Summer Camp Sign Up"</td>
                                <td className="py-2 px-2 text-xs">Late winter/early spring (Jan–March)</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Template Inventory */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">Template Inventory (18 Total)</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="border-b border-gray-200 bg-gray-50">
                                <th className="text-left py-2 px-2 font-semibold">File</th>
                                <th className="text-left py-2 px-2 font-semibold">Location</th>
                                <th className="text-left py-2 px-2 font-semibold">Angle</th>
                                <th className="text-left py-2 px-2 font-semibold">Key Copy</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              <tr><td className="py-1 px-2">1.png</td><td className="py-1 px-2">General</td><td className="py-1 px-2">Academic outcomes</td><td className="py-1 px-2">"100% of pre-k students test at or above grade level"</td></tr>
                              <tr><td className="py-1 px-2">Lexington General.png</td><td className="py-1 px-2">Lexington</td><td className="py-1 px-2">Community/belonging</td><td className="py-1 px-2">"Lexington Parents Wanted a School"</td></tr>
                              <tr><td className="py-1 px-2">Lexington General (2).png</td><td className="py-1 px-2">Lexington</td><td className="py-1 px-2">Academic variant</td><td className="py-1 px-2">100% stat variation</td></tr>
                              <tr><td className="py-1 px-2">Lexington Infant.png</td><td className="py-1 px-2">Lexington</td><td className="py-1 px-2">Infant premium</td><td className="py-1 px-2">Infant-focused</td></tr>
                              <tr><td className="py-1 px-2">Winchester general.png</td><td className="py-1 px-2">Winchester</td><td className="py-1 px-2">Structure/routine</td><td className="py-1 px-2">"Winchester's Structured Start"</td></tr>
                              <tr><td className="py-1 px-2">Winchester Infant.png</td><td className="py-1 px-2">Winchester</td><td className="py-1 px-2">Infant premium</td><td className="py-1 px-2">"Your Infant's Elevated Beginning"</td></tr>
                              <tr><td className="py-1 px-2">Winchester Infant (2).png</td><td className="py-1 px-2">Winchester</td><td className="py-1 px-2">Infant variant</td><td className="py-1 px-2">Infant variation</td></tr>
                              <tr><td className="py-1 px-2">Winchester and Lexington.png</td><td className="py-1 px-2">Winchester+Lex</td><td className="py-1 px-2">Combined geo</td><td className="py-1 px-2">Dual-market targeting</td></tr>
                              <tr><td className="py-1 px-2">Winchester Community.png</td><td className="py-1 px-2">Winchester</td><td className="py-1 px-2">Diversity/community</td><td className="py-1 px-2">"Diverse Minds, Bright Futures"</td></tr>
                              <tr><td className="py-1 px-2">Bedford general.png</td><td className="py-1 px-2">Bedford</td><td className="py-1 px-2">General awareness</td><td className="py-1 px-2">Bedford geo-targeted</td></tr>
                              <tr><td className="py-1 px-2">Burlington Summer.png</td><td className="py-1 px-2">Burlington</td><td className="py-1 px-2">Seasonal/convenience</td><td className="py-1 px-2">"Skip the Battle for Summer Camp"</td></tr>
                              <tr><td className="py-1 px-2">Woburn Scarcity.png</td><td className="py-1 px-2">Woburn</td><td className="py-1 px-2">Urgency/scarcity</td><td className="py-1 px-2">"Limited spots remain"</td></tr>
                              <tr><td className="py-1 px-2">Chelmsford.png</td><td className="py-1 px-2">Chelmsford</td><td className="py-1 px-2">Diversity/community</td><td className="py-1 px-2">"Diverse Minds" (Holi imagery)</td></tr>
                              <tr><td className="py-1 px-2">Westford Infants.png</td><td className="py-1 px-2">Westford</td><td className="py-1 px-2">Infant premium</td><td className="py-1 px-2">Westford infant-focused</td></tr>
                              <tr><td className="py-1 px-2">Westford Infants (2).png</td><td className="py-1 px-2">Westford</td><td className="py-1 px-2">Infant variant</td><td className="py-1 px-2">Variation</td></tr>
                              <tr><td className="py-1 px-2">Billerica.png</td><td className="py-1 px-2">Billerica</td><td className="py-1 px-2">General</td><td className="py-1 px-2">Billerica geo-targeted</td></tr>
                              <tr><td className="py-1 px-2">Billerica Infants.png</td><td className="py-1 px-2">Billerica</td><td className="py-1 px-2">Infant</td><td className="py-1 px-2">Billerica infant-focused</td></tr>
                              <tr><td className="py-1 px-2">STAR Results.png</td><td className="py-1 px-2">General</td><td className="py-1 px-2">Social proof/outcomes</td><td className="py-1 px-2">100% stat + QR code (print/flyer)</td></tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* GYC Rules for Zac */}
                      <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                        <h4 className="font-semibold mb-3 text-amber-900">🎨 GYC Rules for Zac/Production (8 Rules)</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Always split-screen — left photo, right green panel. Do not deviate.</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Only authentic classroom photos — never stock</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Primrose Green (#5e6738) on the right panel — not a guess, not a close color</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ White circular Primrose logo bottom-right on every ad</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Serif headline, sans-serif body — per brand guide</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ No ALL CAPS in any headline</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Always name the town in copy — hyper-local is the strategy</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" className="mt-1" />
                            <span>✅ Match the angle to the audience — don't use scarcity on cold audiences; don't use academic outcomes on infant parents</span>
                          </div>
                        </div>
                      </div>

                      {/* Missing Templates */}
                      <div className="bg-red-50 border-l-4 border-red-500 p-4">
                        <h4 className="font-semibold mb-2 text-red-900">⚠️ Missing Templates (Opportunity)</h4>
                        <ul className="space-y-1 text-sm text-red-800">
                          <li>• <strong>Woburn:</strong> Only has Scarcity — needs General + Infant variations</li>
                          <li>• <strong>Chelmsford:</strong> Only has Diversity — needs General + Infant variations</li>
                          <li>• <strong>Bedford:</strong> Has General — needs Infant</li>
                          <li>• <strong>Westford:</strong> Has Infants — needs General</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Instagram Template System */}
                <div className="border border-[#e8eadf] rounded-lg overflow-hidden mt-6">
                  <button
                    onClick={() => setInstagramTemplatesOpen(!instagramTemplatesOpen)}
                    className="w-full flex items-center justify-between p-4 bg-[#f8f9f5] hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                      Instagram Template System
                    </h3>
                    {instagramTemplatesOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {instagramTemplatesOpen && (
                    <div className="p-6 pt-4 space-y-6">
                      {/* Philosophy */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">Fundamentally Different Philosophy</h4>
                        <p className="text-sm mb-3">
                          Instagram is <strong>editorial and emotional</strong>; Facebook is informational and direct-response.
                        </p>
                        <ul className="space-y-2 text-sm">
                          <li><strong>Orientation:</strong> 4:5 portrait (1080x1350) — maximum vertical real estate</li>
                          <li><strong>Layout:</strong> Full-bleed photograph, white serif headline overlaid (bottom-left or right)</li>
                          <li><strong>Copy:</strong> Headline carries the entire message — no body copy</li>
                          <li><strong>Privacy:</strong> White heart icon overlaid on children's faces where required</li>
                          <li><strong>No colored panels</strong> — Instagram native aesthetic</li>
                        </ul>
                      </div>

                      {/* Template Descriptions */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">6 Templates</h4>
                        <div className="space-y-3 text-sm">
                          <div className="border-l-4 border-[#5e6738] pl-3">
                            <div className="font-semibold">1. "Before Davis, There is Primrose."</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Legacy/Pipeline angle. Two children in graduation caps, shot from behind. 
                              "Davis" = Davis Academy (local feeder/private school). Positions Primrose as the prerequisite to prestigious K-12.
                              <strong className="block mt-1">This is Hill Holliday-level work.</strong>
                            </div>
                          </div>
                          <div className="border-l-4 border-gray-300 pl-3">
                            <div className="font-semibold">2. UGC Template (no headline)</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Infant with "Make a Difference" board book (Wangari Maathai — culturally intentional). Looks like staff-shot organic content.
                            </div>
                          </div>
                          <div className="border-l-4 border-gray-300 pl-3">
                            <div className="font-semibold">3. UGC Template (no headline)</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Boy reading dinosaur book on floor. Authentic classroom moment, independent engagement.
                            </div>
                          </div>
                          <div className="border-l-4 border-[#ff9e1b] pl-3">
                            <div className="font-semibold">4. "The Right Foundation for the Future"</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Aspirational/awareness angle. Toddler with turquoise scarf, white heart privacy overlay.
                            </div>
                          </div>
                          <div className="border-l-4 border-[#ff9e1b] pl-3">
                            <div className="font-semibold">5. "Your Infant's Elevated Beginning"</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Infant premium angle. <strong>Same image as template 4, swapped headline</strong> — intentional A/B copy test.
                            </div>
                          </div>
                          <div className="border-l-4 border-[#5e6738] pl-3">
                            <div className="font-semibold">6. "100% of students test at or above grade level"</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Academic proof angle. Girl with sensory bin, colorful rug. Stat alone converts — stripped of all supporting copy.
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Facebook vs Instagram Table */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">Key Differences: Facebook vs Instagram</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left py-2 px-2 font-semibold">Element</th>
                                <th className="text-left py-2 px-2 font-semibold">Facebook</th>
                                <th className="text-left py-2 px-2 font-semibold">Instagram</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              <tr><td className="py-2 px-2">Layout</td><td className="py-2 px-2">Split-screen (photo + green panel)</td><td className="py-2 px-2">Full-bleed photo only</td></tr>
                              <tr><td className="py-2 px-2">Copy density</td><td className="py-2 px-2">Headline + body copy</td><td className="py-2 px-2">Headline only (or none)</td></tr>
                              <tr><td className="py-2 px-2">CTA</td><td className="py-2 px-2">Often baked-in</td><td className="py-2 px-2">Platform button only</td></tr>
                              <tr><td className="py-2 px-2">Tone</td><td className="py-2 px-2">Informational + aspirational</td><td className="py-2 px-2">Emotional + editorial</td></tr>
                              <tr><td className="py-2 px-2">Geo-targeting</td><td className="py-2 px-2">Town name in copy</td><td className="py-2 px-2">Broad aspirational — audience handles geo</td></tr>
                              <tr><td className="py-2 px-2">Brand chrome</td><td className="py-2 px-2">Green panel + logo always present</td><td className="py-2 px-2">Minimal (logo sometimes absent)</td></tr>
                              <tr><td className="py-2 px-2">Testing method</td><td className="py-2 px-2">Different geo/message ads</td><td className="py-2 px-2">A/B copy test on same image</td></tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="mt-3 text-sm text-gray-700">
                          <strong>Strategic Job Split:</strong><br />
                          Facebook = Reach the right parents with the right local message (geotargeting, information, proof)<br />
                          Instagram = Create desire and emotional connection before the rational decision (aspirational, editorial, identity-based)
                        </div>
                      </div>

                      {/* The Davis Ad Callout */}
                      <div className="bg-[#5e6738] text-white p-5 rounded">
                        <h4 className="font-semibold mb-2 text-white">🏆 "Before Davis, There is Primrose" — Why This Is Hill Holliday Level Work</h4>
                        <ul className="space-y-2 text-sm">
                          <li>• Boldest, most sophisticated ad in either set (Facebook or Instagram)</li>
                          <li>• "Davis" = Davis Academy or similar local feeder/private school known to MA parents</li>
                          <li>• Positions Primrose as the prerequisite to the prestigious K-12 pipeline</li>
                          <li>• Targets parents already thinking 5, 10, 15 years ahead (long-term decision makers)</li>
                          <li>• Two children in graduation regalia, shot from behind — aspirational, journey-forward imagery</li>
                          <li>• Completely clean — no logo visible. The brand confidence is striking.</li>
                          <li>• <strong>Hill Holliday fingerprint:</strong> Only someone who knows the local market deeply would know "Davis" is the name that makes Boston-area parents pay attention</li>
                        </ul>
                      </div>

                      {/* A/B Copy Test */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">The A/B Copy Test Structure (Templates 4 + 5)</h4>
                        <p className="text-sm mb-2">
                          Templates 4 and 5 use <strong>identical photography, different headlines</strong>. This is intentional media testing:
                        </p>
                        <ul className="space-y-1 text-sm">
                          <li>• Hold visual constant, isolate copy performance</li>
                          <li>• Broad aspirational ("Foundation for the Future") vs. age-segment specific ("Your Infant's Elevated Beginning")</li>
                          <li>• Tests whether general awareness or targeted premium positioning converts better</li>
                        </ul>
                      </div>

                      {/* UGC Templates */}
                      <div className="bg-white border border-[#e8eadf] p-4 rounded">
                        <h4 className="font-semibold mb-3 text-[#5e6738]">UGC Templates (2 + 3) — How and Why They Work</h4>
                        <p className="text-sm mb-2">
                          No headline, no logo — designed to look like staff-shot Instagram content.
                        </p>
                        <ul className="space-y-1 text-sm">
                          <li>• Blend into organic feed (reduces "ad blindness")</li>
                          <li>• Template 2 has culturally intentional touch: board book is about Wangari Maathai (Kenyan environmental activist) — signals curriculum depth and diversity values</li>
                          <li>• Template 3: boy deep in dinosaur book — showcases independent engagement with learning</li>
                          <li>• White heart privacy overlay is Instagram-native (mimics Instagram's own tools)</li>
                        </ul>
                      </div>

                      {/* GYC Implications */}
                      <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                        <h4 className="font-semibold mb-3 text-amber-900">🎨 GYC Implications for Zac</h4>
                        <ul className="space-y-2 text-sm">
                          <li>• <strong>Instagram ≠ Facebook with a different crop.</strong> These are different creative philosophies.</li>
                          <li>• Full-bleed photography only — no green panel, no copy blocks</li>
                          <li>• Headline is the ad. Make it earn its place. If it's not arresting, cut it.</li>
                          <li>• White serif on photo — must be legible against the image (choose photo backgrounds carefully)</li>
                          <li>• "Before Davis, There is Primrose" is the template for market-specific copy — know the local feeder schools. What's the "Davis" for Woburn? Chelmsford?</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Location Cards */}
          <div id="locations" className="border border-[#e8eadf] rounded-lg overflow-hidden">
            <button
              onClick={() => setLocationsOpen(!locationsOpen)}
              className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
              style={{ border: 'none', cursor: 'pointer', textAlign: 'left' }}
            >
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif', margin: 0 }}>
                Locations
              </h2>
              <span style={{ color: '#9ca3af', fontSize: 18, flexShrink: 0 }}>{locationsOpen ? '▲' : '▼'}</span>
            </button>
            {locationsOpen && <div className="p-6 pt-0">
            <div className="grid md:grid-cols-3 gap-6">
              {locations.map((loc) => {
                const pct = Math.round((loc.enrolled / loc.capacity) * 100);
                const gap = loc.target - loc.enrolled;
                return (
                  <div key={loc.id} className="bg-white border border-[#e8eadf] rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-[#5e6738]">{loc.name}</h3>
                        <a href={loc.gbpMapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm mt-1 hover:opacity-80" style={{textDecoration:'none'}}>
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold" style={{color:'#1f2937'}}>{loc.gbpRating}</span>
                          <span style={{color:'#4b5563'}}>({loc.gbpReviews} reviews)</span>
                          <span style={{color:'#6b7280',fontSize:11}}>↗ GBP</span>
                        </a>
                      </div>
                      <span className={`px-3 py-1 rounded text-xs font-semibold text-white ${getEnrollmentColor(pct)}`}>
                        {pct}%
                      </span>
                    </div>

                    {/* Quick Links Row */}
                    <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:16}}>
                      <a href={loc.aclUrl} style={{fontSize:12,fontWeight:600,color:'#fff',background:'#5e6738',padding:'4px 10px',borderRadius:6,textDecoration:'none'}}>📋 ACL Card</a>
                      <a href={loc.gbpMapUrl} target="_blank" rel="noopener noreferrer" style={{fontSize:12,fontWeight:600,color:'#374151',background:'#f3f4f6',padding:'4px 10px',borderRadius:6,textDecoration:'none',border:'1px solid #e5e7eb'}}>🗺 Google Maps</a>
                      <a href={loc.website} target="_blank" rel="noopener noreferrer" style={{fontSize:12,fontWeight:600,color:'#374151',background:'#f3f4f6',padding:'4px 10px',borderRadius:6,textDecoration:'none',border:'1px solid #e5e7eb'}}>🌐 Website</a>
                      {loc.notionUrl && <a href={loc.notionUrl} target="_blank" rel="noopener noreferrer" style={{fontSize:12,fontWeight:600,color:'#374151',background:'#f3f4f6',padding:'4px 10px',borderRadius:6,textDecoration:'none',border:'1px solid #e5e7eb'}}>📝 Notion</a>}
                    </div>

                    {/* Enrollment Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Enrollment: {loc.enrolled}/{loc.capacity}</span>
                        <span>Target: {loc.target} (90%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full ${getEnrollmentBarColor(pct)} transition-all`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Gap: <span className="font-semibold text-red-600">-{gap} students</span>
                      </div>
                    </div>

                    {/* Data Grid */}
                    <div className="space-y-2 text-sm mb-4 pb-4 border-b border-gray-200">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{loc.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{loc.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">Capacity: {loc.capacity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">Tuition Tier: {loc.tuitionTier === 'high' ? 'High' : 'Lower'}</span>
                      </div>
                    </div>

                    {/* Target Markets */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2 text-[#5e6738]">Target Markets</h4>
                      <div className="space-y-2">
                        {loc.targetMarkets.map((market, i) => (
                          <a key={i} href={market.censusUrl} target="_blank" rel="noopener noreferrer" style={{display:'block',textDecoration:'none',background:'#f8f9f5',padding:'8px 10px',borderRadius:6,border:'1px solid #e8eadf'}}>
                            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                              <span style={{fontWeight:600,fontSize:13,color:'#1f2937'}}>{market.name}</span>
                              <span style={{fontSize:10,color:'#6b7280'}}>Census ↗</span>
                            </div>
                            <div style={{fontSize:12,color:'#374151',marginTop:2}}>
                              <span style={{fontWeight:600,color:'#166534'}}>${(market.income / 1000).toFixed(0)}K</span> income &bull; <span style={{fontWeight:600,color:'#1d4ed8'}}>{market.asian}%</span> Asian &bull; <span style={{fontWeight:600}}>{market.degree}%</span> college degree
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Messaging Angle */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2 text-[#5e6738]">Messaging Angle</h4>
                      <p className="text-xs text-gray-700 leading-relaxed">{loc.messagingAngle}</p>
                    </div>

                    {/* Primary Challenge */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2 text-red-700">Primary Challenge</h4>
                      <p className="text-xs text-gray-700 leading-relaxed">{loc.primaryChallenge}</p>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2 text-[#5e6738]">Services Active</h4>
                      <div className="flex flex-wrap gap-2">
                        {loc.services.map((service) => (
                          <span key={service} className="px-2 py-1 bg-[#5e6738] text-white text-xs rounded">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Location Notes */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-3 text-xs">
                      <h4 className="font-semibold mb-1">Key Intel</h4>
                      <p className="text-gray-700 leading-relaxed">{loc.notes}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>}
          </div>

          {/* Client Operations Intelligence */}
          <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:10,overflow:'hidden'}}>
            <button
              onClick={() => setClientOpsOpen(!clientOpsOpen)}
              style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'1.25rem 1.5rem',background:clientOpsOpen ? '#f0f3e8' : '#fff',border:'none',cursor:'pointer',textAlign:'left'}}
            >
              <h2 style={{fontFamily:'Source Serif 4, serif',fontWeight:700,fontSize:20,color:'#5e6738',margin:0}}>Client Operations &amp; Key Intelligence</h2>
              <span style={{color:'#9ca3af',fontSize:18,flexShrink:0}}>{clientOpsOpen ? '▲' : '▼'}</span>
            </button>
            {clientOpsOpen && <div style={{padding:'0 1.5rem 1.5rem'}}>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>

              {/* Rachel Profile */}
              <div style={{background:'#f8f9f5',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem'}}>
                <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:8}}>Rachel Van Emon — The Owner</div>
                <div style={{fontSize:13,color:'#374151',lineHeight:1.65}}>
                  <p style={{margin:'0 0 8px'}}>Rachel is the <strong>economic buyer</strong> — Kate is the day-to-day contact. Critical distinction for relationship management. Both need to be won, but differently.</p>
                  <ul style={{margin:0,paddingLeft:16,lineHeight:1.8}}>
                    <li>Previously head of <strong>Primrose National Advisory Council</strong></li>
                    <li>Husband ran sales organizations for 30 years</li>
                    <li>Charges <strong>$3,488/mo for infant care</strong> — among highest in the Primrose system</li>
                    <li>Very hands-on: &ldquo;I&apos;ll stand out front with a QR code asking for reviews&rdquo;</li>
                    <li>Ready to fund $1K/referral immediately — just needs the structure</li>
                    <li>On June 23, meeting Bruce for the first time: &ldquo;hook, line, and sinker interested&rdquo;</li>
                  </ul>
                </div>
              </div>

              {/* Platform Access Status */}
              <div style={{background:'#f8f9f5',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem'}}>
                <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:8}}>Platform Access Status</div>
                <div style={{display:'flex',flexDirection:'column',gap:6,fontSize:13}}>
                  {[
                    ['✅','Yext','Sebastian has access — pushes to all directories except Manta'],
                    ['🔄','Facebook/Instagram','Page-level access. Burlington done. Woburn/Chelmsford in progress.'],
                    ['❌','GBP Manager Access','Blocked by corporate. Kate making direct ask. Workaround: manual posting via Katie (corporate).'],
                    ['❌','Bing + Apple Maps','Corporate-controlled. Bruce wants Kate to claim Bing directly — critical for ChatGPT search.'],
                    ['❌','Google Ads Admin','Blocked. GYC positioning LSAs as workaround — "map ads" (pay-per-lead), different from Search/PMax.'],
                    ['❌','Website Backend','No access. Corporate controls all location websites.'],
                    ['✅','Facebook Pixel','Status UNKNOWN — Kate does not know if installed. Priority investigation.'],
                  ].map(([icon, name, detail]) => (
                    <div key={name} style={{display:'flex',alignItems:'flex-start',gap:8}}>
                      <span style={{fontSize:14,flexShrink:0,marginTop:1}}>{icon}</span>
                      <div>
                        <span style={{fontWeight:600,color:'#111827'}}>{name}: </span>
                        <span style={{color:'#374151'}}>{detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3,500 Lead List */}
              <div style={{background:'#fffbeb',border:'1px solid #fde68a',borderRadius:8,padding:'1rem'}}>
                <div style={{fontWeight:700,fontSize:14,color:'#92400e',marginBottom:8}}>⚡ 3,500+ Lead Email List — DORMANT</div>
                <div style={{fontSize:13,color:'#78350f',lineHeight:1.65}}>
                  <p style={{margin:'0 0 8px'}}>Kate has a <strong>3,500+ person lead database</strong> sitting largely unused. Currently sends 1x/week minimum via ProCare — mix of educational content and event invitations. No structured enrollment-focused sequences.</p>
                  <p style={{margin:'0 0 8px'}}><strong>GYC&apos;s job:</strong> Build email campaign templates that activate this list. Estimated 3-12 enrollments/month from a properly activated sequence.</p>
                  <p style={{margin:0}}>Recently started segmenting by tour status — positive signal that Kate is thinking more strategically about the funnel.</p>
                </div>
              </div>

              {/* Campus Visit Philosophy */}
              <div style={{background:'#f8f9f5',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem'}}>
                <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:8}}>Campus Visit vs. Logistical Tour</div>
                <div style={{fontSize:13,color:'#374151',lineHeight:1.65}}>
                  <p style={{margin:'0 0 8px'}}>Rachel runs <strong>&ldquo;campus visits&rdquo;</strong> — relationship-based, full experience. Bruce flagged the distinction on the June 23 call:</p>
                  <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:6,padding:'8px 10px',margin:'0 0 8px'}}>
                    <div style={{fontSize:12,fontWeight:600,color:'#5e6738',marginBottom:4}}>CLOSE RATES</div>
                    <div style={{display:'flex',gap:12}}>
                      <div><div style={{fontWeight:700,fontSize:18,color:'#e03c31'}}>30–40%</div><div style={{fontSize:11,color:'#374151'}}>Logistical tours</div></div>
                      <div style={{display:'flex',alignItems:'center',color:'#9ca3af'}}>→</div>
                      <div><div style={{fontWeight:700,fontSize:18,color:'#166534'}}>90%</div><div style={{fontSize:11,color:'#374151'}}>Relationship-based campus visits</div></div>
                    </div>
                  </div>
                  <p style={{margin:0}}>Opportunity: GYC tour training can lift close rates from the 30-40% range to 90%. Blueprint includes tour sales training workshops.</p>
                </div>
              </div>

              {/* CRM & Photo Workflow */}
              <div style={{background:'#f8f9f5',border:'1px solid #e8eadf',borderRadius:8,padding:'1rem'}}>
                <div style={{fontWeight:700,fontSize:14,color:'#111827',marginBottom:8}}>CRM &amp; Content Workflow</div>
                <div style={{fontSize:13,color:'#374151',lineHeight:1.65}}>
                  <ul style={{margin:0,paddingLeft:16,lineHeight:1.9}}>
                    <li><strong>CRM:</strong> ProCare — used for both existing families and leads. Basic but staying.</li>
                    <li><strong>Email:</strong> 1x/week minimum to leads via ProCare. Educational content + event CTAs. Needs persistent enrollment CTA added.</li>
                    <li><strong>Photography:</strong> All from real classrooms — no stock photos. Stored in Apple Photos.</li>
                    <li><strong>M3 will:</strong> Auto-tag photos, create searchable database, pull for automated posts.</li>
                    <li><strong>Competitor alert:</strong> Goddard School recently opened nearby — first time Primrose has had direct premium competition in market.</li>
                  </ul>
                </div>
              </div>

            </div>
            </div>}
          </div>

          {/* Call History */}
          <div id="calls">
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Call History
              </h2>
              <a 
                href="/primrose/journey"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#5e6738] text-white rounded-lg hover:bg-[#4a5229] transition-colors text-sm font-medium"
              >
                View Full Journey →
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {calls.map((call, i) => {
                const isOpen = expandedCall === i;
                const openItems = call.actionItems.filter((a: any) => !a.done).length;
                return (
                  <div key={i} style={{ background: '#fff', border: `1px solid ${isOpen ? '#5e6738' : '#e8eadf'}`, borderRadius: 10, overflow: 'hidden', transition: 'border-color 0.15s' }}>

                    {/* Clickable Header */}
                    <button
                      onClick={() => setExpandedCall(isOpen ? null : i)}
                      style={{ width: '100%', background: isOpen ? '#f0f3e8' : '#f8f9f5', border: 'none', cursor: 'pointer', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, textAlign: 'left' }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                          <span style={{ fontFamily: 'Source Serif 4, serif', fontWeight: 700, fontSize: 17, color: '#5e6738' }}>{call.type}</span>
                          <span style={{ background: '#5e6738', color: '#fff', padding: '2px 10px', borderRadius: 9999, fontSize: 11, fontWeight: 700 }}>{call.date}</span>
                          {call.duration && <span style={{ fontSize: 12, color: '#374151' }}>⏱ {call.duration}</span>}
                          {openItems > 0 && <span style={{ fontSize: 11, color: '#b45309', background: '#fef3c7', border: '1px solid #fde68a', padding: '1px 8px', borderRadius: 9999 }}>{openItems} open actions</span>}
                        </div>
                        {!isOpen && <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.5 }}>{call.summary.slice(0, 120)}…</p>}
                        {isOpen && <div style={{ fontSize: 12, color: '#374151' }}><strong>Attendees:</strong> {call.attendees}</div>}
                      </div>
                      <div style={{ flexShrink: 0, color: '#9ca3af', fontSize: 18 }}>{isOpen ? '▲' : '▼'}</div>
                    </button>

                    {/* Expanded Body */}
                    {isOpen && (
                      <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid #e8eadf', display: 'flex', flexDirection: 'column', gap: 20 }}>

                        {/* Summary */}
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12, color: '#6b7280', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 }}>Summary</div>
                          <p style={{ fontSize: 14, color: '#1f2937', margin: 0, lineHeight: 1.7 }}>{call.summary}</p>
                        </div>

                        {/* Topics Covered */}
                        {call.topics && call.topics.length > 0 && (
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 12, color: '#6b7280', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 }}>Topics Covered ({call.topics.length})</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                              {call.topics.map((topic: any, j: number) => (
                                <div key={j} style={{ borderLeft: '3px solid #5e6738', paddingLeft: 12 }}>
                                  <div style={{ fontWeight: 600, fontSize: 13, color: '#1f2937', marginBottom: 3 }}>{topic.heading}</div>
                                  <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.65 }}>{topic.detail}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Key Quotes */}
                        {call.quotes && call.quotes.length > 0 && (
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 12, color: '#6b7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 }}>Key Quotes</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                              {call.quotes.map((q: string, j: number) => (
                                <div key={j} style={{ borderLeft: '3px solid #93c5fd', background: '#eff6ff', padding: '8px 12px', borderRadius: '0 6px 6px 0' }}>
                                  <p style={{ fontSize: 13, color: '#1e40af', fontStyle: 'italic', margin: 0 }}>{q}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Items */}
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12, color: '#6b7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 }}>Action Items</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {call.actionItems.map((item: any, j: number) => (
                              <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                                <span style={{ fontSize: 15, marginTop: 1, flexShrink: 0 }}>{item.done ? '✅' : '⬜'}</span>
                                <span style={{ fontSize: 13, color: item.done ? '#6b7280' : '#111827', textDecoration: item.done ? 'line-through' : 'none', lineHeight: 1.5 }}>{item.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Meeting Transcripts */}
          <div id="transcripts" className="border border-[#e8eadf] rounded-lg overflow-hidden">
            <button
              onClick={() => setTranscriptsOpen(!transcriptsOpen)}
              className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-2xl font-bold text-[#5e6738]" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Meeting Transcripts
              </h2>
              {transcriptsOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {transcriptsOpen && (
              <div className="p-6 pt-0 space-y-6">

                {/* December 3, 2026 — Growth Working Session */}
                <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,overflow:'hidden'}}>
                  <div style={{background:'#f0f3e8',padding:'12px 16px',borderBottom:'1px solid #e8eadf'}}>
                    <div style={{fontWeight:700,fontSize:14,color:'#5e6738'}}>December 3, 2026 — LSA Pilot + Corporate Transition</div>
                    <div style={{fontSize:12,color:'#374151',marginTop:2}}>Zu Vuong (GYC) · Kate Latham (Primrose)</div>
                  </div>
                  <pre style={{fontFamily:'Poppins, sans-serif',fontSize:12,color:'#1f2937',lineHeight:1.8,padding:'16px',whiteSpace:'pre-wrap',wordBreak:'break-word',background:'#fafafa',margin:0}}>{`[Full Zoom transcript — 39 minutes]

Zu Vuong: Good morning!

Kate Latham: How are you?

Zu Vuong: I'm good, how are you?

Kate Latham: We will.

Zu Vuong: All right, sorry, I'm just closing some tabs, I'm sure, as you… Yes. What am I even working on online? Okay. Sounds good. Okay, so you booked this meeting, did you… is it because of the email that you got?

Kate Latham: Something in M3 made me do this, so here I am.

Zu Vuong: Something in M3 made you do this.

Kate Latham: When I logged in this week, I only did it for Burlington, so maybe it's still in the workspace for one of the other schools. No…

Zu Vuong: Why would it… I mean, I'm glad we're chatting anyway.

Kate Latham: Yeah, there was a new, like, right on the homepage, a pop-up across the top that had me fill in,

Zu Vuong: The intake? Again…

Kate Latham: questions, not necessarily questions, very general prompts, I guess, actually, I should say. And then at the end, it took me to a scheduling screen, and I could not finish the part on M3 until it somehow internally confirmed that I had booked this meeting.

Zu Vuong: Okay, I feel… I'm sorry, I feel like our system, like, booted you back into an onboarding status.

Kate Latham: Fair enough.

Zu Vuong: You're like, why am I doing this again? Okay. Wait, then where did your form submission go, then? Let me see. I mean, it doesn't really matter at this point, but… Yep, there you did. November 30th. Look at you go.

Kate Latham: I'll do whatever it tells me, clearly.

Zu Vuong: No, I love that. I love that you're using it so much. Okay, well… Either way, I was actually… we were actually chatting internally, though, because one of the things that we've been talking about, I mean, Bruce's birthday was, like, basically Black Friday, and he's really wanting everyone to have a really successful January enrollment. And I know with you guys, we're a little bit limited by corporate, but we were like, is there any chance that you think there's worth having a conversation with corporate to see if we can help you run some local service ads? Or even getting access to your Google business profile, because there's those, like, two components.

Kate Latham: Yeah. I mean, I think we can definitely try. I'm a little… a little bit hesitant, just because recently we did learn, there's another program in the area. I don't think they're working with you guys. It sounds like they had… maybe, like, a parent who does, like, social media-based advertising, who was doing their social media ads for them, and they got in trouble with corporate because, Apparently, nobody else is supposed to be running ads. if a school is running ads on Facebook, it has to be through Whatever the…

Zu Vuong: Corporate account.

Kate Latham: Stupid. vendor is that corporate has, I can't remember who it is.

Zu Vuong: Is it Rose Marketing? No.

Kate Latham: No,

Zu Vuong: Okay, so it's more of that issue, as in, like, competition, or…

Kate Latham: So, and, like, I am ready to… we are allowed… internal schools are allowed to boost their own posts, which is technically what you guys are doing.

Zu Vuong: Yeah. So… Yeah.

Kate Latham: That's gonna be my… if anybody has anything to say to us, that's what they're gonna hear from me. But yeah, I…

Zu Vuong: Sorry, because we're posting it as an organic post.

Kate Latham: Exactly.

Zu Vuong: And then boosting it through your… yeah, okay.

Kate Latham: Yep, so that, I think, perfect workaround. So I don't know what the response will be that we will get, but I am absolutely open to asking. I'm actually… I have a meeting with our marketing… consultant next week? Okay. So I will absolutely talk to him about that.

Zu Vuong: Yeah, so essentially… Because I don't think they're doing… I don't even think corporate has maybe tested local service ads for you guys. Right. Or even search. Because if you guys want to do Google Ads, how would you do it?

Kate Latham: So, we would have to, hire the…

Zu Vuong: Oh, the marketing vendor, yeah, okay.

Kate Latham: that corporate has approved, and they do it. So right now, the only… there are, corporate is running national ads on, like, Google, for example, and so we will… we do get leads from those, But… yeah, there's nothing specifically for us running, and we're not… it's… oh, it's Drive Social is the marketing company. And I'm just… I'm not willing to spend our marketing dollars with them, because we have… we're not able to customize any of the copy, any of the imaging, it's all comes straight from corporate, and it's… crap, so I'm not… Not, we're not gonna do it.

Zu Vuong: Okay. Because that's, yeah, Barus was kind of… actually, he was in… I think he was at a conference or something, he was just like, I'm close to the CEO, or not close, but he's like, I'm in proximity to the CEO of… Primrose, and then he was like, I'm hoping to be able to tap him on the shoulder to see if we can have, like, start a conversation about, like, especially having you guys be our, like, a bit of a pilot for… Yeah.

Kate Latham: I think if he was… so, Primrose Corporate is in an interesting situation right now. So, our former CEO, David Berg, was diagnosed with late-stage cancer, and, like, basically… left in a day. And so, Primrose… school franchising company is not privately owned anymore. We haven't been for a few years. We're owned by private equity, basically. And so, the private equity company right now has a temporary CEO in place while they look for a permanent CEO. So the temporary CEO has no…

Zu Vuong: So…

Kate Latham: Commitment to any of the…

Zu Vuong: partnerships.

Kate Latham: You know, so I think now is an interesting time, if he was able to, You know, yeah, strike up a conversation.

Zu Vuong: conversation.

Kate Latham: now is… probably the… the CEO we have in place at the moment is the least tied to, like, sort of the primrose way.

Zu Vuong: Okay.

Kate Latham: So…

Zu Vuong: Would you be able to share their contacts?

Kate Latham: Yeah, let me, I am sure I have their email somewhere, So I will find that, and…

Zu Vuong: I wonder if there's a way to tactfully be like, we've been working with… Right. Like, Kate and team.

Kate Latham: Right.

Zu Vuong: In a subtle way, without overstepping on people's toes.

Kate Latham: Yeah.

Zu Vuong: And we just want to be able to help them.

Kate Latham: Right. Okay. Yeah, no, I think that would be… Now is potentially a very good time for that.

Zu Vuong: Yeah, because everything is related in Japanese.

Kate Latham: I'll find that email, get it over to you.

Zu Vuong: Okay, perfect, because I think that, yeah, January's coming up, and we're just like, how do we… Try to move the needle on this.

Kate Latham: And I mean, then, worst comes to worst, what we can do… I'm pretty sure I have given you guys the login information to Yext.

Zu Vuong: Let me get that from Sebastian.

Kate Latham: You can log in as us. Yeah. And we do have access to post,

Zu Vuong: to the Google Business Profile and stuff like that. Yeah, we did see that. Like, there was, like, an impro- we were like, oh, all of a sudden, we're like. There's actually a little bit more access and a little bit more data that we can see without directly going into the account.

Kate Latham: Yeah, so… I mean, totally fine with you guys using our login and going in there and doing whatever,

Zu Vuong: Okay.

Kate Latham: fine.

Zu Vuong: Okay, and my follow-up question would be, in terms of, like, the ownership document for your… your school, like, would your name, or you guys have your name on, like, the insurance documents and the… Because I was without overstaffing, I was like, technically, we could probably set up an ad account under your name.

Kate Latham: Yeah, yeah.

Zu Vuong: Google ad account, yeah.

Kate Latham: So it's… Well, that's true, too, because we're… so, yes, with Primrose, we are Primrose School of Burlington, but our legal entity, which Primrose has nothing to do with, is STARS Learning Corporation. So that is a… like, that is our registered business. We're STARS Learning Corporation doing business as Primrose School of Burlington.

Zu Vuong: And that's on official paperwork as a DBA, okay.

Kate Latham: everything. Like, our employees get their paychecks from STARS.

Zu Vuong: stars.

Kate Latham: We pay taxes from STARS Learning Corporation.

Zu Vuong: Interesting.

Kate Latham: I never thought of that. That's a… and each school has their own…

Zu Vuong: like, legal entity that does business, a DBA as Primrose. Because, yeah, technically, as long… because that's really what we would need to create a Google Ad account, as long as it has the owner's name, the school, or the DBA, and… In principle, you could create, and it wouldn't necessarily compete with.

Kate Latham: Right.

Zu Vuong: rows, because it's not the same. The account, ad account, or anything.

Kate Latham: I'm very open to that, and I… yeah, that would be… Awesome.

Zu Vuong: I mean, pardon me, it's like, do we just, like, try it?

Kate Latham: Yeah, yeah.

Zu Vuong: Yeah?

Kate Latham: Let me know what you need as far as paperwork, and I can get it over to you.

Zu Vuong: Okay, perfect, because you haven't done any… you yourself haven't set up any, like, ad accounts, Google ad accounts.

Kate Latham: No.

Zu Vuong: Okay, yeah. Basically, we just need, like, a driver's license, a tax document. I can send this all to you via email, too, but, like, a tax document that has, your name, owner's name, the DBA, And… I think that's really it, as long as it matches. And then insurance document, and then license.

Kate Latham: Okay?

Zu Vuong: And as long as it has that, then I think we're… actually okay to…

Kate Latham: Okay.

Zu Vuong: Try it.

Kate Latham: Cool.

Zu Vuong: Oh, why not?

Kate Latham: Yeah, yeah, I love that. Okay.

Zu Vuong: Yeah, and that way we can kind of run ads and or… and, like, at the very least, do the local service ads, because I think that'll be something that might be interesting. So you actually get calls, and you get charged by the calls, and it'll be… you can track it… you can track it through your CRM, right?

Kate Latham: That's a good question.

Zu Vuong: Like, the phone number that you guys have right now out in the… out in the ether, does that track… if somebody calls that number, does that get recorded?

Kate Latham: Yo.

Zu Vuong: Oh, okay.

Kate Latham: When a lead calls into the school, what happens is that whoever answers the phone takes their information and puts it into ProCare as a manual lead.

Zu Vuong: Okay.

Kate Latham: Yes.

Zu Vuong: Okay, either way, that's still not bad, because, the way local service ads work is, Google records the call. So either way, you'll get the phone number, you'll be able to listen to the call.

Kate Latham: Oh, cool.

Zu Vuong: Cause it should… it only charges you for a valid lead.

Kate Latham: Yeah.

Zu Vuong: So if somebody… if it's a wrong number, you won't get charged, and you can, like, monitor it, so you can actually hear the recording, too. And then, yeah, if they manually input it, then you can actually track that entire journey. And ideally, what we've been finding is, like, it's… been a little bit more easy as an ROI tracking, because you can literally track that number all the way to enrollment, hopefully, and then also see, right? Being like, where are the gaps right now in terms of the sales funnel? Like… we got this late, but, like, why can't we close it? Or, like, why can't… yeah.

Kate Latham: Absolutely. Cool. Okay.

Zu Vuong: Okay, cool. Alright, so, what we'll do then is let me send you some information and get that set up. Actually, you know, let me just see what else I might need from you.

Kate Latham: Okay.

Zu Vuong: Ta-da, click. Otherwise, how have you guys been doing?

Kate Latham: Well, we did see a dip in leads, this past month, They've actually… since August, leads have steadily declined, but… at the same time, the amount of leads… because I manually track since… corporate doesn't give us a way to do it. I manually track the leads that are produced from SEO, AIO, our Google business profile. And so, though… overall leads are decreasing, the percentage of our leads that are coming from AIO, SEO, and our Google Business Profile are… have been increasing, to where, I think last month it was, like, 52% of our leads were from those sources, up from 27% when we first started with you guys. That's good.

Zu Vuong: That's good. And that's great that you're tracking… you're able to track that source, because, yeah, that is good, because, I mean, things are working, but yeah, it might just be, in general, volume. Right. Of… search. Right. And I think Massachusetts is hard, I feel like. I remember that, like, I just remember, yeah. Massachusetts in general is hard.

Kate Latham: Yeah, yep.

Zu Vuong: Okay, let me pull up… Can you… are you… okay, actually, let me check your M3. Are you putting that data into that funnel?

Kate Latham: I do, it doesn't… I mean, that's just, like, all of our leads. I don't think there's a spot where I can put… yeah, the specific lead sources, but all… yes, I do put all of.

Zu Vuong: All the leads, okay, in general in there. Okay.

Kate Latham: That means the registrations, yep, all of that I put in there.

Zu Vuong: Because when you're… when you're tracking sources, you're manually doing that just by… based on, like, how they filled out the form, like, how did you hear about us, or, like…

Kate Latham: So if it comes in through our website… Yeah. Is tracked where they originated from.

Zu Vuong: Oh, okay, perfect, you can't dissect that.

Kate Latham: GPT, I can see if it was, you know, our Google Business Profile appointment link in our Instagram bio, and then I have trained our team that when they're taking lead calls, they're always asking.

Zu Vuong: Where did you hear?

Kate Latham: us, yeah. And so then I'm able to see…

Zu Vuong: Okay. Make a copy… I'm just gonna just pull up our LSA intake form and collect any information I can right now. Okay, let me share my screen. Sorry, this one… okay. Alright. Because we're doing it for two locations. I'm just gonna do this, cool. Oh, I do. Okay. Would it be your name on the documents?

Kate Latham: No, let's do… so, Kurt, C-U-R-T, And then VAN, V-A-N, space E-M-O-N, and he's listed for all the schools as one of the owners, so that's… you can use him for everything.

Zu Vuong: And then legal business name is…

Kate Latham: S-T-A-R-Z. learning core.

Zu Vuong: Again, DBA, Primrose, Burlington.

Kate Latham: Morse School of Burlington, yep.

Zu Vuong: Burlington… Oh god, how do I spell this? Champs? Champs? Champs?

Kate Latham: Yeah.

Zu Vuong: Or…

Kate Latham: Yes, and that one is, that's not SARS learning. What the heck is…

Zu Vuong: Oh, it's not the same, huh?

Kate Latham: No, no, they're 3 separate ones.

Zu Vuong: Oh, okay, okay, okay.

Kate Latham: Hold on, I don't know what is happening. Oh, it's ARCH, A-R-C-H Learning Corp.

Zu Vuong: A-R-C-H. Okay, perfect.

Kate Latham: And then Ubern is Douglas Learning Corp.

Zu Vuong: Oop. Oh. Douglas. Oops, cat. And all with Kurt under there. Okay, perfect. Okay, so the addresses I can populate, because we have that, that's perfect. Business number can populate this, that's fine. Business start year.

Kate Latham: Okay, Burlington was 2014.

Zu Vuong: Okay.

Kate Latham: Chelmsford? Okay, so Arch, we bought, and that was… Oh, you're really testing me here. 2022?

Zu Vuong: All good, all good, if we need to.

Kate Latham: As, Woburn was… 2021… And so, no, Chelmsford was later then. Chelmsford must have been 2023, because there was more than just a year in between.

Zu Vuong: You know what? We put this in… oh, we don't have access to your Google Business Profile.

Kate Latham: It's true. Oh, I do, though. Hold on, let me… Oh, though you know what, it's… well, it'll be right for everywhere but Chelmsford.

Zu Vuong: Gdp, yes, fully verified. We're gonna say no… Wait, why do we… Nice. Would you guys be open to search ads? I just have this thought, I know we have to have some access to GBP, we'll see if we can use whatever we have in Yext. But… If not… If they, for whatever reason, maybe we can always pivot to, like, search ads.

Kate Latham: Yeah, okay, okay.

Zu Vuong: Okay, and the website era. While you're looking at that… Burlington… Amazing. Okay. That's really just by name, CHEMSBERD… That's not it.

Kate Latham: our purchase of Chelmsford was finalized in 2024.

Zu Vuong: Oh, okay.

Kate Latham: We started it in 2023, but it was finalized 2024. So that was when Arch Learning Company started then, technically.

Zu Vuong: Okay, perfect. Page not found.

Kate Latham: If you do… so we own the domains, I don't know if that matters, but if you do Primroseburlington.com, PrimroseChelmsford.com, and PrimroseWoburn.com, we own those domains and have whatever access via GoDaddy to… Do things with… some things with them.

Zu Vuong: Oh, interesting! And it just redirects right now, right? Like, that's really what we have, okay. Okay, that's actually a good thought, I actually don't know. Chum… okay, I also didn't… there's missing an L. Chelms… It's weird. Congrat. And then… burn. Let's see, those are you guys. Okay, perfect. Okay, so business license and registration…

Kate Latham: Okay, so that you need for…

Zu Vuong: So, well, yeah. So if you can just send a copy over… That would be great. And the name of the provider of the general liability insurer?

Kate Latham: Oh, I'm so sorry, hold on one minute, let me…

Zu Vuong: tips? In the meantime…

Kate Latham: Oh no, name's not there, hold on. I can't, let me get back to you, because I want to make sure I give you our current company… For the general liability insurance, yeah. Let me get back to you about that one, because…

Zu Vuong: cut.

Kate Latham: I have… what'd I have? is from 2025, so I just want to make sure this is still the same company, and that we didn't change over the past… Yeah.

Zu Vuong: Okay, sounds good. Yeah, so we'll just, I'll, I'll put an M3 task for you for the business license.

Kate Latham: Yeah.

Zu Vuong: The registration, and then the general liability insurer.

Kate Latham: Yep.

Zu Vuong: Actually, all this information, really. You don't have.

Kate Latham: Okay.

Zu Vuong: Not necessarily. Yeah, okay. But in general… what is this? Drop down? You have an insurance document ready, yes. Across the board, we just need the actual info. Worker comp required in your state, yes.

Kate Latham: Yeah, and then we have that as well.

Zu Vuong: And then worker comp document ready, yes. License insurance… And then, do you have a license for childcare and preschool?

Kate Latham: It is just one license in the state of Massachusetts.

Zu Vuong: Oh, okay, perfect.

Kate Latham: Great.

Zu Vuong: Okay, and then background checks. Number of field workers requiring a check?

Kate Latham: Yeah, every, every, every single employee.

Zu Vuong: Okay. Which is about how many?

Kate Latham: Let's see, I can give you the exact numbers…

Zu Vuong: And everyone's background checks are complete, I'm assuming, yes.

Kate Latham: So for Burlington, that is 34 people.

Zu Vuong: Okay.

Kate Latham: For Chelmsford, that is 41 people.

Zu Vuong: Yep.

Kate Latham: And then for Woburn… oh, also 41 people.

Zu Vuong: Okay… Targeting and budget. Okay, we kind of went through this during the Onboarding. I can see if I can find my notes again. But this is just more for, like. LSAs are interesting, they do it by zip codes. We can quickly pull up a map. I think we might have it in your GBP too, right? Like, the Yex…

Kate Latham: Yes, we did update that.

Zu Vuong: We did update that, right? Okay. Okay, you know what, I think we can pull it from that, so I don't, like, I won't worry about that, the service areas. Business hours must mirror GBP.

Kate Latham: That's 7.30 to 5.30 at all three schools.

Zu Vuong: 3 to 5.30… Okay, great. Yeah, we… normally for LSAs, we're suggesting 200 to start.

Kate Latham: together.

Zu Vuong: And then we can bump it up to… If we want to in January, or, like, after… right after Christmas, so we can maximize that. But we'll turn it off, if you want… if we want to get started. It'll take us some time to get started, but ideally we'll start it after Christmas. Okay. We, Yeah, and then we can see how that goes. Programs to target, I'm assuming, all programs? Yeah. You guys don't have infants, do you?

Kate Latham: We have infants through kindergarten, yeah.

Zu Vuong: Infants, toddlers…

Kate Latham: infants, toddlers… I don't know if you want the… from Rose-specific.

Zu Vuong: Toddlers… no, I think this is more, the more generation for toddler, pre-K, preschool. Pre-K.

Kate Latham: Okay, and kindergarten.

Zu Vuong: Kindergarten. Okay, great. Anything else to know? I don't think so. Do you have an MCC Google account? No. Because we'll be creating one for you guys. Okay, cool. So yeah, really, we just need the business registration license information. I'll send you the information for that, and I'll drop that into M3. We have the service areas in your GBP and Yext. If not through our other notes. Okay, I think we're good.

Kate Latham: Exciting, okay.

Zu Vuong: Yeah, let's, let's see.

Kate Latham: Alright.

Zu Vuong: Let's see if we can get this done. So, I'll send you the information of what documents we need, just copies of, and then I'll drop that in M3. You can attach it in M3 and just ping me.

Kate Latham: Okay.

Zu Vuong: There, or, or just send a quick email to Awesome.

Kate Latham: Okay, perfect.

Zu Vuong: And then… I think… what are… I mean, you're so on top of your tasks.

Kate Latham: Except for these tour ones, because I need the recordings from Rachel and Mackenzie and their.

Zu Vuong: Are you doing them?

Kate Latham: Avoiding me, yes, I talked to them last week about.

Zu Vuong: Recording it?

Kate Latham: A voice memo, so, they promised me this week they would, so we'll see.

Zu Vuong: Okay, because, yeah, I'm curious, because you saw… did you see the tour analyzer?

Kate Latham: They did.

Zu Vuong: Yeah. Did you have… you didn't have a copy of… you didn't have a recording of anything so far?

Kate Latham: Not yet, yeah.

Zu Vuong: Rachel.

Kate Latham: have both promised they will send to me, so I… yeah, I'll do.

Zu Vuong: Okay.

Kate Latham: thing.

Zu Vuong: Yeah, okay, perfect. The other piece is, the calendar for your organic social. So, I mean, I don't know if Corp will put this, but, one thing we… one thing the system does is it will create automated posts. I will say they're not the greatest.

Kate Latham: Yep.

Zu Vuong: But you can… at least it helps with volume and, like, frequency, and it's kind of based on, like, the themes of, like, the month. So, like, for example, like… If you want.

Kate Latham: I was playing with this last… week, I think we have our big, event for kindergarten registration coming up next month, so I added, like, I did I think everything you can in here. I put it in the calendar, and filled out all the event information.

Zu Vuong: Yeah.

Kate Latham: So this is… yeah.

Zu Vuong: Yeah, and so that… you can definitely do those manual posts. So, like, you scheduled this one, right? Like, for December 1st? Is that what it was?

Kate Latham: Yes. Yeah, perfect. Yeah, yeah, oh yeah, that's from the Kindergarten Showcase.

Zu Vuong: And you actually did it through here?

Kate Latham: Yes.

Zu Vuong: Cool! Amazing. And you did it for Google… Oh, you can't do it through a Google Business Profile, can you?

Kate Latham: Oh, you know, I can put it on there as a post, yeah, through Yext. I can't on here, but I can go into Yext and… To Yext.

Zu Vuong: to post. Okay.

Kate Latham: Yep.

Zu Vuong: Actually, we should be doing that if we have access to UREX, and we can do posting now. Okay, let me also… let me get back to that one, too, yikes.

Kate Latham: Freepy eye, freak.

Zu Vuong: GBP? Yeah, you can do that, because, essentially what you can do, too, if you're interested, is… here, I'll just set it up as an example, and then you can always feel like I'm gonna opt out of everything. And we'll do it for Burlington. So there's, like, all these, like, holiday faith observances awareness days, and sometimes these are nice to just bulk up some of your content for frequency purposes, and just activity. So, like, we could… let's… I always find, like, these, like, classroom ideas, like, pretty… good and innocent and, like, fine, or even, like, fun national days to include. You can… basically, what you're doing here in the calendar preferences is opting into the system auto-generating posts for you.

Kate Latham: Yeah.

Zu Vuong: If you do review each or skip all, it won't generate anything for you. So let's just, for fun and example, do the fun national holidays and classroom activities. to try. And so, what that means is, coming down here, this is kind of where you actually see what kind of different posts it will have. So, there's 85 in review. You've opted into… 403. Okay, well, maybe not. But basically what this means is, like, in, like, the opt-in, that means that you just… the system will generate a post for these really innocent… Random. House plan appreciated. Like, this is obviously not relevant, so you can always opt out. Yeah. So you can kind of see all year, or you can filter by month, so sometimes.

Kate Latham: Yes.

Zu Vuong: It's a little bit easier to go month to month. And then… If you want to opt out of anything, you can, and if you leave everything in review, it's just not going to generate anything, so that's perfectly fine. And then you can set a schedule. So, let's say we… let's turn it on, prepare Google posts automatically… oh, we don't have it connected, though. Either way. Either way, we'll just edit, because it doesn't matter if it's not connected, it's not going to do anything, but we'll do it for your Facebook and Instagram, at the very least. So you can kind of set a schedule. So you wanted to post, you want to post every day, for example, or just Monday through Friday? Or Sunday through Friday, but you can opt in and click in. It'll choose… you can choose what time of day, so 10… 10 a.m. You can choose the amount of posts it generates for you per week, depending on if it has enough. But 3 is the kind of the standard, and then, ideally, you can review it a month at a time, but I feel like there's a certain date you have to do it by. Just save that. And then confirm preferences, because if not, the system won't really generate anything for you. So once you do that, in the media poster right now, there's nothing… it usually would generate in the media poster. We should change this to the Google Business Profile, but we called it Media Poster. It will have posts for you to generate, or to review here. So… This is really just to opt-in to… Creating posts? Like, that calendar preference up here. And then you still have to approve everything before it gets published.

Kate Latham: That makes sense.

Zu Vuong: You have a chance. And it'll also start to populate in the calendar for you to view.

Kate Latham: Awesome.

Zu Vuong: And then the social poster is also something you can do, so… You can choose the center… We'll do the destination too, we'll add the Instagram as well. And then here, because you kind of already set your preferences, like those themes, you really just have to go in here and, again, set the cadence.

Kate Latham: Okay, yeah.

Zu Vuong: So, I will just do this. You can always change this. And save. And now that you've toggled this on, it will start to prepare some posts for you. same with this. Let's toggle it on… Save… And then in the social poster, you'll see it looks different. It'll start to generate posts for you to review, and I can kind of show you what… Am I in the admin? Here, let's pull this one up. Who has there? Active learning. Oops. I'll show you what it kind of looks like. So it also does depend on having photos in there, but… So you can see that the system has kind of started generating posts for them. So you can always see in the calendar, it starts to generate, like, I don't know, this is December 9th. You can see the post, they'll be specific to the… and it'll pull images from whatever… whatever is in the… M3 platform right now. So that's where the image optimization.

Kate Latham: I think I need to work… I think I need to work on that, because I'm not sure… If everything…

Zu Vuong: Yeah, and this is kind of random too, right?

Kate Latham: I'm not… yeah, I'm not sure how much pulled in from Google Business, or from the Google,

Zu Vuong: drive.

Kate Latham: I've…

Zu Vuong: We probably would have synced everything, but let's take, like… we're still working on this platform, it's a little backwards, but… so in the brand studio, at the bottom, so the cloud is essentially what the M3 platform pulls from. For images. And then it's actually a very specific folder, so within the client… cloud, client asset. And then for you, because the Burlington has all the three locations, you can actually specify, so let's go to Burlington. Images… This is where you can drop images, and this is probably where we synced all your images.

Kate Latham: Got it.

Zu Vuong: So that it'll pull into the image optimizer, and then you can do it per…

Kate Latham: Clean it up a little bit, then.

Zu Vuong: Yeah.

Kate Latham: All three schools are here, so I.

Zu Vuong: I'm like, this doesn't really need to be in there.

Kate Latham: Right.

Zu Vuong: This doesn't really need to be in there. I'll just delete some for you. Because either way, these are also sitting in your drive, and this is something that our… I think our team generated for you.

Kate Latham: Yep, okay.

Zu Vuong: Delete… Because essentially, yeah, it'll take photos from here, and then in the image optimizer, what it does… is it starts to tag. So you can see that it has preschool, indoor play, sensory play, If it's a child, it'll start tagging. Preschool. It tries to identify the age category, too.

Kate Latham: Yep.

Zu Vuong: Preschool underplay, and then that way you can actually start to filter to, like, by age group.

Kate Latham: do we have?

Zu Vuong: Yeah, exactly. And then the… once you're in there, the review section is images that, like, the system, the AI system was like, I'm not really sure what this is. So you can kind of opt it in or not, save and approve, or you can skip it.

Kate Latham: Yeah.

Zu Vuong: And then consent, I think everything was already consented, so you're good to go. But sometimes there will be some images that pop up as you're adding them that probably need consent. You can consent all of them, typically.

Kate Latham: Okay.

Zu Vuong: But yeah, that's what the media poster will pull from, so, is the image optimizer. Now, one thing you can do to save some time, if you have a Google Drive. with photos in it, is you can connect the Google Drive. And it should, in principle, also populate.

Kate Latham: Okay. Okay, that makes sense.

Zu Vuong: Yeah. But otherwise… Go to the cloud, go to the client asset. go to a specific location, you can drop and upload some photos to each location, from the Burlington, at the very least. And then this setup for the calendar, you'll want to do for the other locations as well.

Kate Latham: Yep, that makes sense.

Zu Vuong: Yeah. And then, I'm actually curious, the Partnership Builder is brand new to us, as in we just launched it, like, last week, or… so I haven't had a chance. Curious to know. If you test it out, let me know.

Kate Latham: I will, yeah.

Zu Vuong: Because essentially what I think this is, like, Bruce's also big view, is just kind of helping you kind of identify some partners and businesses around, and seeing… building some assets to help build that. Yeah.

Kate Latham: Okay. And then, just so that you have it on your radar, I do not have any sort of timeline of when this is happening, but Primrose has announced that we will be ending our partnership with ProCare. Okay. Over to Line Leader.

Zu Vuong: Oh, big news.

Kate Latham: Yeah, yeah, so don't know when it's happening. Okay. But, at some point. that will be occurring. I think they said by the new school year, so sometime between now and September.

Zu Vuong: Except, okay.

Kate Latham: So…

Zu Vuong: You know what? Line Leader's really robust, as in, like, they've definitely done a great, like, an overhaul of the user experience. At first, it was a little, like, a little older, but, the reporting, and especially, I think, for you, the reporting piece is really… is great. And then they have a CRM number that you can actually connect.

Kate Latham: Integrated, awesome.

Zu Vuong: Integrate, yeah. That's very cool.

Kate Latham: Yeah.

Zu Vuong: Okay, cool. Alright, so I will leave you with that, because I don't think there's anything else we can really integrate, because there's nothing…

Kate Latham: Okay.

Zu Vuong: And then I'll give you… I'll put a task in for you, for the Google… LSAs and what we need there.

Kate Latham: Okay, that sounds good.

Zu Vuong: Yeah. Anything else on your end?

Kate Latham: No, this is great.

Zu Vuong: Okay. Do you have any new creative assets from corporate or anything for the January enrollment?

Kate Latham: Nothing that they announced, But yeah, let me… let me see if there's anything that they just, like, sort of quietly put up. And then, yeah, just our… our big focus for January is kindergarten. Okay. Yeah.

Zu Vuong: Kindergarten… and do you… no promos or anything, for January and winter?

Kate Latham: No.

Zu Vuong: Kindergarten… Yeah, I'll, check in with our team to see if there's any other, creatives that we have ready for January enrollment or anything as we progress. Yeah.

Kate Latham: Alright, thank you.

Zu Vuong: talking to you, of course! I'm excited to test this LSA out and see.

Kate Latham: I know.

Zu Vuong: in.

Kate Latham: Love it.

Zu Vuong: Okay, alright, okay, talk to you soon.

Kate Latham: Sure.

Zu Vuong: Yeah, sounds good. Bye, Kate.`}</pre>
                </div>


                {/* July 15, 2026 — Paid Media Onboarding */}
                <div style={{background:'#fff',border:'1px solid #e8eadf',borderRadius:8,overflow:'hidden'}}>
                  <div style={{background:'#f0f3e8',padding:'12px 16px',borderBottom:'1px solid #e8eadf'}}>
                    <div style={{fontWeight:700,fontSize:14,color:'#5e6738'}}>July 15, 2026 — Paid Media Onboarding</div>
                    <div style={{fontSize:12,color:'#374151',marginTop:2}}>Zu Vuong, Zac Alcampo, Sebastian Estrada (GYC) · Kate Latham (Primrose)</div>
                  </div>
                  <pre style={{fontFamily:'Poppins, sans-serif',fontSize:12,color:'#1f2937',lineHeight:1.8,padding:'16px',whiteSpace:'pre-wrap',wordBreak:'break-word',background:'#fafafa',margin:0}}>{`[Pre-call — Internal]
Zu: I just tried to have a little snack between meetings.
Zac: I haven't eaten yet today. It's great.
Zu: Kate is here. I need Sebastian here.
[Zac steps outside briefly. Sebastian joins.]
Zu: I'm gonna resume recording and let her in. Okay.

[Kate joins — 2:05]
Zu: Hi Kate, how are ya?
Kate: I'm doing well, how are you?
Zu: Good. I've got the team here today.
Zac: Hi Kate.
Kate: Hi, nice to meet you, Zach.
Zu: Okay, so today we're really... I mean, this was booked as your Paid Media Onboarding, but we talked about how to set up your ads already — we already conceptualized that. So I've shortened the call today, and Sam will show you where we're going to be putting your ads. We already have that one ad creative that we've updated — we're gonna post it as an organic post first, and then run it as an ad. That's what we'll be doing for any of your ads going forward. So Zach had some questions because he's working on the next set of creatives for you guys.
Kate: Okay. Awesome.
Zu: Where shall we jump in first? Seb — do you want to show Kate?

[Sebastian — Content Calendar Walkthrough]
Sebastian: Yeah. Kate, I remember you're pretty familiar with Planner, right?
Kate: Yep.
Sebastian: Let me share my screen and show you this data. [shares screen — Meta Planner/content calendar]
Zu: Kate, you already kind of saw the ad creatives — yeah. And then we added the website link at the end, put some feedback in terms of demographics — so we made the kids Asian, Indian, try to be that represented demographic.
Kate: Okay.
Sebastian: We're also going to be building custom audiences. A big one was — we have your service areas based from our SEO — but one of the big ones I wanted to test was the last 3 to 4 months worth of leads, specifically the ones that didn't enroll. We want to retarget them back into an interested phase.
Kate: Mmm.
Sebastian: All we really need is addresses — we don't need names. If we wanted to get specific, even emails, and have Facebook track them down if they use the same email — that's another idea too. But at the very beginning, we're going to be generating data.
Sebastian: We're going to be in data mode in the next couple of weeks.
Sebastian: In Planner — these are for the 20th, Monday. Today's the 15th.
Zu: It's 11:45 AM. I think that's based on your Meta setup.
Sebastian: Is that how we're setting it up — early in the morning? Okay. Um, so yeah, in here you'll be able to just click, listen to it, have a look at the content.
Sebastian: The team has been briefed about the "now enrolling" that Rachel hates so much.
Kate: Okay. Yep.
Sebastian: But yeah — just have a look. We want to schedule them out. When we get new content, give it a few days for you guys to have a look. That also allows the algorithm to generate some organic awareness and engagement — which helps the campaign start from some data rather than zero, and then get turned into an ad.
Kate: Okay.
Sebastian: Do you have any questions around that?
Kate: I don't think so. I will let my in-school social media coordinators know not to mess with anything they see in there that they did not do.
Sebastian: Okay. If they have questions, they can always reach Austin at Grow Your Center.
Kate: Yeah.
Zu: If they see something they're not familiar with, they can probably submit to us.
Kate: Yeah, okay.
Zu: We have this scheduled for each location too — so you might just have to go to each. And it'll be a slightly different video creative for each.
Kate: Okay.
Zu: Pretty straightforward on that set. So yeah, you can review that and let us know. But otherwise, it'll be scheduled up Monday. And if not, let us know if you want it to go sooner.
Kate: Yeah, I think Monday is fine.
Zu: Okay. And then Zach, you had questions for Kate?

[Zac — Creative Direction]
Zac: Thanks for paying attention. Hey Kate. So glad you like the ads. And we'd like to do more elaborate ones with you if you would like, but it would take a little bit of different footage. From our side or from your side — first of all, how do you like those new ones?
Kate: I think they look pretty good. I was — I saw them the other day, actually, in the Google Drive. And I think at first glance they look pretty good. They're not exactly spot-on for what the classrooms look like, but no parent looking at them is going to know that.
Zu: Would know, yeah.
Zac: Okay, well that's good feedback, because for me I'm super particular about getting it like 1-to-1. I appreciate the feedback, but it's cool to know you guys don't really care that much. But it is my mission to get it as exact as possible. But if it does the job — the idea is just to give them a feeling and a sense of the size and the vibe — if that's what it's doing, that is great. [shares screen] Let me show you what these other ads look like.
Zac: This is a runaround ad — a point-of-view ad, first-person shooter, we call it behind-the-scenes. It's a little bit more involved. We need... [reads script]:
     "Looking for a childcare center that truly fuels your child's potential? At our center, we are completely screen-free. Every single day is packed with hands-on, brain-building activities that spark lifelong curiosity. Spaces are filling fast! Contact us today and book your personal tour!"
     Something like that — if you would like it. We just need more shots of the specific rooms you'd like to show.
Kate: Yeah. Okay.
Zac: And then there's this one we have in our back pockets. [reads script]:
     "If there was one place on Earth your kids could hang out — make it Let Them Be Kids and The Hangout. Book a tour today."
     Those ones are pretty schnazzy. All we do is take Google Earth footage and zoom out from your center to get that exact location. But if you'd like one of these, I just need to see the front of the school — the entrance — and what's immediately behind the door. Pictures, plus if you just grab your phone and do a wide shot of the building or the entrance, then walk through it — that would be great for us to construct it.
Kate: I'll add to the Google Drive. We have these weird sort of double entrances, so I'll add it and you can see what makes the most sense. I can probably get something up there at least for Burlington this weekend.
Zac: No rush. Additionally — if there are specific activities or a feature of a room you really want to show off, just dump it in the drive and let us know, and we can build something personalized for you around that. We can change the kids' ethnicities and age, have them doing whatever — playing, painting, cleaning up. Anything.
Kate: Okay. One thing we've really focused on in our marketing is using our students. We have releases. Many of us also have our own kids. I have a ton of images of kids with their teachers, kids engaged in activities — and we could definitely also do video footage. We have releases and we're definitely able to use that.
Zac: Sure. Throw it all up there. The reason we do AI kids is because a lot of people don't have that system in place and they're worried about using real kids. But if you guys have the footage, that's all the better. Do you prefer using the real-life kids and teachers, or are you okay with the AI stuff?
Kate: I think if we have the imagery, obviously you guys have a lot of data on what type of content and creative does well. If we have the imagery or footage you need to produce the creative — fantastic. Would love for you to use our faculty and students. If we don't, totally fine with AI.
Zac: Cool. Please just put it all in there. Based on your USPs and features of your centers, matching that to actual in-real-life footage is all the better. That's it for me, Zu.
Sebastian: Nice. We had to bring in the big guns, Kate. Zach is our creative director — he's overseeing your entire project.
Kate: Cool. Love that. Thank you.

[Sebastian — Budget Discussion]
Sebastian: Kate, one of the things I know we talked about on our last call — budgets.
Kate: Yeah.
Sebastian: I know that Burlington is in need of the biggest push. And I know the budgets you've used in the past have been around the $5 mark — per day, right?
Kate: Per day, yeah, yeah.
Sebastian: So with Burlington hovering around 56%, being the one that needs the most push... and Rachel would like the cap per school to be around $4,500 per month, but I think we can manage that.
Kate: Yeah, yeah — if I need to tell her we need to be more flexible than that, I can work on that.
Zu: So that's $15 a day per school.
Sebastian: Yeah, per school. I think if we were able to — I want to say $10 on Woburn, so like $20 split between Woburn and Chelmsford, and then maybe $25 to $30 for Burlington. I think that'll be a nice split, especially because we're going to be focusing on data right now and building that data — but also start working toward retargeting campaigns. Having that split, I think that will be a nice mix.
Kate: Yep.
Sebastian: I think that would kind of put you maybe around the range Rachel's talking about — if we do $30 on Burlington and $10 on the other two.
Kate: Okay.
Sebastian: We'll take note of that and get the production team to run with it.
Kate: Awesome.

[Wrap-up — 17:38]
Zu: Yeah, so I think at this point for the ad side of things — expect the organic to go out Monday. We'll give it a few days to get some data, and then we'll run the ads. So it'll basically both start next week.
Kate: Sounds good.
Zu: Unless you want to start sooner — that's also an option.
Kate: No, yeah, I think Monday is fine.
Zu: Okay, cool. And then Zach — when you drop content in the drive, Kate, we don't always get notified, so maybe just send a little note — "I've dropped some images" or "they're for Zach."
Kate: Yeah, I can do that. Yes, definitely.
Zac: Perfect. Yeah, that would be great. And if there are events or something like that, let us know and we can craft something around that.
Kate: Okay, yeah. We will be — the press release hasn't happened yet, but there will be a pretty significant one. A teacher at Woburn was just recently selected Teacher of the Year for the country. Primrose is working on that press release.
Zu: Oh wow.
Zac: Oh!
Kate: So that will be coming. And that'll probably be a good one to market, obviously.
Zac: Yeah. Beauty.
Sebastian: Yeah. Okay.
Zu: Are you guys gonna do socials for it?
Kate: We will, yeah.
Zu: Okay — we can certainly take that and add it to the ads if we want to promote that, just to create some awareness. We can put that into the ad campaign.
Kate: Okay, perfect. Yep. Awesome.
Zu: Um... I'm gonna add the tasks into your M3, Kate, for you — for getting us a list of your leads, your cold leads, for the last 120 days or so. Or did you want more?
Kate: Yes.
Sebastian: I think you mentioned you had about 600 in total, like lifetime. What was that number?
Kate: Oh, leads? No, we have thousands.
Sebastian: Thousands, yeah, yeah, yeah. If we can get that, because that's just data for us. But then I also want to filter a segment — last 120 days — and if you can segment that by no enrollments, that would be better.
Kate: Okay. Okay.
Sebastian: That would be better if we could do that.
Zu: I'll break that down for you into the task paper. And you want this per location, Seb?
Sebastian: Yes — the way I'm going to build the funnel is: I want data first, allowing the algorithm to learn. And then from there, I want to create branches — past 120 days of people that did not enroll, so we can re-engage them with content, get them back to the website. And from that, I want to start creating lookalike branches — having the algorithm find us more users that have the same behaviors, same interests — but all from the data. Not from the pre-built interests in Facebook, but from the data on its own. We let the system learn on what we have, and have it find more users like it.
Zu: I'll grab that information and put it into the M3 task for you, Kate — per each location — and also ping you for the front-of-buildings photos that Zach needs.
Kate: Yes. Yep.
Zu: Yeah. I think that's it. Just let us know when you guys add more photos too.
Kate: Okay, yes, yeah, I'll do that.
Zu: Any questions on your end for us right now?
Kate: I don't think so. I feel good and we'll get on it.
Zu: Perfect. Oh — actually, there is the new latest Blueprint drop that I think we did this week. Did you see it?
Kate: Yes. I'm going to work with our head of sales, Mackenzie. I think I put it in her calendar on Friday.
Zu: To record that, yeah. Perfect. You can put it into that Google Form, and then we'll be able to add that into the campaign as well.
Kate: Awesome. Yeah, that'll be great.
Zu: Cool. All right. I think that's it. We'll keep it short and sweet.
Kate: Perfect. Thank you, guys.
Zu: You're welcome. Thank you, everybody.`}</pre>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
