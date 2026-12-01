const $ = (id) => document.getElementById(id);
const state = {
  tasks: [],
  approved: [],
  completed: [],
  latency: null,
  noticesAnalyzed: 0,
  offline: location.protocol === 'file:',
  activeFilter: 'all'
};

const sampleNotices = {
  homingo: {
    label: 'Hackathon Opportunity',
    profile: 'BS Data Science, Year 2, India, interested in hackathons and internships.',
    notice: `Homingo Hack Days — online AI engineering hackathon. Open to students in India. Build innovative AI agents, automations or LLM-powered applications. Build phase: 21 Nov–6 Dec 2026. Submissions close 6 Dec 2026 at 11:59 PM IST. Submit a public GitHub repository and a short demo video via the dashboard. Grand prize ₹5,000. Top 3 teams receive recommendation certificates.`
  },
  internship: {
    label: 'Remote Internship',
    profile: 'BS Data Science, Year 2, looking for paid remote internships.',
    notice: `Winter Product Operations Internship at LearnLoop. Eligibility: undergraduate students graduating in 2027 or later. Remote. Stipend ₹12,000 per month. Apply by 10 Dec 2026. Required: resume, short cover note and availability for 3 months starting January.`
  },
  scholarship: {
    label: 'Scholarship Notice',
    profile: 'BS Data Science, Year 2, India, needs financial aid.',
    notice: `STEM Excellence Scholarship applications are now open. Eligible students must have at least 8.0 CGPA and annual family income below ₹8 lakh. Last date: 14 December 2026, 5 PM IST. Documents required: mark sheets, income certificate, ID proof, personal essay.`
  }
};

const fixture = [
  {
    title: 'Submit Homingo Hackathon project',
    category: 'Hackathon',
    deadline: '2026-12-06T23:59:00+05:30',
    eligibility: 'You appear eligible as a student in India; verify registration status on the dashboard.',
    priority: 'High',
    evidence: 'Submissions close 6 Dec 2026 at 11:59 PM IST.',
    steps: [
      'Finalize the project UI and deployment.',
      'Push the public GitHub repository with README and code.',
      'Record a short demo video showing the real workflow.',
      'Submit the repository and demo video through the Homingo dashboard.'
    ],
    draft: 'Hello Homingo team, could you confirm whether my repository and demo video match the submission requirements for the hackathon?'
  },
  {
    title: 'Prepare project assets for judging',
    category: 'Submission Quality',
    deadline: null,
    eligibility: 'Recommended for all teams because the judging criteria ask for live functionality, evidence and company potential.',
    priority: 'Medium',
    evidence: 'Submit a public GitHub repository and a short demo video via the dashboard.',
    steps: [
      'Write a polished README with problem, solution, stack and impact.',
      'Capture 3–4 screenshots for the GitHub repo and final submission.',
      'Prepare a measurable evaluation section with sample notices and outcomes.'
    ],
    draft: ''
  }
];

function setModeBadge() {
  $('modeBadge').textContent = state.offline ? 'Offline preview mode' : 'Live AI mode available';
  $('topMode').textContent = state.offline ? 'Sample preview only' : 'Server-side Gemini ready';
}

