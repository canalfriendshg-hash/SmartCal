// ===================== STATE =====================
let meetings = JSON.parse(localStorage.getItem('smartcal_meetings') || '[]');
let currentInvitees = [];
let selectedColor = '#6366f1';
let currentEditId = null;
let currentDetailId = null;
let calendarDate = new Date();

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  updateCurrentDate();
  updateStats();
  renderUpcoming();
  renderCalendar();
  renderMeetings();
  updateBadge();

  // Enter to add invitee
  document.getElementById('inviteInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addInvitee(); }
  });
});

function updateCurrentDate() {
  const now = new Date();
  document.getElementById('currentDate').textContent = now.toLocaleDateString('pt-BR', {
    weekday: 'short', month: 'long', day: 'numeric', year: 'numeric'
  });
}

// ===================== NAVIGATION =====================
function switchView(view, btn) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  if (btn) btn.classList.add('active');

  const titles = { dashboard: 'Painel', calendar: 'Calendário', meetings: 'Minhas Reuniões' };
  const subs = { dashboard: 'Bem-vindo de volta, Diego 👋', calendar: 'Veja e gerencie sua agenda', meetings: 'Todas as suas reuniões agendadas' };
  document.getElementById('pageTitle').textContent = titles[view];
  document.getElementById('pageSubtitle').textContent = subs[view];

  if (view === 'calendar') renderCalendar();
  if (view === 'meetings') renderMeetings();
}

