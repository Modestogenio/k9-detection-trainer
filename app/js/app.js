document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderDashboard();
  renderDogs();
  renderSessions();
  renderStats();
});

function initNavigation() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`view-${btn.dataset.view}`).classList.add('active');
    });
  });
}

function showModal(title, content) {
  const modal = document.getElementById('modal');
  document.getElementById('modal-body').innerHTML = `<h2>${title}</h2>${content}`;
  modal.classList.remove('hidden');
}

document.querySelector('.modal-close').addEventListener('click', () => {
  document.getElementById('modal').classList.add('hidden');
});
document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) document.getElementById('modal').classList.add('hidden');
});

/* ───────── DASHBOARD ───────── */
function renderDashboard() {
  const el = document.getElementById('view-dashboard');
  const overall = Stats.getOverall();
  const recent = Sessions.getRecent(5);
  const dogs = Dogs.get();

  let dogCards = dogs.map(d => {
    const total = d.hits + d.misses;
    const acc = total > 0 ? Math.round((d.hits / total) * 100) : 0;
    return `<div class="card" style="cursor:pointer" onclick="showDogDetail('${d.id}')">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="dog-avatar">🐕</div>
        <div>
          <strong>${d.name}</strong><br>
          <span style="color:var(--text2);font-size:0.85rem">${d.breed} · ${d.level}</span>
        </div>
        <div style="margin-left:auto;text-align:right">
          <div style="font-size:1.2rem;font-weight:700;color:var(--accent)">${acc}%</div>
          <div style="font-size:0.75rem;color:var(--text2)">${d.totalSessions} sesiones</div>
        </div>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${acc}%"></div></div>
    </div>`;
  }).join('');

  let recentRows = recent.map(s => {
    const d = Dogs.getById(s.dogId);
    return `<tr><td>${d ? d.name : '?'}</td><td>${s.sessionType}</td>
      <td>${s.odor}</td><td>${s.hits || 0}/${(s.hits || 0) + (s.misses || 0)}</td>
      <td>${new Date(s.date).toLocaleDateString()}</td></tr>`;
  }).join('');

  el.innerHTML = `
    <div class="grid-3">
      <div class="card stat-card">
        <div class="stat-number">${overall.totalDogs}</div>
        <div class="stat-label">Perros registrados</div>
      </div>
      <div class="card stat-card">
        <div class="stat-number">${overall.totalSessions}</div>
        <div class="stat-label">Sesiones totales</div>
      </div>
      <div class="card stat-card">
        <div class="stat-number">${overall.accuracy}%</div>
        <div class="stat-label">Precisión general</div>
      </div>
    </div>
    <div class="card" style="text-align:center;background:linear-gradient(135deg,#1e293b,#334155);border-color:var(--accent)">
      <p style="font-size:0.9rem;color:var(--text2)">¿Quieres planes de entrenamiento personalizados con IA?</p>
      <a href="https://github.com/sponsors/Modestogenio" target="_blank" class="btn btn-primary" style="margin-top:8px;display:inline-block;text-decoration:none">
        ⭐ Hazte sponsor desde $3/mes
      </a>
      <a href="https://paypal.me/marcelocorales" target="_blank" class="btn btn-success" style="margin-top:8px;display:inline-block;text-decoration:none;margin-left:8px">
        ☕ Donación única
      </a>
    </div>
    <div class="grid-2">
      <div class="card">
        <h2>🐕 Mis Perros</h2>
        ${dogCards || '<div class="empty-state"><p>No hay perros registrados</p><button class="btn btn-primary" onclick="showAddDogForm()">+ Añadir perro</button></div>'}
      </div>
      <div class="card">
        <h2>📋 Últimas Sesiones</h2>
        ${recentRows ? `<table><thead><tr><th>Perro</th><th>Tipo</th><th>Olor</th><th>Aciertos</th><th>Fecha</th></tr></thead><tbody>${recentRows}</tbody></table>` : '<div class="empty-state"><p>No hay sesiones aún</p><button class="btn btn-primary" onclick="showAddSessionForm()">+ Nueva sesión</button></div>'}
      </div>
    </div>
  `;
}

