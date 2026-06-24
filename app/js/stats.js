class Stats {
  static getOverall() {
    const dogs = Dogs.get();
    const sessions = Sessions.get();
    const totalDogs = dogs.length;
    const totalSessions = sessions.length;
    const totalHits = sessions.reduce((sum, s) => sum + (s.hits || 0), 0);
    const totalMisses = sessions.reduce((sum, s) => sum + (s.misses || 0), 0);
    const totalAttempts = totalHits + totalMisses;
    const accuracy = totalAttempts > 0 ? Math.round((totalHits / totalAttempts) * 100) : 0;
    return { totalDogs, totalSessions, totalHits, totalMisses, totalAttempts, accuracy };
  }
  static getDogStats(dogId) {
    const sessions = Sessions.getByDog(dogId);
    const dog = Dogs.getById(dogId);
    if (!dog || sessions.length === 0) return null;
    const totalHits = sessions.reduce((sum, s) => sum + (s.hits || 0), 0);
    const totalMisses = sessions.reduce((sum, s) => sum + (s.misses || 0), 0);
    const totalAttempts = totalHits + totalMisses;
    const accuracy = totalAttempts > 0 ? Math.round((totalHits / totalAttempts) * 100) : 0;
    const byOdor = {};
    sessions.forEach(s => {
      if (!byOdor[s.odor]) byOdor[s.odor] = { hits: 0, misses: 0, sessions: 0 };
      byOdor[s.odor].hits += s.hits || 0;
      byOdor[s.odor].misses += s.misses || 0;
      byOdor[s.odor].sessions += 1;
    });
    const byType = {};
    sessions.forEach(s => {
      if (!byType[s.sessionType]) byType[s.sessionType] = { hits: 0, misses: 0, sessions: 0 };
      byType[s.sessionType].hits += s.hits || 0;
      byType[s.sessionType].misses += s.misses || 0;
      byType[s.sessionType].sessions += 1;
    });
    const weekly = this._getWeekly(sessions);
    return { dog, sessions, totalHits, totalMisses, totalAttempts, accuracy, byOdor, byType, weekly };
  }
  static _getWeekly(sessions) {
    const weeks = {};
    sessions.forEach(s => {
      const d = new Date(s.date);
      const weekStart = new Date(d);
      weekStart.setDate(d.getDate() - d.getDay());
      const key = weekStart.toISOString().split('T')[0];
      if (!weeks[key]) weeks[key] = { weekStart: key, hits: 0, misses: 0, sessions: 0 };
      weeks[key].hits += s.hits || 0;
      weeks[key].misses += s.misses || 0;
      weeks[key].sessions += 1;
    });
    return Object.values(weeks).sort((a, b) => a.weekStart.localeCompare(b.weekStart));
  }
}