function animateValue(el, start, end, duration = 600) {
  const startTime = performance.now();
  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.round(start + (end - start) * progress);
    el.textContent = value;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function getFilteredTasks() {
  if (state.activeFilter === 'all') return state.tasks;
  if (state.activeFilter === 'approved') return state.tasks.filter((_, i) => state.approved.includes(i));
  return state.tasks.filter((t) => (t.priority || '').toLowerCase() === state.activeFilter);
}

function priorityClass(priority = '') {
  const p = priority.toLowerCase();
  if (p === 'high') return 'high';
  if (p === 'low') return 'low';
  return 'medium';
}

function urgencyLabel(deadline) {
  if (!deadline || !Number.isFinite(Date.parse(deadline))) return 'No exact date';
  const diff = new Date(deadline).getTime() - Date.now();
  const days = Math.ceil(diff / 86400000);
  if (diff < 0) return 'Overdue';
  if (diff < 86400000) return 'Due within 24 hours';
  if (days === 1) return '1 day left';
  if (days <= 7) return `${days} days left`;
  return `${days} days left`;
}

function formatDeadline(deadline) {
  if (!deadline || !Number.isFinite(Date.parse(deadline))) return 'Not clearly specified';
  return new Date(deadline).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

function downloadCalendar(task) {
  const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const stamp = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const start = new Date(task.deadline || Date.now());
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CampusPilot//EN',
    'BEGIN:VEVENT',
    `UID:${crypto.randomUUID()}@campuspilot`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(task.title)}`,
    `DESCRIPTION:${esc((task.steps || []).join('\n'))}`,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Upcoming CampusPilot task', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `${task.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'campuspilot-task'}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, ok = 'Copied to clipboard.') {
  try {
    await navigator.clipboard.writeText(text);
    $('status').textContent = ok;
  } catch {
    $('status').textContent = 'Copy failed. You can manually select the text.';
  }
}

function approveTask(index) {
  if (!state.approved.includes(index)) state.approved.push(index);
  render();
}

function renderMetrics() {
  const approvals = state.approved.length;
  const deadlines = state.tasks.filter(t => t.deadline).length;
  const opportunities = state.tasks.filter(t => ['Hackathon', 'Internship', 'Scholarship', 'Opportunity'].includes(t.category)).length;
  animateValue($('metricNotices'), Number($('metricNotices').textContent || 0), state.noticesAnalyzed);
  animateValue($('metricActions'), Number($('metricActions').textContent || 0), state.tasks.length);
  animateValue($('metricApproved'), Number($('metricApproved').textContent || 0), approvals);
  animateValue($('metricDeadlines'), Number($('metricDeadlines').textContent || 0), deadlines);
  $('metricSub1').textContent = state.noticesAnalyzed ? 'Updated now' : 'Ready to begin';
  $('metricSub2').textContent = state.tasks.length ? 'Actionable items identified' : 'No analysis yet';
  $('metricSub3').textContent = approvals ? 'Ready for execution' : 'Waiting for approval';
  $('metricSub4').textContent = deadlines ? 'Exact dates captured' : 'Need source details';
}

function renderActionCenter() {
  const target = $('results');
  target.innerHTML = '';
  const filtered = getFilteredTasks();
  if (!filtered.length) {
    target.innerHTML = `<div class="empty"><h4 style="margin:0 0 10px;font-size:22px;color:white">No actions yet</h4><p style="margin:0">Paste a notice, load a sample, and run CampusPilot. The AI will extract deadlines, eligibility notes, evidence and next steps.</p></div>`;
    return;
  }
  filtered.forEach(task => {
    const actualIndex = state.tasks.indexOf(task);
    const card = document.createElement('article');
    card.className = 'result-card';
    const evidenceLabel = task.evidence ? 'Exact source quote' : 'Evidence unavailable';
    const approved = state.approved.includes(actualIndex);
    card.innerHTML = `
      <div class="result-top">
        <div class="result-title">
          <h4>${escapeHtml(task.title)}</h4>
          <div class="meta">
            <span class="pill">${escapeHtml(task.category || 'Notice')}</span>
            <span class="pill ${priorityClass(task.priority)}">${escapeHtml(task.priority || 'Medium')} priority</span>
            <span class="pill">${escapeHtml(urgencyLabel(task.deadline))}</span>
          </div>
        </div>
        <div class="badge">${approved ? 'Approved for action' : 'Awaiting review'}</div>
      </div>
      <div class="result-grid">
        <div class="proof-card">
          <b>Deadline</b>
          <div>${escapeHtml(formatDeadline(task.deadline))}</div>
        </div>
        <div class="proof-card">
          <b>Eligibility notes</b>
          <div>${escapeHtml(task.eligibility || 'Unknown')}</div>
        </div>
      </div>
      <div class="proof-card">
        <b>${evidenceLabel}</b>
        <blockquote>${escapeHtml(task.evidence || 'No exact source quote returned. Verify from the original notice.')}</blockquote>
      </div>
      <div class="proof-card">
        <b>Recommended next steps</b>
        <ol>${(task.steps || []).map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
      </div>
      ${task.draft ? `<div class="proof-card"><b>Draft communication</b><blockquote>${escapeHtml(task.draft)}</blockquote></div>` : ''}
      <div class="result-actions">
        <button class="primary" ${approved ? 'disabled' : ''} data-action="approve" data-index="${actualIndex}">${approved ? 'Approved' : 'Approve action'}</button>
        ${approved && task.deadline ? `<button data-action="calendar" data-index="${actualIndex}">Download reminder</button>` : ''}
        ${approved && task.draft ? `<button data-action="copy-draft" data-index="${actualIndex}">Copy draft</button>` : ''}
      </div>`;
    target.appendChild(card);
  });
  target.querySelectorAll('button[data-action]').forEach(btn => {
    const index = Number(btn.dataset.index);
    const task = state.tasks[index];
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'approve') approveTask(index);
      if (action === 'calendar') downloadCalendar(task);
      if (action === 'copy-draft') copyText(task.draft, 'Draft copied to clipboard.');
    });
  });
}