/* ───────── DOGS ───────── */
function renderDogs() {
  const el = document.getElementById('view-dogs');
  const dogs = Dogs.get();
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>🐕 Mis Perros</h2>
      <button class="btn btn-primary" onclick="showAddDogForm()">+ Añadir Perro</button>
    </div>
    ${dogs.length === 0 ? '<div class="card empty-state"><p>Aún no has registrado ningún perro.</p><p style="font-size:0.85rem">Comienza añadiendo tu primer perro detector.</p></div>' :
    dogs.map(d => {
      const total = d.hits + d.misses;
      const acc = total > 0 ? Math.round((d.hits / total) * 100) : 0;
      return `<div class="card">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="dog-avatar">🐕</div>
          <div style="flex:1">
            <strong style="font-size:1.1rem">${d.name}</strong>
            <span class="premium-badge" style="margin-left:8px">${d.level}</span><br>
            <span style="color:var(--text2);font-size:0.85rem">${d.breed} · ${d.specialty}</span>
          </div>
          <div style="text-align:right">
            <div style="font-size:1.2rem;font-weight:700;color:var(--accent)">${acc}%</div>
            <div style="font-size:0.75rem;color:var(--text2)">${d.totalSessions} sesiones</div>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${acc}%"></div></div>
        <div style="margin-top:8px;display:flex;gap:6px">
          <button class="btn btn-sm btn-primary" onclick="showDogDetail('${d.id}')">Ver</button>
          <button class="btn btn-sm btn-success" onclick="showAddSessionForm('${d.id}')">+ Sesión</button>
          <button class="btn btn-sm btn-danger" onclick="deleteDog('${d.id}')">Eliminar</button>
        </div>
      </div>`;
    }).join('')}
  `;
}

function showAddDogForm() {
  const breeds = Dogs.getBreeds().map(b => `<option value="${b}">${b}</option>`).join('');
  const levels = Dogs.getLevels().map(l => `<option value="${l}">${l}</option>`).join('');
  const specialties = Dogs.getSpecialties().map(s => `<option value="${s}">${s}</option>`).join('');
  showModal('Añadir Perro', `
    <form id="dog-form" onsubmit="saveDog(event)">
      <div class="form-group"><label>Nombre</label><input name="name" required placeholder="Ej: Rocky"></div>
      <div class="form-group"><label>Raza</label><select name="breed">${breeds}</select></div>
      <div class="form-group"><label>Nivel</label><select name="level">${levels}</select></div>
      <div class="form-group"><label>Especialidad</label><select name="specialty">${specialties}</select></div>
      <div class="form-group"><label>Edad (años)</label><input name="age" type="number" min="0" step="0.5" placeholder="Ej: 3"></div>
      <div class="form-group"><label>Notas</label><textarea name="notes" placeholder="Características, observaciones..."></textarea></div>
      <button type="submit" class="btn btn-primary" style="width:100%">Guardar Perro</button>
    </form>
  `);
}

function saveDog(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  Dogs.add(data);
  document.getElementById('modal').classList.add('hidden');
  renderAll();
}

function deleteDog(id) {
  if (!confirm('¿Eliminar este perro y todas sus sesiones?')) return;
  Sessions.getByDog(id).forEach(s => Sessions.delete(s.id));
  Dogs.delete(id);
  renderAll();
}

function showDogDetail(id) {
  const stats = Stats.getDogStats(id);
  if (!stats) { alert('Sin datos aún'); return; }
  const { dog, totalHits, totalMisses, totalAttempts, accuracy, sessions } = stats;

  let odorTable = Object.entries(stats.byOdor).map(([odor, data]) => {
    const acc = data.hits + data.misses > 0 ? Math.round((data.hits / (data.hits + data.misses)) * 100) : 0;
    return `<tr><td>${odor}</td><td>${data.sessions}</td><td>${data.hits}/${data.hits + data.misses}</td><td>${acc}%</td></tr>`;
  }).join('');

  let sessionRows = sessions.slice(0, 10).map(s =>
    `<tr><td>${new Date(s.date).toLocaleDateString()}</td><td>${s.sessionType}</td>
      <td>${s.odor}</td><td>${s.hits}/${s.hits + s.misses}</td><td>${s.rating}</td></tr>`
  ).join('');

  showModal(dog.name, `
    <div class="grid-3">
      <div class="stat-card"><div class="stat-number">${accuracy}%</div><div class="stat-label">Precisión</div></div>
      <div class="stat-card"><div class="stat-number">${sessions.length}</div><div class="stat-label">Sesiones</div></div>
      <div class="stat-card"><div class="stat-number">${totalHits}/${totalAttempts}</div><div class="stat-label">Aciertos</div></div>
    </div>
    <div class="card">
      <h3>Información</h3>
      <p>Raza: ${dog.breed} | Nivel: ${dog.level} | Especialidad: ${dog.specialty} | Edad: ${dog.age || '?'} años</p>
      ${dog.notes ? `<p style="color:var(--text2);margin-top:4px">${dog.notes}</p>` : ''}
    </div>
    <div class="card">
      <h3>Rendimiento por olor</h3>
      <table><thead><tr><th>Olor</th><th>Sesiones</th><th>Aciertos</th><th>Precisión</th></tr></thead><tbody>${odorTable}</tbody></table>
    </div>
    <div class="card">
      <h3>Últimas sesiones</h3>
      <table><thead><tr><th>Fecha</th><th>Tipo</th><th>Olor</th><th>Resultado</th><th>Rating</th></tr></thead><tbody>${sessionRows}</tbody></table>
    </div>
  `);
}

/* ───────── SESSIONS ───────── */
function renderSessions() {
  const el = document.getElementById('view-sessions');
  const sessions = Sessions.get().sort((a, b) => new Date(b.date) - new Date(a.date));
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>📋 Sesiones de Entrenamiento</h2>
      <button class="btn btn-primary" onclick="showAddSessionForm()">+ Nueva Sesión</button>
    </div>
    ${sessions.length === 0 ? '<div class="card empty-state"><p>No hay sesiones registradas.</p><p style="font-size:0.85rem">Registra tu primera sesión de entrenamiento.</p></div>' :
    `<div style="overflow-x:auto"><table><thead><tr>
      <th>Fecha</th><th>Perro</th><th>Tipo</th><th>Olor</th><th>Aciertos</th><th>Rating</th><th>Acción</th>
    </tr></thead><tbody>${sessions.map(s => {
      const d = Dogs.getById(s.dogId);
      return `<tr>
        <td>${new Date(s.date).toLocaleDateString()}</td>
        <td><strong>${d ? d.name : '?'}</strong></td>
        <td>${s.sessionType}</td>
        <td>${s.odor}</td>
        <td>${s.hits || 0}/${(s.hits || 0) + (s.misses || 0)}</td>
        <td><span class="premium-badge">${s.rating}</span></td>
        <td><button class="btn btn-sm btn-danger" onclick="deleteSession('${s.id}')">✕</button></td>
      </tr>`;
    }).join('')}</tbody></table></div>`}
  `;
}

