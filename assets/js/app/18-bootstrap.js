/* CRTXMath — Inisialisasi saat aplikasi dimulai */
  // Run initializations
  initPlanetAnimation();
  initTactileListeners();
  applyHapticSetting(getHapticSetting());
  initKamusEngine();
  restoreUserDictionaries();
  initCodePersistence();
  loadNotes().then(()=>{renderNotesSecurityGate();renderNotesList()}).catch(()=>{renderNotesSecurityGate('Penyimpanan browser tidak tersedia. Catatan tidak akan diatur ulang otomatis.')});
  onKamusLangChange();