// ===================== GOOGLE MEET LINK GENERATOR =====================
function generateMeetLink() {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  const seg = () => Array.from({ length: 3 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `https://meet.google.com/${seg()}-${seg()}-${seg()}`;
}

function copyRandomMeet() {
  const link = generateMeetLink();
  navigator.clipboard.writeText(link).then(() => showToast('✅ Link do Meet copiado!'));
}

// ===================== MODAL =====================
function openModal(editId = null) {
  currentEditId = editId;
  currentInvitees = [];
  selectedColor = '#6366f1';

  const form = document.getElementById('meetingForm');
  form.reset();
  document.getElementById('inviteesList').innerHTML = '';
  document.getElementById('editId').value = '';
  document.querySelectorAll('.color-opt').forEach(o => o.classList.remove('active'));
  document.querySelector('.color-opt[data-color="#6366f1"]').classList.add('active');
  document.getElementById('meetToggle').checked = true;

  // Default date to today
  const today = new Date();
  document.getElementById('meetDate').value = today.toISOString().split('T')[0];
  document.getElementById('meetTime').value = '10:00';

  document.getElementById('modalTitle').textContent = editId ? 'Editar Reunião' : 'Agendar Reunião';

  if (editId) {
    const m = meetings.find(m => m.id === editId);
    if (m) {
      document.getElementById('editId').value = m.id;
      document.getElementById('meetTitle').value = m.title;
      document.getElementById('meetDesc').value = m.description || '';
      document.getElementById('meetDate').value = m.date;
      document.getElementById('meetTime').value = m.time;
      document.getElementById('meetDuration').value = m.duration;
      document.getElementById('meetAgenda').value = m.agenda || '';
      document.getElementById('meetToggle').checked = m.hasMeet;
      selectedColor = m.color || '#6366f1';
      currentInvitees = [...(m.invitees || [])];
      renderInvitees();
      document.querySelectorAll('.color-opt').forEach(o => o.classList.remove('active'));
      const colorOpt = document.querySelector(`.color-opt[data-color="${m.color}"]`);
      if (colorOpt) colorOpt.classList.add('active');
    }
  }

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('meetTitle').focus();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeModalOnBg(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// ===================== INVITEES =====================
function addInvitee() {
  const input = document.getElementById('inviteInput');
  const email = input.value.trim();
  if (!email) return;
  if (!email.includes('@')) { showToast('⚠️ Insira um email válido'); return; }
  if (currentInvitees.includes(email)) { showToast('⚠️ Este email já foi adicionado'); input.value = ''; return; }
  currentInvitees.push(email);
  renderInvitees();
  input.value = '';
}

function removeInvitee(email) {
  currentInvitees = currentInvitees.filter(e => e !== email);
  renderInvitees();
}

function renderInvitees() {
  const list = document.getElementById('inviteesList');
  list.innerHTML = currentInvitees.map(email => `
    <div class="invitee-chip">
      <span>📧 ${email}</span>
      <button type="button" onclick="removeInvitee('${email}')" title="Remove">✕</button>
    </div>
  `).join('');
}

function selectColor(btn) {
  document.querySelectorAll('.color-opt').forEach(o => o.classList.remove('active'));
  btn.classList.add('active');
  selectedColor = btn.dataset.color;
}

// ===================== SAVE MEETING =====================
function saveMeeting(e) {
  e.preventDefault();
  const id = document.getElementById('editId').value || Date.now().toString();
  const hasMeet = document.getElementById('meetToggle').checked;

  const existing = currentEditId ? meetings.find(m => m.id === id) : null;
  const meetLink = hasMeet ? (existing?.meetLink || generateMeetLink()) : null;

  const meeting = {
    id,
    title: document.getElementById('meetTitle').value.trim(),
    description: document.getElementById('meetDesc').value.trim(),
    date: document.getElementById('meetDate').value,
    time: document.getElementById('meetTime').value,
    duration: parseInt(document.getElementById('meetDuration').value),
    invitees: [...currentInvitees],
    agenda: document.getElementById('meetAgenda').value.trim(),
    hasMeet,
    meetLink,
    color: selectedColor,
    createdAt: existing?.createdAt || Date.now()
  };

  if (currentEditId) {
    meetings = meetings.map(m => m.id === currentEditId ? meeting : m);
      showToast('✅ Reunião atualizada com sucesso!');
  } else {
    meetings.push(meeting);
    showToast('🎉 Reunião agendada com sucesso!');
  }

  saveMeetings();
  closeModal();
  updateStats();
  renderUpcoming();
  renderMeetings();
  renderCalendar();
  updateBadge();
}

// ===================== PERSISTENCE =====================
function saveMeetings() {
  localStorage.setItem('smartcal_meetings', JSON.stringify(meetings));
}

// ===================== STATS =====================
function updateStats() {
  const now = new Date();
  const upcoming = meetings.filter(m => new Date(m.date + 'T' + m.time) >= now);
  const totalInvited = meetings.reduce((acc, m) => acc + (m.invitees?.length || 0), 0);
  const withMeet = meetings.filter(m => m.hasMeet).length;

  animateNum('statTotal', meetings.length);
  animateNum('statUpcoming', upcoming.length);
  animateNum('statInvited', totalInvited);
  animateNum('statMeet', withMeet);
}

function animateNum(id, target) {
  const el = document.getElementById(id);
  const start = parseInt(el.textContent) || 0;
  const duration = 500;
  const startTime = performance.now();
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.round(start + (target - start) * progress);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function updateBadge() {
  const now = new Date();
  const count = meetings.filter(m => new Date(m.date + 'T' + m.time) >= now).length;
  document.getElementById('meetingBadge').textContent = count;
}

// ===================== UPCOMING LIST =====================
function renderUpcoming() {
  const now = new Date();
  const sorted = meetings
    .filter(m => new Date(m.date + 'T' + m.time) >= now)
    .sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time))
    .slice(0, 5);

  const container = document.getElementById('upcomingList');
  if (!sorted.length) {
    container.innerHTML = `<div class="empty-state">
      <div class="empty-icon">📅</div>
      <p>Nenhuma reunião próxima</p>
      <button class="btn-ghost" onclick="openModal()">Agende uma agora</button>
    </div>`;
    return;
  }

  container.innerHTML = sorted.map(m => `
    <div class="upcoming-item" onclick="openDetail('${m.id}')" style="border-left: 3px solid ${m.color}">
      <div class="upcoming-color" style="background:${m.color}"></div>
      <div>
        <div class="upcoming-name">${escHtml(m.title)}</div>
        <div class="upcoming-time">${formatDate(m.date)} · ${formatTime(m.time)} · ${m.duration} min</div>
      </div>
      ${m.hasMeet ? `<div class="upcoming-badge"><span class="upcoming-meet-badge">📹 Meet</span></div>` : ''}
    </div>
  `).join('');
}

// ===================== MEETINGS GRID =====================
function renderMeetings() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const filter = document.getElementById('filterStatus')?.value || 'all';
  const dateFrom = document.getElementById('filterDateFrom')?.value || '';
  const dateTo = document.getElementById('filterDateTo')?.value || '';
  const now = new Date();

  let filtered = meetings.filter(m => {
    const meetingDate = m.date;
    const isUpcoming = new Date(meetingDate + 'T' + m.time) >= now;

    // Status filter
    if (filter === 'upcoming' && !isUpcoming) return false;
    if (filter === 'past' && isUpcoming) return false;

    // Date range filter
    if (dateFrom && meetingDate < dateFrom) return false;
    if (dateTo && meetingDate > dateTo) return false;

    // Text search (title, description, agenda)
    if (search) {
      const inTitle = m.title.toLowerCase().includes(search);
      const inDesc = (m.description || '').toLowerCase().includes(search);
      const inAgenda = (m.agenda || '').toLowerCase().includes(search);
      if (!inTitle && !inDesc && !inAgenda) return false;
    }

    return true;
  }).sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));

  const grid = document.getElementById('meetingsGrid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state large" style="grid-column:1/-1">
      <div class="empty-icon">🔍</div>
      <p>${meetings.length ? 'Nenhuma reunião corresponde à sua pesquisa' : 'Nenhuma reunião ainda'}</p>
      <button class="btn-primary" onclick="openModal()">Agendar reunião</button>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(m => {
    const isUpcoming = new Date(m.date + 'T' + m.time) >= now;
    const initials = m.invitees?.slice(0, 3).map(e => e[0].toUpperCase()) || [];
    const extra = (m.invitees?.length || 0) - 3;
    return `
      <div class="meeting-card ${isUpcoming ? '' : 'past'}" onclick="openDetail('${m.id}')"
           style="--card-color:${m.color}">
        <div class="meeting-card-accent" style="position:absolute;top:0;left:0;right:0;height:3px;background:${m.color};border-radius:var(--radius) var(--radius) 0 0"></div>
        <div class="card-top">
          <div class="card-title">${escHtml(m.title)}</div>
          <span class="card-status ${isUpcoming ? 'status-upcoming' : 'status-past'}">${isUpcoming ? 'Próxima' : 'Passada'}</span>
        </div>
        <div class="card-meta">
          <div class="card-meta-row">📅 ${formatDate(m.date)}</div>
          <div class="card-meta-row">⏰ ${formatTime(m.time)} · ${m.duration} min</div>
          ${m.description ? `<div class="card-meta-row" style="color:var(--text-muted);font-size:0.78rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escHtml(m.description)}</div>` : ''}
        </div>
        ${initials.length ? `
        <div class="card-invitees">
          ${initials.map(i => `<div class="avatar-chip" title="${m.invitees[initials.indexOf(i)]}">${i}</div>`).join('')}
          ${extra > 0 ? `<div class="avatar-chip avatar-more">+${extra}</div>` : ''}
          <span style="font-size:0.78rem;color:var(--text-muted);margin-left:6px">${m.invitees.length} convidados</span>
        </div>` : ''}
        <div class="card-footer">
          ${m.hasMeet ? `<span class="meet-badge">📹 Google Meet</span>` : '<span></span>'}
          ${m.hasMeet && isUpcoming ? `
            <a class="join-btn" href="${m.meetLink}" target="_blank" onclick="event.stopPropagation()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M15 10l4.553-2.868A1 1 0 0121 8v8a1 1 0 01-1.447.868L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
              Entrar
            </a>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function buildGoogleCalendarUrl(m) {
  const [year, month, day] = m.date.split('-');
  const [hour, min] = m.time.split(':');
  const start = new Date(+year, +month - 1, +day, +hour, +min);
  const end   = new Date(start.getTime() + m.duration * 60000);

  const fmt = d =>
    `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}` +
    `T${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}00`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: m.title,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: [
      m.description || '',
      m.hasMeet && m.meetLink ? `\nGoogle Meet: ${m.meetLink}` : '',
      m.agenda ? `\nPauta:\n${m.agenda}` : ''
    ].join(''),
    location: m.hasMeet && m.meetLink ? m.meetLink : ''
  });

  (m.invitees || []).forEach(email => params.append('add', email));

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}


function openDetail(id) {
  const m = meetings.find(x => x.id === id);
  if (!m) return;
  currentDetailId = id;

  const gcalUrl = buildGoogleCalendarUrl(m);

  document.getElementById('detailHeader').style.borderBottom = `3px solid ${m.color}`;
  document.getElementById('detailIcon').style.background = `linear-gradient(135deg, ${m.color}, ${m.color}aa)`;
  document.getElementById('detailIcon').innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" stroke="#fff" stroke-width="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;
  document.getElementById('detailTitle').textContent = m.title;
  document.getElementById('detailTime').textContent = `${formatDate(m.date)} · ${formatTime(m.time)} · ${m.duration} min`;
  document.getElementById('detailDate').textContent = formatDate(m.date);
  document.getElementById('detailDuration').textContent = `${m.duration} minutes`;

  const descSection = document.getElementById('detailDesc');
  if (m.description) {
    descSection.style.display = 'block';
    descSection.innerHTML = `<p style="font-size:0.875rem;color:var(--text-muted);line-height:1.6">${escHtml(m.description)}</p>`;
  } else { descSection.style.display = 'none'; }

  const meetSection = document.getElementById('detailMeetSection');
  const gcalOnly   = document.getElementById('detailGcalOnly');
  if (m.hasMeet && m.meetLink) {
    meetSection.style.display = 'block';
    gcalOnly.style.display = 'none';
    document.getElementById('detailMeetLink').textContent = m.meetLink;
    document.getElementById('joinMeetBtn').href = m.meetLink;
    document.getElementById('addToGcalMeet').href = gcalUrl;
  } else {
    meetSection.style.display = 'none';
    gcalOnly.style.display = 'block';
    document.getElementById('addToGcalBtn').href = gcalUrl;
  }

  const invSection = document.getElementById('detailInviteesSection');
  if (m.invitees?.length) {
    invSection.style.display = 'block';
    document.getElementById('detailInvitees').innerHTML = m.invitees.map(e =>
      `<div class="invitee-chip">📧 ${escHtml(e)}</div>`
    ).join('');
  } else { invSection.style.display = 'none'; }

  const agendaSection = document.getElementById('detailAgendaSection');
  if (m.agenda) {
    agendaSection.style.display = 'block';
    document.getElementById('detailAgenda').textContent = m.agenda;
  } else { agendaSection.style.display = 'none'; }

  document.getElementById('detailOverlay').classList.add('open');
}


function closeDetail() {
  document.getElementById('detailOverlay').classList.remove('open');
  currentDetailId = null;
}

function closeDetailOnBg(e) {
  if (e.target === document.getElementById('detailOverlay')) closeDetail();
}

function copyMeetLink() {
  const m = meetings.find(x => x.id === currentDetailId);
  if (m?.meetLink) {
    navigator.clipboard.writeText(m.meetLink).then(() => {
      const btn = document.getElementById('copyMeetBtn');
        btn.textContent = 'Copiado!';
      setTimeout(() => btn.textContent = 'Copiar', 2000);
      showToast('📋 Link do Meet copiado!');
    });
  }
}

function editMeeting(id) {
  closeDetail();
  setTimeout(() => openModal(id), 150);
}

function deleteMeeting(id) {
  if (!confirm('Excluir esta reunião? Esta ação não pode ser desfeita.')) return;
  meetings = meetings.filter(m => m.id !== id);
  saveMeetings();
  closeDetail();
  updateStats();
  renderUpcoming();
  renderMeetings();
  renderCalendar();
  updateBadge();
  showToast('🗑️ Reunião excluída');
}

// ===================== CALENDAR =====================
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendar();
}

function renderCalendar() {
  const monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  document.getElementById('calMonthYear').textContent = `${monthNames[calMonth]} ${calYear}`;

  const grid = document.getElementById('calGrid');
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const daysInPrev = new Date(calYear, calMonth, 0).getDate();
  const today = new Date();
  grid.innerHTML = '';

  // Prev month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrev - i;
    grid.appendChild(createDayCell(calYear, calMonth - 1, d, true));
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = today.getFullYear() === calYear && today.getMonth() === calMonth && today.getDate() === d;
    grid.appendChild(createDayCell(calYear, calMonth, d, false, isToday));
  }

  // Next month padding
  const total = firstDay + daysInMonth;
  const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let d = 1; d <= remaining; d++) {
    grid.appendChild(createDayCell(calYear, calMonth + 1, d, true));
  }
}

function createDayCell(year, month, day, otherMonth, isToday = false) {
  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const dayMeetings = meetings.filter(m => m.date === dateStr);

  const cell = document.createElement('div');
  cell.className = `cal-day${otherMonth ? ' other-month' : ''}${isToday ? ' today' : ''}${dayMeetings.length ? ' has-meeting' : ''}`;

  cell.innerHTML = `
    <div class="cal-day-num">${day}</div>
    <div class="cal-dots">
      ${dayMeetings.slice(0, 3).map(m => `<div class="cal-dot" style="background:${m.color}" title="${m.title}"></div>`).join('')}
    </div>
  `;

  if (!otherMonth && dayMeetings.length) {
    cell.onclick = () => showDayMeetings(dateStr, dayMeetings);
  } else if (!otherMonth) {
    cell.onclick = () => {
      openModal();
      setTimeout(() => { document.getElementById('meetDate').value = dateStr; }, 50);
    };
  }

  return cell;
}

function showDayMeetings(dateStr, dayMeetings) {
  const panel = document.getElementById('dayMeetings');
  const fmtDate = formatDate(dateStr);
  document.getElementById('dayTitle').textContent = `Reuniões em ${fmtDate}`;
  document.getElementById('dayMeetingsList').innerHTML = dayMeetings.map(m => `
    <div class="upcoming-item" onclick="openDetail('${m.id}')" style="border-left: 3px solid ${m.color}; cursor:pointer;">
      <div class="upcoming-color" style="background:${m.color}"></div>
      <div>
        <div class="upcoming-name">${escHtml(m.title)}</div>
        <div class="upcoming-time">${formatTime(m.time)} · ${m.duration} min${m.invitees?.length ? ` · ${m.invitees.length} convidados` : ''}</div>
      </div>
      ${m.hasMeet ? `<span class="upcoming-meet-badge">📹 Meet</span>` : ''}
    </div>
  `).join('');
  panel.style.display = 'block';
}

// ===================== UTILITIES =====================
function formatDate(dateStr) {
  const [y, mo, d] = dateStr.split('-').map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString('pt-BR', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return `${String(h).padStart(2, '0')}h${String(m).padStart(2, '0')}`;
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
