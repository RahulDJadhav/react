
// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 20, color = "currentColor", strokeWidth = 2 }) =>
  React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg", width: size, height: size,
    viewBox: "0 0 24 24", fill: "none", stroke: color,
    strokeWidth, strokeLinecap: "round", strokeLinejoin: "round"
  }, d.map((p, i) => React.createElement("path", { key: i, d: p })));

const Icons = {
  Users:    () => React.createElement(Icon, { d: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2","M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z","M23 21v-2a4 4 0 0 0-3-3.87","M16 3.13a4 4 0 0 1 0 7.75"] }),
  BarChart: () => React.createElement(Icon, { d: ["M12 20V10","M18 20V4","M6 20v-4"] }),
  Plus:     () => React.createElement(Icon, { d: ["M12 5v14","M5 12h14"] }),
  Search:   () => React.createElement(Icon, { d: ["M11 17.25a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5z","M16 16l3.5 3.5"] }),
  X:        () => React.createElement(Icon, { d: ["M18 6L6 18","M6 6l12 12"] }),
  Check:    () => React.createElement(Icon, { d: ["M20 6L9 17l-5-5"] }),
  Clock:    () => React.createElement(Icon, { d: ["M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z","M12 6v6l4 2"] }),
  Calendar: () => React.createElement(Icon, { d: ["M3 4h18v18H3z","M16 2v4","M8 2v4","M3 10h18"] }),
  ChevronR: () => React.createElement(Icon, { d: ["M9 18l6-6-6-6"] }),
  Message:  () => React.createElement(Icon, { d: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"] }),
  File:     () => React.createElement(Icon, { d: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z","M14 2v6h6","M16 13H8","M16 17H8","M10 9H8"] }),
  Download: () => React.createElement(Icon, { d: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4","M7 10l5 5 5-5","M12 15V3"] }),
  TrendUp:  () => React.createElement(Icon, { d: ["M23 6l-9.5 9.5-5-5L1 18","M17 6h6v6"] }),
  Award:    () => React.createElement(Icon, { d: ["M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z","M8.21 13.89L7 23l5-3 5 3-1.21-9.12"] }),
  Filter:   () => React.createElement(Icon, { d: ["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"] }),
};

// ─── THEME / CONSTANTS ────────────────────────────────────────────────────────
const C = {
  bg:      '#0f0f13',
  surface: '#16161e',
  card:    '#1c1c28',
  border:  '#2a2a3a',
  accent:  '#6c63ff',
  accent2: '#ff6584',
  green:   '#22c55e',
  amber:   '#f59e0b',
  blue:    '#3b82f6',
  purple:  '#a78bfa',
  muted:   '#6b6b80',
  text:    '#e8e8f0',
  subtext: '#9999b0',
};

const STATUS = {
  pending_screening:  { label: 'Pending Screening',   color: C.amber,  bg: 'rgba(245,158,11,0.15)',  step: 0 },
  screened:           { label: 'Screened',             color: C.blue,   bg: 'rgba(59,130,246,0.15)',  step: 1 },
  interview_scheduled:{ label: 'Interview Scheduled',  color: C.purple, bg: 'rgba(167,139,250,0.15)', step: 2 },
  feedback_submitted: { label: 'Feedback Submitted',   color: C.green,  bg: 'rgba(34,197,94,0.15)',   step: 3 },
};

const INITIAL_CANDIDATES = [
  { id:1, name:'Sarah Chen',       position:'Senior Frontend Developer', experience:'7 years', status:'pending_screening',   submittedDate:'2026-01-10', email:'sarah.chen@email.com',   phone:'+1 (555) 123-4567', resume:'sarah_chen_resume.pdf',   skills:['React','TypeScript','Node.js','CSS'],               department:'Engineering', screening:null, interview:null, feedback:null },
  { id:2, name:'Marcus Rodriguez', position:'Backend Engineer',          experience:'5 years', status:'screened',            submittedDate:'2026-01-08', email:'marcus.r@email.com',      phone:'+1 (555) 234-5678', resume:'marcus_resume.pdf',        skills:['Python','Django','PostgreSQL','AWS'],               department:'Engineering', screening:{ selectedBy:'John Smith',   selectedDate:'2026-01-09', notes:'Strong technical background' }, interview:null, feedback:null },
  { id:3, name:'Aisha Patel',      position:'UX Designer',               experience:'4 years', status:'interview_scheduled', submittedDate:'2026-01-05', email:'aisha.patel@email.com',   phone:'+1 (555) 345-6789', resume:'aisha_portfolio.pdf',      skills:['Figma','User Research','Prototyping','Design Systems'],department:'Design',      screening:{ selectedBy:'Emma Wilson',  selectedDate:'2026-01-06', notes:'Impressive portfolio' },         interview:{ date:'2026-02-20', time:'14:00', location:'Zoom',             panelMembers:['Emma Wilson','David Lee'],      scheduledBy:'HR Team' }, feedback:null },
  { id:4, name:'James Taylor',     position:'DevOps Engineer',           experience:'6 years', status:'feedback_submitted',  submittedDate:'2026-01-01', email:'j.taylor@email.com',      phone:'+1 (555) 456-7890', resume:'james_taylor_cv.pdf',      skills:['Kubernetes','Docker','CI/CD','Terraform'],          department:'Engineering', screening:{ selectedBy:'Michael Brown',selectedDate:'2026-01-02', notes:'Excellent DevOps exp.' },          interview:{ date:'2026-01-15', time:'10:00', location:'Conference Room A', panelMembers:['Michael Brown','Lisa Wang'], scheduledBy:'HR Team' }, feedback:{ rating:'strong_hire', technicalSkills:9, communication:8, cultureFit:9, notes:'Exceptional depth.', submittedBy:'Michael Brown', submittedDate:'2026-01-15' } },
  { id:5, name:'Priya Nair',       position:'Data Scientist',            experience:'3 years', status:'feedback_submitted',  submittedDate:'2026-01-12', email:'priya.nair@email.com',    phone:'+1 (555) 567-8901', resume:'priya_nair_cv.pdf',        skills:['Python','ML','TensorFlow','SQL'],                   department:'Data',        screening:{ selectedBy:'Lisa Wang',   selectedDate:'2026-01-13', notes:'Strong ML background' },         interview:{ date:'2026-01-20', time:'11:00', location:'Zoom',             panelMembers:['Lisa Wang','Bob Chen'],         scheduledBy:'HR Team' }, feedback:{ rating:'hire',        technicalSkills:8, communication:7, cultureFit:8, notes:'Good candidate.',     submittedBy:'Lisa Wang',    submittedDate:'2026-01-20' } },
  { id:6, name:'Tom Okafor',       position:'Product Manager',           experience:'8 years', status:'screened',            submittedDate:'2026-01-18', email:'tom.o@email.com',         phone:'+1 (555) 678-9012', resume:'tom_okafor_resume.pdf',    skills:['Roadmapping','Agile','Stakeholder Mgmt','Analytics'],department:'Product',    screening:{ selectedBy:'David Lee',   selectedDate:'2026-01-19', notes:'Very experienced PM' },           interview:null, feedback:null },
  { id:7, name:'Elena Vasquez',    position:'Marketing Manager',         experience:'5 years', status:'feedback_submitted',  submittedDate:'2026-01-03', email:'elena.v@email.com',       phone:'+1 (555) 789-0123', resume:'elena_vasquez_cv.pdf',     skills:['SEO','Content Strategy','Analytics','Branding'],   department:'Marketing',   screening:{ selectedBy:'Bob Chen',    selectedDate:'2026-01-04', notes:'Great creative vision' },        interview:{ date:'2026-01-12', time:'15:00', location:'Conference Room B', panelMembers:['Bob Chen','Emma Wilson'],       scheduledBy:'HR Team' }, feedback:{ rating:'no_hire',     technicalSkills:5, communication:8, cultureFit:6, notes:'Skills gap noted.',   submittedBy:'Bob Chen',     submittedDate:'2026-01-12' } },
  { id:8, name:'Raj Sharma',       position:'Full Stack Developer',      experience:'4 years', status:'pending_screening',   submittedDate:'2026-02-01', email:'raj.sharma@email.com',    phone:'+1 (555) 890-1234', resume:'raj_sharma_resume.pdf',    skills:['React','Node.js','MongoDB','Express'],              department:'Engineering', screening:null, interview:null, feedback:null },
];

// ─── UTILITY HOOKS ────────────────────────────────────────────────────────────
const { useState, useMemo, useCallback } = React;

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────
const Badge = ({ label, color, bg }) =>
  React.createElement('span', {
    style: { padding:'3px 10px', borderRadius:20, fontSize:12, fontWeight:600, color, background:bg, whiteSpace:'nowrap' }
  }, label);

const Btn = ({ children, onClick, variant='primary', disabled=false, small=false, style:extraStyle={} }) => {
  const base = {
    display:'inline-flex', alignItems:'center', gap:6, border:'none', borderRadius:10, cursor: disabled ? 'not-allowed':'pointer',
    fontFamily:'inherit', fontWeight:600, transition:'all 0.2s', opacity: disabled ? 0.45 : 1,
    padding: small ? '6px 14px':'10px 20px', fontSize: small ? 13:14,
  };
  const variants = {
    primary:  { background:`linear-gradient(135deg,${C.accent},#5046e5)`, color:'#fff', boxShadow:`0 4px 14px rgba(108,99,255,0.35)` },
    success:  { background:`linear-gradient(135deg,${C.green},#16a34a)`,  color:'#fff', boxShadow:`0 4px 14px rgba(34,197,94,0.3)` },
    danger:   { background:`linear-gradient(135deg,#ef4444,#b91c1c)`,      color:'#fff', boxShadow:`0 4px 14px rgba(239,68,68,0.3)` },
    ghost:    { background:'transparent', color:C.subtext, border:`1px solid ${C.border}` },
    outline:  { background:'transparent', color:C.accent,  border:`1px solid ${C.accent}` },
  };
  return React.createElement('button', {
    onClick: disabled ? undefined : onClick,
    style: { ...base, ...variants[variant], ...extraStyle }
  }, children);
};

const Input = ({ label, ...props }) =>
  React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:6 } },
    label && React.createElement('label', { style:{ fontSize:13, fontWeight:600, color:C.subtext } }, label),
    React.createElement('input', {
      ...props,
      style:{
        background:C.card, border:`1.5px solid ${C.border}`, borderRadius:10,
        padding:'10px 14px', color:C.text, fontSize:14, fontFamily:'inherit',
        transition:'border-color 0.2s', width:'100%',
        ...(props.style||{})
      },
      onFocus: e => { e.target.style.borderColor = C.accent; props.onFocus && props.onFocus(e); },
      onBlur:  e => { e.target.style.borderColor = C.border; props.onBlur  && props.onBlur(e); },
    })
  );

const Select = ({ label, options, ...props }) =>
  React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:6 } },
    label && React.createElement('label', { style:{ fontSize:13, fontWeight:600, color:C.subtext } }, label),
    React.createElement('select', {
      ...props,
      style:{
        background:C.card, border:`1.5px solid ${C.border}`, borderRadius:10,
        padding:'10px 14px', color:C.text, fontSize:14, fontFamily:'inherit', cursor:'pointer',
        width:'100%', ...(props.style||{})
      }
    }, options.map(o => React.createElement('option', { key:o.value, value:o.value }, o.label)))
  );

const Textarea = ({ label, ...props }) =>
  React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:6 } },
    label && React.createElement('label', { style:{ fontSize:13, fontWeight:600, color:C.subtext } }, label),
    React.createElement('textarea', {
      ...props,
      style:{
        background:C.card, border:`1.5px solid ${C.border}`, borderRadius:10,
        padding:'10px 14px', color:C.text, fontSize:14, fontFamily:'inherit',
        resize:'vertical', minHeight:100, transition:'border-color 0.2s', width:'100%',
        ...(props.style||{})
      },
      onFocus: e => { e.target.style.borderColor = C.accent; },
      onBlur:  e => { e.target.style.borderColor = C.border; },
    })
  );