function renderQueue() {
  const q = $('queue');
  q.innerHTML = '';
  if (!state.approved.length) {
    q.innerHTML = `<div class="empty"><strong style="display:block;color:white;font-size:18px;margin-bottom:8px">Nothing approved yet</strong><span>Approve high-value actions to create a clean execution queue for the student.</span></div>`;
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'queue-grid';
  state.approved.forEach(i => {
    const task = state.tasks[i];
    const div = document.createElement('div');
    div.className = 'queue-card';
    div.innerHTML = `
      <b>${escapeHtml(task.title)}</b><label><input style="width:auto" type="checkbox" data-complete="${i}" ${state.completed.includes(i)?"checked":""}> Completed</label>
      <div style="color:var(--soft);margin-bottom:10px">${escapeHtml(formatDeadline(task.deadline))}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        ${task.deadline ? `<button data-q="calendar" data-index="${i}">Calendar</button>` : ''}
        ${task.draft ? `<button data-q="copy" data-index="${i}">Copy draft</button>` : ''}
      </div>`;
    wrap.appendChild(div);
  });
  q.appendChild(wrap);
  q.querySelectorAll('[data-complete]').forEach(c=>c.onchange=()=>{const i=Number(c.dataset.complete);state.completed=c.checked?[...new Set([...state.completed,i])]:state.completed.filter(x=>x!==i);render()});
  q.querySelectorAll('button[data-q]').forEach(btn => {
    const i = Number(btn.dataset.index);
    btn.onclick = () => btn.dataset.q === 'calendar' ? downloadCalendar(state.tasks[i]) : copyText(state.tasks[i].draft, 'Draft copied from approved queue.');
  });
}

function renderTimeline() {
  const deadlines = [...state.tasks]
    .filter(t => t.deadline && Number.isFinite(Date.parse(t.deadline)))
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5);
  const el = $('timeline');
  el.innerHTML = '';
  if (!deadlines.length) {
    el.innerHTML = `<div class="timeline-item"><div class="bubble">•</div><div><b>No dated events yet</b><p>Deadlines extracted by the AI will appear here in chronological order.</p></div></div>`;
    return;
  }
  deadlines.forEach((task, idx) => {
    const row = document.createElement('div');
    row.className = 'timeline-item';
    row.innerHTML = `<div class="bubble">${idx + 1}</div><div><b>${escapeHtml(task.title)}</b><p>${escapeHtml(formatDeadline(task.deadline))} · ${escapeHtml(task.priority || 'Medium')} priority</p></div>`;
    el.appendChild(row);
  });
}

function renderInsights() {
  $('sourceCount').textContent = `${state.noticesAnalyzed}`;
  $('taskCount').textContent = `${state.tasks.length}`;
  $('approvedCount').textContent = `${state.approved.length}`;
  $('evidenceCount').textContent = `${state.tasks.filter(t => t.evidence).length}`;
}

function render() {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.filter === state.activeFilter));
  renderMetrics();
  renderActionCenter();
  renderQueue();
  renderTimeline();
  renderInsights();
  renderPlanner();
  persist();
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fillSample(key) {
  const sample = sampleNotices[key];
  if (!sample) return;
  $('profile').value = sample.profile;
  $('notice').value = sample.notice;
  $('status').textContent = `${sample.label} sample loaded.`;
}

