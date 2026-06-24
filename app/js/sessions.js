class Sessions {
  static get() {
    return JSON.parse(localStorage.getItem('k9_sessions') || '[]');
  }
  static save(sessions) {
    localStorage.setItem('k9_sessions', JSON.stringify(sessions));
  }
  static add(session) {
    const sessions = this.get();
    session.id = Date.now().toString();
    session.created = new Date().toISOString();
    sessions.push(session);
    this.save(sessions);
    this._updateDogStats(session.dogId);
    return session;
  }
  static delete(id) {
    const session = this.get().find(s => s.id === id);
    const sessions = this.get().filter(s => s.id !== id);
    this.save(sessions);
    if (session) this._updateDogStats(session.dogId);
  }
  static getByDog(dogId) {
    return this.get().filter(s => s.dogId === dogId).sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  static getRecent(limit = 10) {
    return this.get().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, limit);
  }
  static _updateDogStats(dogId) {
    const sessions = this.get().filter(s => s.dogId === dogId);
    const dog = Dogs.getById(dogId);
    if (!dog) return;
    const hits = sessions.reduce((sum, s) => sum + (s.hits || 0), 0);
    const misses = sessions.reduce((sum, s) => sum + (s.misses || 0), 0);
    Dogs.update(dogId, {
      totalSessions: sessions.length,
      hits,
      misses,
      lastSession: sessions.length > 0 ? sessions.sort((a, b) => new Date(b.date) - new Date(a.date))[0].date : null
    });
  }
  static getOdorTypes() {
    return ['explosivos', 'narcóticos', 'búsqueda personas', 'armas', 'divisas',
      'acelerantes', 'tabaco', 'multiolor'];
  }
  static getSessionTypes() {
    return ['libre olfativa', 'alineación', 'búsqueda en vehículo', 'búsqueda en área',
      'búsqueda en edificio', 'bodega/equipaje', 'mantenimiento', 'evaluación'];
  }
  static getRatings() {
    return ['excelente', 'bueno', 'regular', 'deficiente'];
  }
}