function showAddSessionForm(dogId) {
  const dogs = Dogs.get();
  const dogOptions = dogs.map(d => `<option value="${d.id}" ${d.id === dogId ? 'selected' : ''}>${d.name}</option>`).join('');
  const types = Sessions.getSessionTypes().map(t => `<option value="${t}">${t}</option>`).join('');
  const odors = Sessions.getOdorTypes().map(o => `<option value="${o}">${o}</option>`).join('');
  const ratings = Sessions.getRatings().map(r => `<option value="${r}">${r}</option>`).join('');

  if (dogs.length === 0) {
    alert('Primero debes registrar un perro.');
    showAddDogForm();
    return;
  }

  showModal('Nueva Sesión', `
    <form id="session-form" onsubmit="saveSession(event)">
      <div class="form-group"><label>Perro</label><select name="dogId" required>${dogOptions}</select></div>
      <div class="form-group"><label>Fecha</label><input name="date" type="date" required value="${new Date().toISOString().split('T')[0]}"></div>
      <div class="form-group"><label>Tipo de sesión</label><select name="sessionType">${types}</select></div>
      <div class="form-group"><label>Olor/Blanco</label><select name="odor">${odors}</select></div>
      <div class="form-group"><label>Aciertos</label><input name="hits" type="number" min="0" value="0" required></div>
      <div class="form-group"><label>Errores</label><input name="misses" type="number" min="0" value="0" required></div>
      <div class="form-group"><label>Rating</label><select name="rating">${ratings}</select></div>
      <div class="form-group"><label>Notas</label><textarea name="notes" placeholder="Condiciones climáticas, comportamiento, novedades..."></textarea></div>
      <button type="submit" class="btn btn-primary" style="width:100%">Guardar Sesión</button>
    </form>
  `);
}