const Slider = ({ label, value, onChange, min=1, max=10 }) =>
  React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:8 } },
    React.createElement('div', { style:{ display:'flex', justifyContent:'space-between' } },
      React.createElement('label', { style:{ fontSize:13, fontWeight:600, color:C.subtext } }, label),
      React.createElement('span', { style:{ fontSize:13, fontWeight:700, color:C.accent } }, `${value}/${max}`)
    ),
    React.createElement('input', {
      type:'range', min, max, value,
      onChange: e => onChange(parseInt(e.target.value)),
      style:{ width:'100%', accentColor:C.accent }
    })
  );

// Avatar with gradient initials
const Avatar = ({ name, size=44 }) => {
  const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  const hue = name.split('').reduce((a,c)=>a+c.charCodeAt(0),0) % 360;
  return React.createElement('div', {
    style:{
      width:size, height:size, borderRadius:12, flexShrink:0,
      background:`linear-gradient(135deg, hsl(${hue},70%,55%), hsl(${(hue+40)%360},70%,45%))`,
      display:'flex', alignItems:'center', justifyContent:'center',
      color:'#fff', fontWeight:700, fontSize:size*0.35,
      fontFamily:"'Syne', sans-serif"
    }
  }, initials);
};

// Pipeline step tracker
const PipelineTrack = ({ status }) => {
  const steps = ['Submitted','Screened','Scheduled','Feedback'];
  const cur = STATUS[status].step;
  return React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:0, marginBottom:20 } },
    steps.map((s,i) => React.createElement(React.Fragment, { key:i },
      React.createElement('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 } },
        React.createElement('div', {
          style:{
            width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
            background: i<=cur ? C.accent : C.card,
            border: `2px solid ${i<=cur ? C.accent : C.border}`,
            color: i<=cur ? '#fff' : C.muted, fontSize:12, fontWeight:700, transition:'all 0.3s'
          }
        }, i < cur ? React.createElement(Icons.Check) : i+1),
        React.createElement('span', { style:{ fontSize:10, color: i<=cur ? C.accent : C.muted, fontWeight:600, whiteSpace:'nowrap' } }, s)
      ),
      i < steps.length-1 && React.createElement('div', {
        style:{ flex:1, height:2, background: i<cur ? C.accent : C.border, margin:'0 4px', marginBottom:18, transition:'all 0.3s' }
      })
    ))
  );
};

