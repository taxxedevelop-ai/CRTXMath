/* CRTXMath — Render awal semua form mode */
  renderShapeFields('ruang');
  renderSingkatanChat();
  seedKamusFromSingkatan();
  seedKamusIndonesia();
  renderKamusList();
  renderKanaGrid('bjh-container', [
    { title: 'Gojūon (dasar)', data: HIRAGANA_GOJUON },
    { title: 'Dakuten / Handakuten', data: HIRAGANA_DAKUTEN },
    { title: 'Yōon (gabungan)', data: HIRAGANA_YOON }
  ], HIRAGANA_WORDS);
  renderKanaGrid('bjk-container', [
    { title: 'Gojūon (dasar)', data: KATAKANA_GOJUON },
    { title: 'Dakuten / Handakuten', data: KATAKANA_DAKUTEN },
    { title: 'Yōon (gabungan)', data: KATAKANA_YOON }
  ], KATAKANA_WORDS);
  renderKanjiList();
  renderSeharihari();
  seedKamusJepang();
  renderEksponenFields();
  renderKongruenFields();
  renderCosinusFields();
  renderPermutasiFields();
  renderPeluangFields();
  renderFisikaGerakFields();
  renderUsahaFields();
  renderListrikFields();
  renderRelativitasFields();
  renderRelativitasUmumFields();
  renderMolFields();
  renderKonsentrasiFields();
  renderPhFields();
  renderInformatikaFields();
  renderLogSifatFields();
  renderLogPersamaanFields();
  renderMatriksOperasiFields();
  renderVektorOperasiFields();
  renderVektorPanjangFields();
  renderUntungRugiFields();
  renderPajakFields();
  applyAnimSetting(getAnimEnabled());