function saveSession(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  Sessions.add(data);
  document.getElementById('modal').classList.add('hidden');
  renderAll();
}

function deleteSession(id) {
  if (!confirm('¿Eliminar esta sesión?')) return;
  Sessions.delete(id);
  renderAll();
}

/* ───────── STATS ───────── */
function renderStats() {
  const el = document.getElementById('view-stats');
  const overall = Stats.getOverall();
  const dogs = Dogs.get();

  let dogStats = dogs.map(d => {
    const stats = Stats.getDogStats(d.id);
    if (!stats) return null;
    return `<div class="card">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="dog-avatar">🐕</div>
        <div style="flex:1">
          <strong>${d.name}</strong><br>
          <span style="color:var(--text2);font-size:0.85rem">${d.breed}</span>
        </div>
        <div style="text-align:right">
          <div style="font-size:1.5rem;font-weight:700;color:var(--accent)">${stats.accuracy}%</div>
          <div style="font-size:0.75rem;color:var(--text2)">${d.totalSessions} sesiones</div>
        </div>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${stats.accuracy}%"></div></div>
      <div style="display:flex;gap:12px;margin-top:8px;font-size:0.85rem;color:var(--text2)">
        <span>✅ ${stats.totalHits} aciertos</span>
        <span>❌ ${stats.totalMisses} errores</span>
      </div>
      ${stats.weekly.length > 1 ? `<div style="margin-top:12px">
        <h3>Progreso semanal</h3>
        <div style="display:flex;gap:4px;align-items:end;height:60px;padding-top:8px">
          ${stats.weekly.slice(-8).map(w => {
            const total = w.hits + w.misses;
            const pct = total > 0 ? (w.hits / total) * 100 : 0;
            return `<div style="flex:1;display:flex;flex-direction:column;align-items:center">
              <div style="width:100%;background:var(--accent2);border-radius:4px 4px 0 0;height:${pct * 0.6}px;min-height:4px;transition:height 0.3s"></div>
              <span style="font-size:0.65rem;color:var(--text2);margin-top:2px">${new Date(w.weekStart).toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}
    </div>`;
  }).filter(Boolean).join('');

  el.innerHTML = `
    <h2 style="margin-bottom:16px">📊 Estadísticas</h2>
    <div class="grid-3">
      <div class="card stat-card">
        <div class="stat-number">${overall.totalDogs}</div>
        <div class="stat-label">Perros</div>
      </div>
      <div class="card stat-card">
        <div class="stat-number">${overall.totalSessions}</div>
        <div class="stat-label">Sesiones totales</div>
      </div>
      <div class="card stat-card">
        <div class="stat-number">${overall.accuracy}%</div>
        <div class="stat-label">Precisión global</div>
      </div>
    </div>
    <div class="card" style="background:linear-gradient(135deg,#1e293b,#334155);border-color:var(--accent2);text-align:center">
      <h3 style="color:var(--accent2)">📈 ¿Quieres reportes avanzados exportables a PDF?</h3>
      <p style="color:var(--text2);font-size:0.9rem;margin:8px 0">
        Los sponsors Pro obtienen reportes detallados, gráficos avanzados y agente AI de entrenamiento.
      </p>
      <a href="https://github.com/sponsors/Modestogenio" target="_blank" class="btn btn-primary" style="display:inline-block;text-decoration:none">
        ⭐ Hacerse sponsor desde $10/mes
      </a>
    </div>
    ${dogStats || '<div class="card empty-state"><p>Registra perros y sesiones para ver estadísticas.</p></div>'}
  `;
}

function renderAll() {
  renderDashboard();
  renderDogs();
  renderSessions();
  renderStats();
}