// ─── MODALS ───────────────────────────────────────────────────────────────────
const Modal = ({ children, onClose, wide=false }) =>
  React.createElement('div', {
    style:{
      position:'fixed', inset:0, background:'rgba(0,0,0,0.7)', backdropFilter:'blur(6px)',
      display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:24, overflowY:'auto'
    },
    onClick: onClose
  },
    React.createElement('div', {
      style:{
        background:C.surface, borderRadius:20, width:'100%', maxWidth: wide ? 920:680,
        maxHeight:'90vh', overflow:'auto', boxShadow:`0 30px 80px rgba(0,0,0,0.6)`,
        border:`1px solid ${C.border}`, margin:'auto'
      },
      onClick: e => e.stopPropagation()
    }, children)
  );

// ─── ADD CANDIDATE MODAL ──────────────────────────────────────────────────────
function AddCandidateModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name:'', position:'', experience:'', email:'', phone:'', resume:'', skills:'', department:'Engineering' });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => {
    if (!form.name || !form.position || !form.email) { alert('Name, Position and Email are required.'); return; }
    onAdd({ ...form, skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean) });
  };
  const depts = ['Engineering','Design','Product','Data','Marketing','Sales','HR','Finance'].map(d=>({value:d,label:d}));
  return React.createElement(Modal, { onClose },
    React.createElement('div', { style:{ padding:32 } },
      React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28 } },
        React.createElement('div', null,
          React.createElement('h2', { style:{ fontFamily:"'Syne',sans-serif", fontSize:24, color:C.text } }, 'Add New Candidate'),
          React.createElement('p', { style:{ fontSize:13, color:C.subtext, marginTop:4 } }, 'Enter candidate details to begin the screening process')
        ),
        React.createElement(Btn, { onClick:onClose, variant:'ghost', small:true }, React.createElement(Icons.X))
      ),
      React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 } },
        React.createElement('div', { style:{ gridColumn:'span 2' } },
          React.createElement(Input, { label:'Full Name *', placeholder:'e.g. Sarah Chen', value:form.name, onChange:e=>set('name',e.target.value) })
        ),
        React.createElement(Input, { label:'Position *', placeholder:'e.g. Senior Frontend Developer', value:form.position, onChange:e=>set('position',e.target.value) }),
        React.createElement(Select, { label:'Department', options:depts, value:form.department, onChange:e=>set('department',e.target.value) }),
        React.createElement(Input, { label:'Experience', placeholder:'e.g. 5 years', value:form.experience, onChange:e=>set('experience',e.target.value) }),
        React.createElement(Input, { label:'Email *', type:'email', placeholder:'candidate@email.com', value:form.email, onChange:e=>set('email',e.target.value) }),
        React.createElement(Input, { label:'Phone', type:'tel', placeholder:'+1 (555) 000-0000', value:form.phone, onChange:e=>set('phone',e.target.value) }),
        React.createElement(Input, { label:'Resume Filename', placeholder:'resume.pdf', value:form.resume, onChange:e=>set('resume',e.target.value) }),
        React.createElement('div', { style:{ gridColumn:'span 2' } },
          React.createElement(Input, { label:'Skills (comma-separated)', placeholder:'React, TypeScript, Node.js', value:form.skills, onChange:e=>set('skills',e.target.value) })
        ),
      ),
      React.createElement('div', { style:{ display:'flex', gap:12, marginTop:28, justifyContent:'flex-end' } },
        React.createElement(Btn, { onClick:onClose, variant:'ghost' }, 'Cancel'),
        React.createElement(Btn, { onClick:submit, variant:'primary' }, React.createElement(Icons.Plus), 'Add Candidate'),
      )
    )
  );
}

