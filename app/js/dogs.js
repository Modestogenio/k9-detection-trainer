class Dogs {
  static get() {
    return JSON.parse(localStorage.getItem('k9_dogs') || '[]');
  }
  static save(dogs) {
    localStorage.setItem('k9_dogs', JSON.stringify(dogs));
  }
  static add(dog) {
    const dogs = this.get();
    dog.id = Date.now().toString();
    dog.created = new Date().toISOString();
    dog.totalSessions = 0;
    dog.hits = 0;
    dog.misses = 0;
    dogs.push(dog);
    this.save(dogs);
    return dog;
  }
  static update(id, data) {
    const dogs = this.get();
    const idx = dogs.findIndex(d => d.id === id);
    if (idx === -1) return null;
    dogs[idx] = { ...dogs[idx], ...data };
    this.save(dogs);
    return dogs[idx];
  }
  static delete(id) {
    const dogs = this.get().filter(d => d.id !== id);
    this.save(dogs);
  }
  static getById(id) {
    return this.get().find(d => d.id === id) || null;
  }
  static getLevels() {
    return ['básico', 'intermedio', 'avanzado', 'experto'];
  }
  static getSpecialties() {
    return ['explosivos', 'narcóticos', 'búsqueda', 'armas', 'divisas', 'multiespecialidad'];
  }
  static getBreeds() {
    return ['Pastor Alemán', 'Pastor Belga Malinois', 'Labrador Retriever', 'Golden Retriever',
      'Springer Spaniel', 'Bloodhound', 'Beagle', 'Cocker Spaniel', 'Otra'];
  }
}