async function analyseNotice() {
  const notice = $('notice').value.trim();
  const profile = $('profile').value.trim();
  if (!notice) {
    $('status').textContent = 'Paste a notice first.';
    return;
  }
  const runBtn = $('runBtn');
  runBtn.disabled = true;
  $('status').textContent = state.offline ? 'Running offline sample preview…' : 'CampusPilot is analysing the notice…';
  const start = performance.now();
  try {
    let data;
    if (state.offline) {
      const matches = Object.values(sampleNotices).some(s => s.notice === notice);
      if (!matches) {
        throw new Error('Offline preview supports the built-in samples only. Deploy the app to analyse custom notices with live AI.');
      }
      const k=Object.keys(sampleNotices).find(k=>sampleNotices[k].notice===notice);
      data={tasks:k==='homingo'?fixture:k==='internship'?[{title:'Apply for sample internship',category:'Internship',priority:'Medium',deadline:null,eligibility:'Check graduation year and availability',evidence:'Apply by 10 Dec 2026.',steps:['Prepare resume and cover note','Confirm application time and timezone'],draft:'Hello, I am interested in the internship. Could you confirm the application deadline time?'}]:[{title:'Prepare scholarship application',category:'Scholarship',priority:'Medium',deadline:'2026-12-14T17:00:00+05:30',eligibility:'CGPA and income need verification',evidence:'Last date: 14 December 2026, 5 PM IST.',steps:['Verify eligibility','Gather documents and write essay'],draft:''}]};
    } else {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notice, profile })
      });
      data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
    }
    if (!Array.isArray(data.tasks)) throw new Error('Invalid AI response.');
    state.tasks.push(...data.tasks.map(t=>({...t,evidence:typeof t.evidence==='string'&&notice.includes(t.evidence)?t.evidence:''})));
    state.latency=((performance.now()-start)/1000).toFixed(2);
    state.noticesAnalyzed += 1;
    state.activeFilter = 'all';
    render();
    const seconds = ((performance.now() - start) / 1000).toFixed(2);
    $('status').textContent = `${state.offline ? 'Sample result ready' : 'Live AI analysis complete'} · ${seconds}s`;
  } catch (error) {
    $('status').textContent = error.message || 'Something went wrong.';
  } finally {
    runBtn.disabled = false;
  }
}

function attachEvents() {
  $('runBtn').addEventListener('click', analyseNotice);
  $('sampleBtn').addEventListener('click', () => fillSample('homingo'));
  $('copyPromptBtn').addEventListener('click', () => copyText($('notice').value || sampleNotices.homingo.notice, 'Notice text copied.'));
  document.querySelectorAll('[data-sample]').forEach(el => el.addEventListener('click', () => fillSample(el.dataset.sample)));
  document.querySelectorAll('.chip').forEach(el => el.addEventListener('click', () => fillSample(el.dataset.sample)));
  document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    state.activeFilter = tab.dataset.filter;
    render();
  }));
}

function persist(){try{if($('saveLocal').checked)localStorage.setItem('campuspilot-v2',JSON.stringify({tasks:state.tasks,approved:state.approved,completed:state.completed,noticesAnalyzed:state.noticesAnalyzed,latency:state.latency}));else localStorage.removeItem('campuspilot-v2')}catch{}}
function renderPlanner(){const n=state.tasks.length;const values=[state.approved.length,state.tasks.filter(t=>t.evidence).length,state.completed.length];document.querySelectorAll('.progress-row').forEach((r,i)=>{r.querySelector('em').textContent=values[i]+'/'+n;r.querySelector('i').style.width=(n?100*values[i]/n:0)+'%'});$('latency').textContent=state.latency||'—';const pending=state.approved.filter(i=>!state.completed.includes(i)).map(i=>state.tasks[i]).sort((a,b)=>(Date.parse(a.deadline)||Infinity)-(Date.parse(b.deadline)||Infinity));const conflicts=pending.filter((t,i)=>t.deadline&&pending.some((u,j)=>j!==i&&u.deadline&&Math.abs(Date.parse(t.deadline)-Date.parse(u.deadline))<3600000));$('planner').innerHTML=(conflicts.length?'<p class="pill high">Some approved deadlines are within one hour. Review your schedule.</p>':'')+(pending.length?pending.map(t=>`<div class="queue-card"><b>${escapeHtml(t.title)}</b>${escapeHtml(formatDeadline(t.deadline))}<p>${escapeHtml((t.steps||[])[0]||'Review original notice')}</p></div>`).join(''):'<p class="helper">Approve an action to add it to your planner.</p>')}
try{const saved=JSON.parse(localStorage.getItem('campuspilot-v2')||'null');if(saved&&Array.isArray(saved.tasks)){Object.assign(state,saved);$('saveLocal').checked=true}}catch{}
$('saveLocal').onchange=persist;
$('clearSaved').onclick=()=>{if(confirm('Clear all tasks and saved workspace data?')){state.tasks=[];state.approved=[];state.completed=[];state.noticesAnalyzed=0;state.latency=null;render()}};
setModeBadge();attachEvents();render();