// ─── CANDIDATE DETAIL MODAL ───────────────────────────────────────────────────
function CandidateModal({ candidate: c, activeRole, onClose, onScreenProfile, onScheduleInterview, onSubmitFeedback }) {
  const [tab, setTab] = useState('details');
  const [ivForm, setIvForm] = useState({ date:'', time:'', location:'', panelMembers:'' });
  const [fbForm, setFbForm] = useState({ rating:'hire', technicalSkills:7, communication:7, cultureFit:7, notes:'' });

  const tabs = ['details','screening','interview','feedback'];

  return React.createElement(Modal, { onClose, wide:true },
    // Header
    React.createElement('div', {
      style:{ padding:'28px 32px 0', background:`linear-gradient(135deg, #1a1a2e 0%, #16162a 100%)`, borderRadius:'20px 20px 0 0' }
    },
      React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 } },
        React.createElement('div', { style:{ display:'flex', gap:16, alignItems:'center' } },
          React.createElement(Avatar, { name:c.name, size:56 }),
          React.createElement('div', null,
            React.createElement('h2', { style:{ fontFamily:"'Syne',sans-serif", fontSize:22, color:C.text, margin:0 } }, c.name),
            React.createElement('p', { style:{ color:C.subtext, fontSize:14, margin:'4px 0' } }, c.position),
            React.createElement(Badge, { ...STATUS[c.status] })
          )
        ),
        React.createElement(Btn, { onClick:onClose, variant:'ghost', small:true }, React.createElement(Icons.X))
      ),
      React.createElement(PipelineTrack, { status: c.status }),
      React.createElement('div', { style:{ display:'flex', gap:4, borderBottom:`1px solid ${C.border}` } },
        tabs.map(t => React.createElement('button', {
          key:t, onClick:()=>setTab(t),
          style:{
            padding:'8px 20px', border:'none', background:'transparent', cursor:'pointer',
            color: tab===t ? C.accent : C.subtext, fontWeight:600, fontSize:14,
            borderBottom: tab===t ? `2px solid ${C.accent}` : '2px solid transparent',
            transition:'all 0.2s', fontFamily:'inherit', textTransform:'capitalize'
          }
        }, t))
      )
    ),

    // Tab Content
    React.createElement('div', { style:{ padding:32 } },

      // DETAILS TAB
      tab === 'details' && React.createElement('div', null,
        React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:24 } },
          [['Email', c.email],['Phone', c.phone||'—'],['Experience', c.experience||'—'],['Department', c.department||'—'],['Submitted', c.submittedDate],['Resume', c.resume||'—']].map(([k,v]) =>
            React.createElement('div', { key:k, style:{ background:C.card, borderRadius:12, padding:'12px 16px', border:`1px solid ${C.border}` } },
              React.createElement('p', { style:{ fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', margin:0 } }, k),
              React.createElement('p', { style:{ fontSize:14, color:C.text, fontWeight:500, marginTop:4, margin:0 } }, v)
            )
          )
        ),
        c.skills && c.skills.length > 0 && React.createElement('div', null,
          React.createElement('p', { style:{ fontSize:13, fontWeight:600, color:C.subtext, marginBottom:10 } }, 'SKILLS'),
          React.createElement('div', { style:{ display:'flex', flexWrap:'wrap', gap:8 } },
            c.skills.map((s,i) => React.createElement('span', {
              key:i, style:{ padding:'5px 12px', background:C.card, border:`1px solid ${C.border}`, borderRadius:8, fontSize:13, color:C.text, fontWeight:500 }
            }, s))
          )
        )
      ),

      // SCREENING TAB
      tab === 'screening' && React.createElement('div', null,
        c.screening ? React.createElement('div', { style:{ background:'rgba(34,197,94,0.08)', border:`1px solid rgba(34,197,94,0.3)`, borderRadius:14, padding:24 } },
          React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:10, marginBottom:16 } },
            React.createElement(Icons.Check),
            React.createElement('h3', { style:{ color:C.green, margin:0, fontSize:16, fontWeight:700 } }, 'Profile Screened & Approved')
          ),
          [['Selected by', c.screening.selectedBy],['Date', c.screening.selectedDate],['Notes', c.screening.notes]].map(([k,v]) =>
            React.createElement('p', { key:k, style:{ color:C.subtext, fontSize:14, marginBottom:8 } },
              React.createElement('strong', { style:{ color:C.text } }, k+': '), v
            )
          )
        ) : activeRole==='panel' ? React.createElement('div', null,
          React.createElement('p', { style:{ color:C.subtext, marginBottom:24, fontSize:14, lineHeight:'1.7' } },
            'Review this candidate\'s profile carefully. Your decision will determine whether they proceed to the interview stage.'
          ),
          React.createElement('div', { style:{ display:'flex', gap:12 } },
            React.createElement(Btn, { onClick:()=>onScreenProfile(c.id,'approve'), variant:'success' }, React.createElement(Icons.Check), 'Approve for Interview'),
            React.createElement(Btn, { onClick:()=>onScreenProfile(c.id,'reject'), variant:'danger'  }, React.createElement(Icons.X),    'Not a Fit')
          )
        ) : React.createElement('div', { style:{ textAlign:'center', padding:'40px 0', color:C.muted } },
          React.createElement(Icons.Clock), React.createElement('p', { style:{ marginTop:12 } }, 'Awaiting panel screening decision')
        )
      ),

      // INTERVIEW TAB
      tab === 'interview' && React.createElement('div', null,
        c.interview ? React.createElement('div', { style:{ background:'rgba(59,130,246,0.08)', border:`1px solid rgba(59,130,246,0.3)`, borderRadius:14, padding:24 } },
          React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:10, marginBottom:16 } },
            React.createElement(Icons.Calendar),
            React.createElement('h3', { style:{ color:C.blue, margin:0, fontSize:16, fontWeight:700 } }, 'Interview Confirmed')
          ),
          React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 } },
            [['Date', c.interview.date],['Time', c.interview.time],['Location', c.interview.location],['Panel', c.interview.panelMembers.join(', ')]].map(([k,v]) =>
              React.createElement('div', { key:k },
                React.createElement('p', { style:{ fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', margin:0 } }, k),
                React.createElement('p', { style:{ fontSize:14, color:C.text, fontWeight:600, marginTop:4 } }, v)
              )
            )
          )
        ) : c.screening && activeRole==='hr' ? React.createElement('div', null,
          React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 } },
            React.createElement(Input, { label:'Date', type:'date', value:ivForm.date, onChange:e=>setIvForm(f=>({...f,date:e.target.value})) }),
            React.createElement(Input, { label:'Time', type:'time', value:ivForm.time, onChange:e=>setIvForm(f=>({...f,time:e.target.value})) }),
            React.createElement(Input, { label:'Location', placeholder:'Zoom / Room A', value:ivForm.location, onChange:e=>setIvForm(f=>({...f,location:e.target.value})) }),
            React.createElement(Input, { label:'Panel Members (comma-sep)', placeholder:'John, Jane', value:ivForm.panelMembers, onChange:e=>setIvForm(f=>({...f,panelMembers:e.target.value})) }),
          ),
          React.createElement(Btn, {
            onClick:()=>{
              if (!ivForm.date||!ivForm.time||!ivForm.location){alert('Date, time and location required.');return;}
              onScheduleInterview(c.id,{...ivForm,panelMembers:ivForm.panelMembers.split(',').map(m=>m.trim()).filter(Boolean)});
            },
            variant:'primary'
          }, React.createElement(Icons.Calendar), 'Schedule Interview')
        ) : React.createElement('div', { style:{ textAlign:'center', padding:'40px 0', color:C.muted } },
          React.createElement(Icons.Clock),
          React.createElement('p', { style:{ marginTop:12 } }, !c.screening ? 'Profile must be screened first' : 'Interview not yet scheduled')
        )
      ),

      // FEEDBACK TAB
      tab === 'feedback' && React.createElement('div', null,
        c.feedback ? React.createElement('div', null,
          React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 } },
            React.createElement('h3', { style:{ color:C.text, fontWeight:700, margin:0 } }, 'Interview Feedback'),
            React.createElement('span', { style:{
              padding:'6px 16px', borderRadius:20, fontWeight:700, fontSize:13,
              background: { strong_hire:'rgba(34,197,94,0.15)', hire:'rgba(59,130,246,0.15)', maybe:'rgba(245,158,11,0.15)', no_hire:'rgba(239,68,68,0.15)' }[c.feedback.rating],
              color: { strong_hire:C.green, hire:C.blue, maybe:C.amber, no_hire:'#ef4444' }[c.feedback.rating]
            } }, c.feedback.rating.replace('_',' ').toUpperCase())
          ),
          React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:16, marginBottom:24 } },
            [['Technical', c.feedback.technicalSkills],['Communication', c.feedback.communication],['Culture Fit', c.feedback.cultureFit]].map(([k,v]) =>
              React.createElement('div', { key:k, style:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:16, textAlign:'center' } },
                React.createElement('p', { style:{ fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', margin:0 } }, k),
                React.createElement('p', { style:{ fontSize:28, fontWeight:800, color:C.accent, fontFamily:"'Syne',sans-serif", margin:'8px 0 0' } }, v+'/10')
              )
            )
          ),
          React.createElement('div', { style:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:16 } },
            React.createElement('p', { style:{ fontSize:12, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 } }, 'Notes'),
            React.createElement('p', { style:{ fontSize:14, color:C.text, lineHeight:'1.7', margin:0 } }, c.feedback.notes),
            React.createElement('p', { style:{ fontSize:12, color:C.muted, marginTop:12 } }, `Submitted by ${c.feedback.submittedBy} · ${c.feedback.submittedDate}`)
          )
        ) : c.interview && activeRole==='panel' ? React.createElement('div', null,
          React.createElement('div', { style:{ display:'grid', gap:16 } },
            React.createElement(Select, {
              label:'Overall Rating',
              options:[{value:'strong_hire',label:'⭐ Strong Hire'},{value:'hire',label:'✅ Hire'},{value:'maybe',label:'🤔 Maybe'},{value:'no_hire',label:'❌ No Hire'}],
              value:fbForm.rating, onChange:e=>setFbForm(f=>({...f,rating:e.target.value}))
            }),
            React.createElement(Slider, { label:'Technical Skills', value:fbForm.technicalSkills, onChange:v=>setFbForm(f=>({...f,technicalSkills:v})) }),
            React.createElement(Slider, { label:'Communication',    value:fbForm.communication,    onChange:v=>setFbForm(f=>({...f,communication:v})) }),
            React.createElement(Slider, { label:'Culture Fit',      value:fbForm.cultureFit,       onChange:v=>setFbForm(f=>({...f,cultureFit:v})) }),
            React.createElement(Textarea, { label:'Detailed Notes *', placeholder:'Share observations, strengths, concerns...', value:fbForm.notes, onChange:e=>setFbForm(f=>({...f,notes:e.target.value})) }),
            React.createElement(Btn, {
              onClick:()=>{ if(!fbForm.notes.trim()){alert('Notes are required.');return;} onSubmitFeedback(c.id,fbForm); },
              variant:'success'
            }, React.createElement(Icons.Message), 'Submit Feedback')
          )
        ) : React.createElement('div', { style:{ textAlign:'center', padding:'40px 0', color:C.muted } },
          React.createElement(Icons.Clock),
          React.createElement('p', { style:{ marginTop:12 } }, !c.interview ? 'Interview must be scheduled first' : 'No feedback yet')
        )
      )
    )
  );
}

// ─── REPORTS MODULE ───────────────────────────────────────────────────────────
function ReportsModule({ candidates }) {
  const [reportFilter, setReportFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  // Derived metrics
  const stats = useMemo(() => {
    const total = candidates.length;
    const byStatus = { pending_screening:0, screened:0, interview_scheduled:0, feedback_submitted:0 };
    const byDept = {};
    const byRating = { strong_hire:0, hire:0, maybe:0, no_hire:0 };
    const avgScores = { tech:[], comm:[], culture:[] };
    let conversionCount = 0;

    candidates.forEach(c => {
      byStatus[c.status]++;
      byDept[c.department] = (byDept[c.department]||0) + 1;
      if (c.feedback) {
        byRating[c.feedback.rating]++;
        avgScores.tech.push(c.feedback.technicalSkills);
        avgScores.comm.push(c.feedback.communication);
        avgScores.culture.push(c.feedback.cultureFit);
        if (c.feedback.rating === 'strong_hire' || c.feedback.rating === 'hire') conversionCount++;
      }
    });

    const avg = arr => arr.length ? (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(1) : '—';
    const withFeedback = candidates.filter(c=>c.feedback).length;
    const conversionRate = withFeedback > 0 ? ((conversionCount/withFeedback)*100).toFixed(0) : 0;

    return { total, byStatus, byDept, byRating, avgScores, avg, conversionRate, withFeedback };
  }, [candidates]);

  // Chart data helpers
  const statusChartData = [
    { name: 'Pending',   value: stats.byStatus.pending_screening,   fill: C.amber  },
    { name: 'Screened',  value: stats.byStatus.screened,             fill: C.blue   },
    { name: 'Scheduled', value: stats.byStatus.interview_scheduled,  fill: C.purple },
    { name: 'Feedback',  value: stats.byStatus.feedback_submitted,   fill: C.green  },
  ];

  const deptChartData = Object.entries(stats.byDept).map(([name, value]) => ({ name, value }));

  const ratingChartData = [
    { name:'Strong Hire', value:stats.byRating.strong_hire, fill:C.green  },
    { name:'Hire',        value:stats.byRating.hire,        fill:C.blue   },
    { name:'Maybe',       value:stats.byRating.maybe,       fill:C.amber  },
    { name:'No Hire',     value:stats.byRating.no_hire,     fill:'#ef4444'},
  ].filter(d=>d.value>0);

  const scoreData = [
    { metric:'Technical',     score: parseFloat(stats.avg(stats.avgScores.tech))    || 0 },
    { metric:'Communication', score: parseFloat(stats.avg(stats.avgScores.comm))    || 0 },
    { metric:'Culture Fit',   score: parseFloat(stats.avg(stats.avgScores.culture)) || 0 },
  ];

  const Card = ({ children, style:s={} }) =>
    React.createElement('div', { style:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:24, ...s } }, children);

  const StatCard = ({ label, value, sub, color=C.accent, icon }) =>
    React.createElement(Card, null,
      React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' } },
        React.createElement('div', null,
          React.createElement('p', { style:{ fontSize:12, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', margin:0 } }, label),
          React.createElement('p', { style:{ fontSize:32, fontWeight:800, color, fontFamily:"'Syne',sans-serif", margin:'8px 0 4px' } }, value),
          sub && React.createElement('p', { style:{ fontSize:12, color:C.subtext, margin:0 } }, sub)
        ),
        React.createElement('div', { style:{ background:`${color}20`, borderRadius:10, padding:10, color } }, icon)
      )
    );

  // Recharts shorthand
  const { BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar,
          XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } = Recharts;

  const chartTooltipStyle = {
    contentStyle:{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, color:C.text, fontSize:13 },
    labelStyle:{ color:C.text }
  };

  return React.createElement('div', { style:{ padding:32 } },

    // Header
    React.createElement('div', { style:{ marginBottom:32 } },
      React.createElement('h2', { style:{ fontFamily:"'Syne',sans-serif", fontSize:28, color:C.text, margin:0 } }, 'Reports & Analytics'),
      React.createElement('p', { style:{ color:C.subtext, marginTop:6 } }, 'Hiring pipeline insights and performance metrics')
    ),

    // KPI Row
    React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16, marginBottom:24 } },
      React.createElement(StatCard, { label:'Total Candidates', value:stats.total, sub:'In the pipeline', color:C.accent, icon:React.createElement(Icons.Users) }),
      React.createElement(StatCard, { label:'Offer Rate',       value:`${stats.conversionRate}%`, sub:`${stats.withFeedback} interviews completed`, color:C.green, icon:React.createElement(Icons.Award) }),
      React.createElement(StatCard, { label:'Avg Technical',    value:stats.avg(stats.avgScores.tech),    sub:'Out of 10', color:C.blue,   icon:React.createElement(Icons.TrendUp) }),
      React.createElement(StatCard, { label:'Avg Culture Fit',  value:stats.avg(stats.avgScores.culture), sub:'Out of 10', color:C.purple, icon:React.createElement(Icons.TrendUp) }),
    ),

    // Row 2: Status funnel + Department breakdown
    React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 } },

      // Pipeline Funnel
      React.createElement(Card, null,
        React.createElement('h3', { style:{ fontFamily:"'Syne',sans-serif", fontSize:16, color:C.text, margin:'0 0 20px' } }, 'Pipeline Funnel'),
        React.createElement('div', null,
          statusChartData.map((d,i) =>
            React.createElement('div', { key:i, style:{ marginBottom:12 } },
              React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', marginBottom:4 } },
                React.createElement('span', { style:{ fontSize:13, color:C.subtext } }, d.name),
                React.createElement('span', { style:{ fontSize:13, fontWeight:700, color:d.fill } }, d.value)
              ),
              React.createElement('div', { style:{ height:8, background:C.border, borderRadius:4, overflow:'hidden' } },
                React.createElement('div', { style:{
                  height:'100%', borderRadius:4, background:d.fill,
                  width: `${stats.total > 0 ? (d.value/stats.total)*100 : 0}%`,
                  transition:'width 0.5s ease'
                } })
              )
            )
          )
        )
      ),

      // Dept breakdown bar chart
      React.createElement(Card, null,
        React.createElement('h3', { style:{ fontFamily:"'Syne',sans-serif", fontSize:16, color:C.text, margin:'0 0 20px' } }, 'Candidates by Department'),
        React.createElement(ResponsiveContainer, { width:'100%', height:200 },
          React.createElement(BarChart, { data:deptChartData, margin:{ left:-10 } },
            React.createElement(XAxis, { dataKey:'name', tick:{ fill:C.muted, fontSize:12 }, axisLine:false, tickLine:false }),
            React.createElement(YAxis, { tick:{ fill:C.muted, fontSize:12 }, axisLine:false, tickLine:false }),
            React.createElement(Tooltip, chartTooltipStyle),
            React.createElement(Bar, { dataKey:'value', radius:[6,6,0,0], fill:C.accent })
          )
        )
      )
    ),

    // Row 3: Ratings pie + Avg scores
    React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 } },

      // Rating distribution pie
      React.createElement(Card, null,
        React.createElement('h3', { style:{ fontFamily:"'Syne',sans-serif", fontSize:16, color:C.text, margin:'0 0 8px' } }, 'Rating Distribution'),
        ratingChartData.length > 0 ? React.createElement(ResponsiveContainer, { width:'100%', height:220 },
          React.createElement(PieChart, null,
            React.createElement(Pie, {
              data:ratingChartData, dataKey:'value', nameKey:'name',
              cx:'50%', cy:'50%', innerRadius:55, outerRadius:90,
              paddingAngle:3, label:({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`,
              labelLine:false
            },
              ratingChartData.map((d,i) => React.createElement(Cell, { key:i, fill:d.fill }))
            ),
            React.createElement(Tooltip, chartTooltipStyle)
          )
        ) : React.createElement('p', { style:{ color:C.muted, fontSize:14, textAlign:'center', paddingTop:60 } }, 'No feedback data yet')
      ),

      // Average scores bar chart
      React.createElement(Card, null,
        React.createElement('h3', { style:{ fontFamily:"'Syne',sans-serif", fontSize:16, color:C.text, margin:'0 0 20px' } }, 'Average Interview Scores'),
        React.createElement(ResponsiveContainer, { width:'100%', height:220 },
          React.createElement(BarChart, { data:scoreData, layout:'vertical', margin:{ left:20 } },
            React.createElement(XAxis, { type:'number', domain:[0,10], tick:{ fill:C.muted, fontSize:12 }, axisLine:false, tickLine:false }),
            React.createElement(YAxis, { type:'category', dataKey:'metric', tick:{ fill:C.subtext, fontSize:13 }, axisLine:false, tickLine:false, width:100 }),
            React.createElement(Tooltip, chartTooltipStyle),
            React.createElement(Bar, { dataKey:'score', radius:[0,6,6,0], fill:C.purple })
          )
        )
      )
    ),

    // Row 4: Candidate Table
    React.createElement(Card, null,
      React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 } },
        React.createElement('h3', { style:{ fontFamily:"'Syne',sans-serif", fontSize:16, color:C.text, margin:0 } }, 'All Candidates'),
        React.createElement('span', { style:{ fontSize:13, color:C.muted } }, `${candidates.length} total`)
      ),
      React.createElement('div', { style:{ overflowX:'auto' } },
        React.createElement('table', { style:{ width:'100%', borderCollapse:'collapse' } },
          React.createElement('thead', null,
            React.createElement('tr', null,
              ['Name','Position','Dept','Status','Tech','Comm','Culture','Rating'].map(h =>
                React.createElement('th', { key:h, style:{ textAlign:'left', padding:'8px 12px', fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:`1px solid ${C.border}` } }, h)
              )
            )
          ),
          React.createElement('tbody', null,
            candidates.map(c =>
              React.createElement('tr', { key:c.id, style:{ borderBottom:`1px solid ${C.border}` } },
                React.createElement('td', { style:{ padding:'12px', fontSize:14, color:C.text, fontWeight:600 } },
                  React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:10 } },
                    React.createElement(Avatar, { name:c.name, size:30 }), c.name
                  )
                ),
                React.createElement('td', { style:{ padding:'12px', fontSize:13, color:C.subtext } }, c.position),
                React.createElement('td', { style:{ padding:'12px', fontSize:13, color:C.subtext } }, c.department),
                React.createElement('td', { style:{ padding:'12px' } }, React.createElement(Badge, { ...STATUS[c.status] })),
                React.createElement('td', { style:{ padding:'12px', fontSize:14, fontWeight:700, color: c.feedback ? C.accent : C.muted } }, c.feedback ? c.feedback.technicalSkills : '—'),
                React.createElement('td', { style:{ padding:'12px', fontSize:14, fontWeight:700, color: c.feedback ? C.accent : C.muted } }, c.feedback ? c.feedback.communication : '—'),
                React.createElement('td', { style:{ padding:'12px', fontSize:14, fontWeight:700, color: c.feedback ? C.accent : C.muted } }, c.feedback ? c.feedback.cultureFit : '—'),
                React.createElement('td', { style:{ padding:'12px' } },
                  c.feedback ? React.createElement('span', {
                    style:{
                      padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:600,
                      background: { strong_hire:'rgba(34,197,94,0.15)', hire:'rgba(59,130,246,0.15)', maybe:'rgba(245,158,11,0.15)', no_hire:'rgba(239,68,68,0.15)' }[c.feedback.rating],
                      color: { strong_hire:C.green, hire:C.blue, maybe:C.amber, no_hire:'#ef4444' }[c.feedback.rating]
                    }
                  }, c.feedback.rating.replace('_',' ').toUpperCase()) : React.createElement('span', { style:{ color:C.muted, fontSize:13 } }, '—')
                )
              )
            )
          )
        )
      )
    )
  );
}

// ─── CANDIDATES MODULE ────────────────────────────────────────────────────────
function CandidatesModule({ candidates, activeRole, onAddCandidate, onScreenProfile, onScheduleInterview, onSubmitFeedback }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = candidates.filter(c => {
    const ms = c.name.toLowerCase().includes(search.toLowerCase()) || c.position.toLowerCase().includes(search.toLowerCase());
    const mf = filterStatus === 'all' || c.status === filterStatus;
    return ms && mf;
  });

  return React.createElement('div', { style:{ padding:32 } },

    // Header
    React.createElement('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:28, flexWrap:'wrap', gap:16 } },
      React.createElement('div', null,
        React.createElement('h2', { style:{ fontFamily:"'Syne',sans-serif", fontSize:28, color:C.text, margin:0 } }, 'Candidates'),
        React.createElement('p', { style:{ color:C.subtext, marginTop:6 } }, `${candidates.length} candidates in the pipeline`)
      ),
      activeRole === 'hr' && React.createElement(Btn, { onClick:()=>setShowAdd(true), variant:'primary' },
        React.createElement(Icons.Plus), 'Add Candidate'
      )
    ),

    // Search + Filter bar
    React.createElement('div', { style:{ display:'flex', gap:12, marginBottom:24, flexWrap:'wrap' } },
      React.createElement('div', { style:{ flex:1, minWidth:220, position:'relative' } },
        React.createElement('div', { style:{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:C.muted } }, React.createElement(Icons.Search)),
        React.createElement('input', {
          placeholder:'Search by name or position…', value:search, onChange:e=>setSearch(e.target.value),
          style:{
            width:'100%', padding:'10px 14px 10px 42px',
            background:C.card, border:`1.5px solid ${C.border}`, borderRadius:10,
            color:C.text, fontSize:14, fontFamily:'inherit'
          },
          onFocus:e=>e.target.style.borderColor=C.accent,
          onBlur: e=>e.target.style.borderColor=C.border
        })
      ),
      React.createElement('select', {
        value:filterStatus, onChange:e=>setFilterStatus(e.target.value),
        style:{ padding:'10px 14px', background:C.card, border:`1.5px solid ${C.border}`, borderRadius:10, color:C.text, fontSize:14, fontFamily:'inherit', minWidth:180 }
      },
        [['all','All Statuses'],['pending_screening','Pending'],['screened','Screened'],['interview_scheduled','Scheduled'],['feedback_submitted','Feedback']].map(([v,l]) =>
          React.createElement('option', { key:v, value:v }, l)
        )
      )
    ),

    // Candidate cards
    filtered.length === 0 ?
      React.createElement('div', { style:{ textAlign:'center', padding:'60px 0', color:C.muted } },
        React.createElement(Icons.Users),
        React.createElement('p', { style:{ marginTop:12, fontSize:15 } }, search||filterStatus!=='all' ? 'No matching candidates' : 'No candidates yet — add one to get started')
      )
    :
    React.createElement('div', { style:{ display:'grid', gap:12 } },
      filtered.map(c => React.createElement(CandidateRow, {
        key:c.id, candidate:c, onClick:()=>setSelected(c)
      }))
    ),

    // Modals
    showAdd && React.createElement(AddCandidateModal, { onClose:()=>setShowAdd(false), onAdd:(data)=>{ onAddCandidate(data); setShowAdd(false); } }),
    selected && React.createElement(CandidateModal, {
      candidate:selected, activeRole,
      onClose:()=>setSelected(null),
      onScreenProfile:(id,action)=>{ onScreenProfile(id,action); setSelected(null); },
      onScheduleInterview:(id,data)=>{ onScheduleInterview(id,data); setSelected(null); },
      onSubmitFeedback:(id,data)=>{ onSubmitFeedback(id,data); setSelected(null); },
    })
  );
}

function CandidateRow({ candidate:c, onClick }) {
  const [hov, setHov] = useState(false);
  return React.createElement('div', {
    onClick, onMouseEnter:()=>setHov(true), onMouseLeave:()=>setHov(false),
    style:{
      background: hov ? '#21212e' : C.card,
      border:`1.5px solid ${hov ? C.accent : C.border}`,
      borderRadius:14, padding:'16px 20px', cursor:'pointer',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      gap:16, flexWrap:'wrap',
      transition:'all 0.2s',
      boxShadow: hov ? `0 4px 20px rgba(108,99,255,0.15)` : 'none'
    }
  },
    React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:16, flex:1, minWidth:240 } },
      React.createElement(Avatar, { name:c.name }),
      React.createElement('div', null,
        React.createElement('p', { style:{ margin:0, fontSize:15, fontWeight:700, color:C.text } }, c.name),
        React.createElement('p', { style:{ margin:'2px 0 0', fontSize:13, color:C.subtext } }, `${c.position} · ${c.experience}`)
      )
    ),
    React.createElement('div', { style:{ display:'flex', gap:8, flexWrap:'wrap' } },
      c.skills.slice(0,3).map((s,i) => React.createElement('span', {
        key:i, style:{ padding:'3px 10px', background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, fontSize:12, color:C.subtext }
      }, s))
    ),
    React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:12 } },
      React.createElement(Badge, { ...STATUS[c.status] }),
      React.createElement('div', { style:{ color:C.muted } }, React.createElement(Icons.ChevronR))
    )
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function App() {
  const [page, setPage]           = useState('candidates'); // 'candidates' | 'reports'
  const [activeRole, setActiveRole] = useState('hr');
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);

  const handleAdd = useCallback((data) => {
    setCandidates(cs => [...cs, {
      ...data,
      id: Math.max(0, ...cs.map(c=>c.id)) + 1,
      status:'pending_screening',
      submittedDate: new Date().toISOString().split('T')[0],
      screening:null, interview:null, feedback:null
    }]);
  }, []);

  const handleScreen = useCallback((id, action) => {
    setCandidates(cs => cs.map(c => c.id!==id ? c : {
      ...c,
      status: action==='approve' ? 'screened' : c.status,
      screening: action==='approve' ? { selectedBy:'Panel Member', selectedDate:new Date().toISOString().split('T')[0], notes:'Selected for interview' } : c.screening
    }));
  }, []);

  const handleSchedule = useCallback((id, data) => {
    setCandidates(cs => cs.map(c => c.id!==id ? c : { ...c, status:'interview_scheduled', interview:{ ...data, scheduledBy:'HR Team' } }));
  }, []);

  const handleFeedback = useCallback((id, data) => {
    setCandidates(cs => cs.map(c => c.id!==id ? c : {
      ...c, status:'feedback_submitted',
      feedback:{ ...data, submittedBy:'Panel Member', submittedDate:new Date().toISOString().split('T')[0] }
    }));
  }, []);

  const navItems = [
    { id:'candidates', label:'Candidates', icon:React.createElement(Icons.Users) },
    { id:'reports',    label:'Reports',    icon:React.createElement(Icons.BarChart) },
  ];

  return React.createElement('div', { style:{ display:'flex', minHeight:'100vh', background:C.bg } },

    // ── Sidebar ──
    React.createElement('nav', {
      style:{
        width:220, background:C.surface, borderRight:`1px solid ${C.border}`,
        display:'flex', flexDirection:'column', padding:'28px 16px', flexShrink:0, position:'sticky', top:0, height:'100vh', overflowY:'auto'
      }
    },
      // Logo
      React.createElement('div', { style:{ marginBottom:36, paddingLeft:8 } },
        React.createElement('h1', { style:{ fontFamily:"'Syne',sans-serif", fontSize:20, color:C.text, margin:0, lineHeight:'1.2' } }, 'Interview'),
        React.createElement('h1', { style:{ fontFamily:"'Syne',sans-serif", fontSize:20, color:C.accent, margin:0, lineHeight:'1.2' } }, 'Hub')
      ),

      // Role toggle
      React.createElement('div', { style:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:4, marginBottom:28, display:'flex', flexDirection:'column', gap:4 } },
        ['hr','panel'].map(r => React.createElement('button', {
          key:r, onClick:()=>setActiveRole(r),
          style:{
            padding:'7px 12px', borderRadius:7, border:'none', cursor:'pointer', fontFamily:'inherit', fontWeight:600, fontSize:13,
            background: activeRole===r ? C.accent : 'transparent',
            color: activeRole===r ? '#fff' : C.subtext,
            transition:'all 0.2s', textAlign:'left'
          }
        }, r==='hr' ? '👤 HR View' : '🧑‍💼 Panel View'))
      ),

      // Nav items
      React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:4 } },
        navItems.map(({ id, label, icon }) => React.createElement('button', {
          key:id, onClick:()=>setPage(id),
          style:{
            display:'flex', alignItems:'center', gap:10, padding:'10px 14px', borderRadius:10,
            border:'none', cursor:'pointer', fontFamily:'inherit', fontWeight:600, fontSize:14,
            background: page===id ? 'rgba(108,99,255,0.15)' : 'transparent',
            color: page===id ? C.accent : C.subtext,
            transition:'all 0.2s', textAlign:'left',
            borderLeft: page===id ? `3px solid ${C.accent}` : '3px solid transparent'
          }
        }, icon, label))
      ),

      // Spacer + Bottom stats
      React.createElement('div', { style:{ marginTop:'auto', paddingTop:24 } },
        React.createElement('div', { style:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:'12px 14px' } },
          React.createElement('p', { style:{ fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', margin:'0 0 8px' } }, 'Pipeline'),
          [['Pending', candidates.filter(c=>c.status==='pending_screening').length, C.amber],
           ['Active',  candidates.filter(c=>c.status!=='feedback_submitted').length, C.blue],
           ['Done',    candidates.filter(c=>c.status==='feedback_submitted').length, C.green]
          ].map(([l,v,col]) =>
            React.createElement('div', { key:l, style:{ display:'flex', justifyContent:'space-between', marginBottom:4 } },
              React.createElement('span', { style:{ fontSize:12, color:C.subtext } }, l),
              React.createElement('span', { style:{ fontSize:12, fontWeight:700, color:col } }, v)
            )
          )
        )
      )
    ),

    // ── Main Content ──
    React.createElement('main', { style:{ flex:1, overflowY:'auto', background:C.bg } },
      page === 'candidates' && React.createElement(CandidatesModule, {
        candidates, activeRole,
        onAddCandidate:handleAdd, onScreenProfile:handleScreen,
        onScheduleInterview:handleSchedule, onSubmitFeedback:handleFeedback
      }),
      page === 'reports' && React.createElement(ReportsModule, { candidates })
    )
  );
}

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
