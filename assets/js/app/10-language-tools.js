/* CRTXMath — Alat Bahasa Indonesia/Inggris, kamus, singkatan chat, aksara Jepang */
  /* ===================== MODE: BAHASA INDONESIA ===================== */
  function filterReferensi() {
    const q = document.getElementById('bindo-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#bindo-referensi .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bindo-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  const BINDO_STOPWORDS = new Set([
    'yang','untuk','pada','ke','para','namun','menurut','antara','dia','dua','ia','seperti','jika',
    'sehingga','kembali','dan','tidak','ini','karena','kepada','oleh','saat','harus','sementara',
    'setelah','belum','kami','sekitar','bagi','serta','di','dari','telah','sebagai','masih','hal',
    'ketika','adalah','itu','dalam','bisa','akan','apakah','atau','dengan','juga','ada','mereka',
    'sudah','saya','terhadap','secara','agar','lain','anda','begitu','mengapa','kenapa','yaitu',
    'yakni','daripada','itulah','lagi','maka','tersebut','tetapi','apa','kita','tapi','bagaimana',
    'kan','supaya','kalau','lah','pun','per','sana','sini','tak','tuk','ya','walau','meski',
    'meskipun','walaupun','siapa','sebuah','suatu','masing','bahwa','dapat','perlu','yg','dr','dg',
    'ny','al','sang','satu','banyak','semua','setiap','beberapa','sangat','lebih','kurang','hanya',
    'saja','pula','maupun','baik','atas','bawah','luar','dalam','sekali','begini','begitulah'
  ]);

  function bindoSplitSentences(text) {
    return text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 0);
  }

  function bindoTokenize(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  }

  function bindoScoreSentences(sentences) {
    const sentWords = sentences.map(s => bindoTokenize(s).filter(w => !BINDO_STOPWORDS.has(w) && w.length > 2));
    const freq = {};
    sentWords.forEach(words => { words.forEach(w => { freq[w] = (freq[w] || 0) + 1; }); });
    const maxFreq = Math.max(1, ...Object.values(freq));
    const scores = sentWords.map(words => {
      if (words.length === 0) return 0;
      const sum = words.reduce((s, w) => s + (freq[w] || 0) / maxFreq, 0);
      return sum / words.length;
    });
    return { scores, sentWords, freq };
  }

  function solveRingkasTeks() {
    const teks = document.getElementById('bir-teks').value.trim();
    const jumlahRaw = document.getElementById('bir-jumlah').value;
    const box = document.getElementById('bir-result');
    box.classList.add('show');
    if (!teks) { box.innerHTML = '<div class="result-error">Tempel teks yang mau diringkas dulu.</div>'; return; }
    const sentences = bindoSplitSentences(teks);
    if (sentences.length === 0) { box.innerHTML = '<div class="result-error">Teks tidak dikenali sebagai kalimat. Pastikan diakhiri tanda titik/tanya/seru.</div>'; return; }

    let jumlah = parseInt(jumlahRaw, 10);
    if (isNaN(jumlah) || jumlah < 1) jumlah = 3;

    if (jumlah >= sentences.length) {
      box.innerHTML = `<div class="result-line" style="color:#64748b">Jumlah kalimat ringkasan ≥ jumlah kalimat asli (${sentences.length}), teks aslinya ditampilkan.</div><div class="result-line" style="margin-top:8px">${sentences.join(' ')}</div>`;
      addHistory('Ringkas Teks', `${sentences.length}/${sentences.length} kalimat`, 'Bahasa Indonesia · Ringkas Teks');
      return;
    }

    const { scores } = bindoScoreSentences(sentences);
    const indexed = scores.map((sc, i) => ({ sc, i }));
    indexed.sort((a, b) => b.sc - a.sc);
    const topIdx = indexed.slice(0, jumlah).map(o => o.i).sort((a, b) => a - b);
    const ringkasan = topIdx.map(i => sentences[i]).join(' ');
    const persen = Math.round((jumlah / sentences.length) * 100);

    box.innerHTML = `
      <div class="result-line" style="color:#64748b">Ringkasan: ${jumlah} dari ${sentences.length} kalimat (≈${persen}% panjang asli)</div>
      <div class="result-line" style="margin-top:8px">${ringkasan}</div>
    `;
    addHistory('Ringkas Teks', `${jumlah}/${sentences.length} kalimat`, 'Bahasa Indonesia · Ringkas Teks');
  }

  function solveIdePokok() {
    const teks = document.getElementById('bip-teks').value.trim();
    const box = document.getElementById('bip-result');
    box.classList.add('show');
    if (!teks) { box.innerHTML = '<div class="result-error">Tempel paragraf yang mau dianalisis dulu.</div>'; return; }
    const sentences = bindoSplitSentences(teks);
    if (sentences.length < 2) { box.innerHTML = '<div class="result-error">Paragraf terlalu pendek untuk dianalisis (minimal 2 kalimat).</div>'; return; }

    const { scores, sentWords } = bindoScoreSentences(sentences);
    const n = sentences.length;
    const indexed = scores.map((sc, i) => ({ sc, i }));
    indexed.sort((a, b) => b.sc - a.sc);
    const topIdx = indexed[0].i;

    const firstWords = new Set(sentWords[0]);
    const lastWords = new Set(sentWords[n - 1]);
    let overlap = 0;
    firstWords.forEach(w => { if (lastWords.has(w)) overlap++; });
    const denom = Math.min(firstWords.size, lastWords.size);
    const overlapRatio = denom > 0 ? overlap / denom : 0;

    let jenis, alasan, kalimatUtamaIdx;
    if (n >= 3 && overlapRatio >= 0.3 && (topIdx === 0 || topIdx === n - 1)) {
      jenis = 'Campuran';
      alasan = 'Kalimat pertama dan terakhir memuat gagasan yang mirip/diulang — menandakan ide pokok ditegaskan di awal sekaligus di akhir.';
      kalimatUtamaIdx = [0, n - 1];
    } else if (topIdx === 0) {
      jenis = 'Deduktif';
      alasan = 'Kalimat dengan kata kunci paling dominan berada di awal paragraf.';
      kalimatUtamaIdx = [0];
    } else if (topIdx === n - 1) {
      jenis = 'Induktif';
      alasan = 'Kalimat dengan kata kunci paling dominan berada di akhir paragraf.';
      kalimatUtamaIdx = [n - 1];
    } else {
      jenis = 'Ineratif';
      alasan = `Kalimat dengan kata kunci paling dominan berada di tengah paragraf (kalimat ke-${topIdx + 1}).`;
      kalimatUtamaIdx = [topIdx];
    }

    const kalimatUtama = kalimatUtamaIdx.map(i => sentences[i]).join(' ... ');
    const kalimatPenjelas = sentences.filter((_, i) => !kalimatUtamaIdx.includes(i));

    let html = `<div class="result-line">Jenis paragraf (perkiraan): <b>${jenis}</b></div>`;
    html += `<div class="result-line" style="color:#64748b">${alasan}</div>`;
    html += `<div class="result-line" style="margin-top:10px">Kalimat Utama (Ide Pokok):</div>`;
    html += `<div class="result-line"><b>${kalimatUtama}</b></div>`;
    html += `<div class="result-line" style="margin-top:10px">Kalimat Penjelas:</div>`;
    html += `<div class="result-line">${kalimatPenjelas.map((s, i) => `${i + 1}. ${s}`).join('<br>')}</div>`;
    html += `<div class="result-line" style="color:#64748b;margin-top:10px">⚠️ Analisis otomatis berdasarkan pola kata &amp; posisi kalimat — bisa meleset untuk paragraf yang kompleks/ambigu. Tetap gunakan penilaian sendiri sebagai pengecekan akhir.</div>`;
    box.innerHTML = html;
    addHistory('Analisis Ide Pokok', `Jenis: ${jenis}`, 'Bahasa Indonesia · Ide Pokok');
  }

  const BINDO_JENISTEKS_KEYWORDS = {
    'Persuasif': ['ayo','mari','yuk','mari kita','sebaiknya','harus','wajib','jangan sampai','jangan lupa','buruan','segera','gabung','daftar sekarang','beli sekarang','dukung','hindari','coba sekarang','pastikan anda','pastikan kamu','yuk kita'],
    'Imperatif': ['tolong','silakan','harap','dilarang','mohon','dimohon','perhatikan','kerjakan','jawablah','isilah','lengkapilah','sebutkan','jelaskan','buatlah','hitunglah','tentukan','carilah','tuliskan','bacalah','harap diperhatikan','dilarang keras'],
    'Argumentasi': ['menurut saya','menurut pendapat','pendapat saya','oleh karena itu','oleh sebab itu','dengan demikian','berdasarkan data','fakta menunjukkan','kesimpulannya','argumen','opini','pro dan kontra','sudut pandang','dapat disimpulkan'],
    'Eksposisi': ['pengertian','definisi','secara umum','penyebab','dampak','tahapan','data menunjukkan','faktor','manfaat','fungsi','jenis-jenis','penjelasan berikut','berdasarkan penelitian'],
    'Informatif': ['diketahui bahwa','berdasarkan laporan','menurut data','menurut catatan','tercatat bahwa','dilaporkan bahwa','hasil survei','hasil penelitian menunjukkan','statistik menunjukkan','tercatat sebanyak','dikutip dari','melansir','disebutkan bahwa','per hari ini','diinformasikan bahwa','sebagaimana diberitakan'],
    'Narasi': ['pada suatu hari','dahulu kala','suatu hari','kemudian','lalu','akhirnya','tiba-tiba','setelah itu','tak lama kemudian','esok harinya','keesokan harinya','tersebutlah'],
    'Deskripsi': ['tampak','terlihat','berwarna','berbentuk','di sebelah','di depan','di atas','di bawah','di sekitar','memiliki','berukuran','seluas','sepanjang','beraroma'],
    'Prosedur': ['langkah pertama','langkah kedua','pertama-tama','selanjutnya','siapkan','campurkan','aduk','potong','masukkan','panaskan','tunggu hingga','langkah 1','langkah 2','cara membuat','cara menggunakan']
  };

  const BINDO_JENISTEKS_DESKRIPSI = {
    'Persuasif': 'berisi ajakan/bujukan agar pembaca melakukan atau mempercayai sesuatu.',
    'Imperatif': 'berupa kalimat perintah langsung — meminta/menyuruh pembaca melakukan sesuatu, umum dipakai dalam instruksi, tata tertib, atau soal ujian.',
    'Argumentasi': 'menyampaikan pendapat yang didukung alasan &amp; bukti logis untuk meyakinkan pembaca.',
    'Eksposisi': 'memberi informasi/penjelasan secara objektif dan lugas tanpa memihak.',
    'Informatif': 'menyampaikan fakta, berita, atau data terkini secara singkat, jelas, dan objektif (gaya berita/laporan), tanpa opini penulis.',
    'Narasi': 'menceritakan rangkaian peristiwa secara kronologis, biasanya ada tokoh &amp; alur.',
    'Deskripsi': 'menggambarkan objek/tempat/orang serinci mungkin lewat kata sifat &amp; kata indrawi.',
    'Prosedur': 'menjelaskan langkah-langkah melakukan/membuat sesuatu secara berurutan.'
  };

  function bindoCountImperativeLah(teks) {
    const re = /\b[a-z]{3,}lah\b/g;
    return (teks.match(re) || []).length;
  }

  function solveJenisTeks() {
    const teksRaw = document.getElementById('bjt-teks').value.trim();
    const box = document.getElementById('bjt-result');
    box.classList.add('show');
    if (!teksRaw) { box.innerHTML = '<div class="result-error">Tempel teks yang mau dideteksi jenisnya dulu.</div>'; return; }
    const teks = teksRaw.toLowerCase();

    const scores = {};
    const matched = {};
    Object.keys(BINDO_JENISTEKS_KEYWORDS).forEach(jenis => {
      let score = 0;
      const found = [];
      BINDO_JENISTEKS_KEYWORDS[jenis].forEach(kw => {
        const re = new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        const count = (teks.match(re) || []).length;
        if (count > 0) { score += count; found.push(kw); }
      });
      scores[jenis] = score;
      matched[jenis] = found;
    });

    const seruCount = (teksRaw.match(/!/g) || []).length;
    const sapaCount = (teks.match(/\b(kamu|anda)\b/g) || []).length;
    scores['Persuasif'] += seruCount * 0.5 + sapaCount * 0.5;

    const lahCount = bindoCountImperativeLah(teks);
    if (lahCount > 0) {
      scores['Imperatif'] += lahCount;
      matched['Imperatif'].push(`akhiran "-lah" (${lahCount}×)`);
    }
    scores['Imperatif'] += seruCount * 0.3;

    const ranked = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    const top = ranked[0];
    const totalSkor = Object.values(scores).reduce((a, b) => a + b, 0);

    let html;
    if (totalSkor <= 0) {
      html = `<div class="result-line">Jenis teks (perkiraan): <b>Tidak terdeteksi ciri khusus</b></div>`;
      html += `<div class="result-line" style="color:#64748b">Teks ini tidak memuat kata/frasa penciri yang jelas dari jenis-jenis teks yang tersedia — kemungkinan teks campuran, terlalu pendek, atau bergaya netral. Coba tempel teks yang lebih panjang.</div>`;
    } else {
      const runnerUp = ranked[1];
      html = `<div class="result-line">Jenis teks (perkiraan): <b>${top}</b></div>`;
      html += `<div class="result-line" style="color:#64748b">Ciri utama ${top}: ${BINDO_JENISTEKS_DESKRIPSI[top]}</div>`;
      if (matched[top].length > 0) {
        html += `<div class="result-line" style="margin-top:8px">Kata/frasa penciri yang ditemukan: <b>${matched[top].join(', ')}</b></div>`;
      }
      if (scores[runnerUp] > 0 && scores[runnerUp] >= scores[top] * 0.6) {
        html += `<div class="result-line" style="color:#64748b;margin-top:8px">Teks ini juga punya sedikit ciri <b>${runnerUp}</b> (${matched[runnerUp].join(', ')}) — kemungkinan teks campuran.</div>`;
      }
    }
    html += `<div class="result-line" style="color:#64748b;margin-top:10px">⚠️ Deteksi otomatis berdasarkan pola kata, bukan analisis makna — bisa meleset untuk teks yang gaya bahasanya campuran/tidak baku. Tetap gunakan penilaian sendiri sebagai pengecekan akhir.</div>`;

    box.innerHTML = html;
    addHistory('Deteksi Jenis Teks', totalSkor > 0 ? `Jenis: ${top}` : 'Tidak terdeteksi', 'Bahasa Indonesia · Jenis Teks');
  }

  /* ===================== MODE: BAHASA INGGRIS ===================== */
  const BING_STOPWORDS = new Set([
    'a','an','the','and','or','but','if','then','than','so','because','as','of','at','by','for',
    'with','about','against','between','into','through','during','before','after','above','below',
    'to','from','up','down','in','out','on','off','over','under','again','further','once','here',
    'there','when','where','why','how','all','any','both','each','few','more','most','other','some',
    'such','no','nor','not','only','own','same','too','very','s','t','can','will','just','don',
    'should','now','is','am','are','was','were','be','been','being','have','has','had','having',
    'do','does','did','doing','i','you','he','she','it','we','they','me','him','her','us','them',
    'my','your','his','its','our','their','this','that','these','those','which','who','whom',
    'what','while','also','it\'s','that\'s'
  ]);

  function filterTenses() {
    const q = document.getElementById('bigt-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#binggris-tenses .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bigt-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function filterGrammar() {
    const q = document.getElementById('bigg-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#binggris-grammar .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bigg-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function solveRingkasTeksEN() {
    const teks = document.getElementById('big-teks').value.trim();
    const jumlahRaw = document.getElementById('big-jumlah').value;
    const box = document.getElementById('big-result');
    box.classList.add('show');
    if (!teks) { box.innerHTML = '<div class="result-error">Paste teks yang mau diringkas dulu.</div>'; return; }
    const sentences = bindoSplitSentences(teks);
    if (sentences.length === 0) { box.innerHTML = '<div class="result-error">Teks tidak dikenali sebagai kalimat. Pastikan diakhiri tanda titik/tanya/seru.</div>'; return; }

    let jumlah = parseInt(jumlahRaw, 10);
    if (isNaN(jumlah) || jumlah < 1) jumlah = 3;

    if (jumlah >= sentences.length) {
      box.innerHTML = `<div class="result-line" style="color:#64748b">Jumlah kalimat ringkasan ≥ jumlah kalimat asli (${sentences.length}), teks aslinya ditampilkan.</div><div class="result-line" style="margin-top:8px">${sentences.join(' ')}</div>`;
      addHistory('Text Summary', `${sentences.length}/${sentences.length} sentences`, 'Bahasa Inggris · Text Summary');
      return;
    }

    const sentWords = sentences.map(s => bindoTokenize(s).filter(w => !BING_STOPWORDS.has(w) && w.length > 2));
    const freq = {};
    sentWords.forEach(words => { words.forEach(w => { freq[w] = (freq[w] || 0) + 1; }); });
    const maxFreq = Math.max(1, ...Object.values(freq));
    const scores = sentWords.map(words => {
      if (words.length === 0) return 0;
      const sum = words.reduce((s, w) => s + (freq[w] || 0) / maxFreq, 0);
      return sum / words.length;
    });
    const indexed = scores.map((sc, i) => ({ sc, i }));
    indexed.sort((a, b) => b.sc - a.sc);
    const topIdx = indexed.slice(0, jumlah).map(o => o.i).sort((a, b) => a - b);
    const ringkasan = topIdx.map(i => sentences[i]).join(' ');
    const persen = Math.round((jumlah / sentences.length) * 100);

    box.innerHTML = `
      <div class="result-line" style="color:#64748b">Summary: ${jumlah} of ${sentences.length} sentences (≈${persen}% of original length)</div>
      <div class="result-line" style="margin-top:8px">${ringkasan}</div>
    `;
    addHistory('Text Summary', `${jumlah}/${sentences.length} sentences`, 'Bahasa Inggris · Text Summary');
  }

  function solveIdePokokEN() {
    const teks = document.getElementById('bigi-teks').value.trim();
    const box = document.getElementById('bigi-result');
    box.classList.add('show');
    if (!teks) { box.innerHTML = '<div class="result-error">Paste paragraf yang mau dianalisis dulu.</div>'; return; }
    const sentences = bindoSplitSentences(teks);
    if (sentences.length < 2) { box.innerHTML = '<div class="result-error">Paragraf terlalu pendek untuk dianalisis (minimal 2 kalimat).</div>'; return; }

    const sentWords = sentences.map(s => bindoTokenize(s).filter(w => !BING_STOPWORDS.has(w) && w.length > 2));
    const freq = {};
    sentWords.forEach(words => { words.forEach(w => { freq[w] = (freq[w] || 0) + 1; }); });
    const maxFreq = Math.max(1, ...Object.values(freq));
    const scores = sentWords.map(words => {
      if (words.length === 0) return 0;
      const sum = words.reduce((s, w) => s + (freq[w] || 0) / maxFreq, 0);
      return sum / words.length;
    });
    const n = sentences.length;
    const indexed = scores.map((sc, i) => ({ sc, i }));
    indexed.sort((a, b) => b.sc - a.sc);
    const topIdx = indexed[0].i;

    const firstWords = new Set(sentWords[0]);
    const lastWords = new Set(sentWords[n - 1]);
    let overlap = 0;
    firstWords.forEach(w => { if (lastWords.has(w)) overlap++; });
    const denom = Math.min(firstWords.size, lastWords.size);
    const overlapRatio = denom > 0 ? overlap / denom : 0;

    let jenis, alasan, kalimatUtamaIdx;
    if (n >= 3 && overlapRatio >= 0.3 && (topIdx === 0 || topIdx === n - 1)) {
      jenis = 'Mixed (Umum → Khusus → Umum)';
      alasan = 'Kalimat pertama dan terakhir memuat gagasan yang mirip/diulang — menandakan main idea ditegaskan di awal sekaligus di akhir.';
      kalimatUtamaIdx = [0, n - 1];
    } else if (topIdx === 0) {
      jenis = 'Deductive (Umum → Khusus)';
      alasan = 'Kalimat dengan kata kunci paling dominan berada di awal paragraf.';
      kalimatUtamaIdx = [0];
    } else if (topIdx === n - 1) {
      jenis = 'Inductive (Khusus → Umum)';
      alasan = 'Kalimat dengan kata kunci paling dominan berada di akhir paragraf.';
      kalimatUtamaIdx = [n - 1];
    } else {
      jenis = 'Interative (Khusus → Umum → Khusus)';
      alasan = `Kalimat dengan kata kunci paling dominan berada di tengah paragraf (kalimat ke-${topIdx + 1}).`;
      kalimatUtamaIdx = [topIdx];
    }

    const kalimatUtama = kalimatUtamaIdx.map(i => sentences[i]).join(' ... ');
    const kalimatPenjelas = sentences.filter((_, i) => !kalimatUtamaIdx.includes(i));

    let html = `<div class="result-line">Paragraph type (perkiraan): <b>${jenis}</b></div>`;
    html += `<div class="result-line" style="color:#64748b">${alasan}</div>`;
    html += `<div class="result-line" style="margin-top:10px">Main Idea Sentence:</div>`;
    html += `<div class="result-line"><b>${kalimatUtama}</b></div>`;
    html += `<div class="result-line" style="margin-top:10px">Supporting Sentences:</div>`;
    html += `<div class="result-line">${kalimatPenjelas.map((s, i) => `${i + 1}. ${s}`).join('<br>')}</div>`;
    html += `<div class="result-line" style="color:#64748b;margin-top:10px">⚠️ Analisis otomatis berdasarkan pola kata &amp; posisi kalimat — bisa meleset untuk paragraf yang kompleks/ambigu. Tetap gunakan penilaian sendiri sebagai pengecekan akhir.</div>`;
    box.innerHTML = html;
    addHistory('Main Idea Analysis', `Type: ${jenis}`, 'Bahasa Inggris · Main Idea');
  }

  /* ------- Kamus & Translate (custom dictionary, in-memory, per bahasa) ------- */
  let bigKamusDict = { indonesia: {}, inggris: {}, jepang: {}, rusia: {}, china: {} };

  const BASIC_EN_ID_DICT = {
    'hi': 'Halo', 'hello': 'Halo', 'hey': 'Hai',
    'good morning': 'Selamat Pagi', 'good afternoon': 'Selamat Siang', 'good evening': 'Selamat Sore', 'good night': 'Selamat Malam',
    'bye': 'Selamat Tinggal', 'goodbye': 'Selamat Tinggal', 'see you': 'Sampai Jumpa', 'take care': 'Jaga Diri',
    'welcome': 'Selamat Datang', 'thank you': 'Terima Kasih', 'thanks': 'Makasih', "you're welcome": 'Sama-sama',
    'please': 'Tolong', 'sorry': 'Maaf', 'excuse me': 'Permisi',
    'yes': 'Ya', 'no': 'Tidak', 'maybe': 'Mungkin', 'okay': 'Oke', 'sure': 'Tentu', 'of course': 'Tentu Saja',
    'i': 'Saya', 'me': 'Saya', 'my': 'Milik Saya', 'mine': 'Milikku', 'you': 'Kamu', 'your': 'Milikmu',
    'we': 'Kami', 'they': 'Mereka', 'he': 'Dia (Laki-laki)', 'she': 'Dia (Perempuan)',
    'this': 'Ini', 'that': 'Itu', 'here': 'Di Sini', 'there': 'Di Sana',
    'who': 'Siapa', 'what': 'Apa', 'when': 'Kapan', 'where': 'Di Mana', 'why': 'Mengapa', 'how': 'Bagaimana',
    'and': 'Dan', 'or': 'Atau', 'but': 'Tetapi', 'because': 'Karena', 'if': 'Jika',
    'with': 'Dengan', 'without': 'Tanpa', 'for': 'Untuk',
    'how are you?': 'Apa Kabar?', "i'm fine": 'Saya Baik-baik Saja', "i'm good": 'Saya Baik', "i'm okay": 'Saya Baik',
    'nice to meet you': 'Senang Bertemu Denganmu', 'nice to see you': 'Senang Bertemu Lagi', 'long time no see': 'Sudah Lama Tidak Bertemu',
    "what's your name?": 'Siapa Namamu?', 'my name is': 'Nama Saya', 'how old are you?': 'Berapa Usiamu?', 'i am': 'Saya',
    'where are you from?': 'Kamu Berasal Dari Mana?', "i'm from indonesia": 'Saya Dari Indonesia',
    'where do you live?': 'Kamu Tinggal Di Mana?', 'i live in': 'Saya Tinggal Di', 'what are you doing?': 'Kamu Sedang Apa?',
    "i'm studying": 'Saya Sedang Belajar', "i'm working": 'Saya Sedang Bekerja', "i'm busy": 'Saya Sibuk',
    "i'm tired": 'Saya Lelah', "i'm hungry": 'Saya Lapar', "i'm thirsty": 'Saya Haus', "i'm sleepy": 'Saya Mengantuk',
    "i'm happy": 'Saya Senang', "i'm sad": 'Saya Sedih', "i'm angry": 'Saya Marah', "i'm excited": 'Saya Bersemangat',
    "i don't know": 'Saya Tidak Tahu', 'i understand': 'Saya Mengerti', "i don't understand": 'Saya Tidak Mengerti',
    'can you help me?': 'Bisakah Kamu Membantu Saya?', 'can i help you?': 'Bisakah Saya Membantumu?', 'please help me': 'Tolong Bantu Saya',
    'no problem': 'Tidak Masalah', "it's okay": 'Tidak Apa-apa', 'never mind': 'Lupakan Saja', "don't worry": 'Jangan Khawatir',
    'be careful': 'Hati-hati', 'good job': 'Kerja Bagus', 'congratulations': 'Selamat', 'good luck': 'Semoga Beruntung',
    'have fun': 'Selamat Bersenang-senang', 'see you tomorrow': 'Sampai Jumpa Besok', 'see you later': 'Sampai Nanti',
    'see you soon': 'Sampai Jumpa Lagi', 'have a nice day': 'Semoga Harimu Menyenangkan', 'have a good trip': 'Semoga Perjalananmu Menyenangkan',
    'i love you': 'Aku Mencintaimu', 'i miss you': 'Aku Merindukanmu', 'i like you': 'Aku Menyukaimu', 'i need you': 'Aku Membutuhkanmu',
    'i want you': 'Aku Menginginkanmu', 'i believe you': 'Aku Percaya Padamu', 'i trust you': 'Aku Mempercayaimu',
    'i agree': 'Saya Setuju', 'i disagree': 'Saya Tidak Setuju', "that's right": 'Itu Benar', "that's wrong": 'Itu Salah',
    'i think so': 'Saya Rasa Begitu', 'maybe later': 'Mungkin Nanti', 'come here': 'Kemari', 'go away': 'Pergi Sana',
    'wait a minute': 'Tunggu Sebentar', 'hurry up': 'Cepatlah', "let's go": 'Ayo Berangkat', "let's eat": 'Ayo Makan',
    "let's study": 'Ayo Belajar', "let's start": 'Mari Mulai', "let's finish": 'Mari Selesaikan',
    "what's happening?": 'Ada Apa?', "what's wrong?": 'Ada Apa?', 'what time is it?': 'Jam Berapa Sekarang?',
    'where is the bathroom?': 'Di Mana Kamar Mandi?', 'how much is this?': 'Berapa Harga Ini?', 'can you repeat that?': 'Bisakah Kamu Mengulanginya?',
    'speak slowly': 'Tolong Bicara Pelan-pelan', "i don't speak english well": 'Saya Tidak Bisa Berbahasa Inggris Dengan Baik',
    'thank you very much': 'Terima Kasih Banyak', "you're the best": 'Kamu Yang Terbaik', 'how was your day?': 'Bagaimana Harimu?',
    "i'm home": 'Saya Sudah Di Rumah', "i'm on my way": 'Saya Sedang Dalam Perjalanan', "i'm almost there": 'Saya Hampir Sampai',
    "i'm late": 'Saya Terlambat', "i'm early": 'Saya Datang Lebih Awal', "i'm ready": 'Saya Siap', 'are you ready?': 'Apakah Kamu Siap?',
    "let's begin": 'Mari Mulai', "let's continue": 'Mari Lanjutkan', "let's stop": 'Mari Berhenti',
    'i have to go': 'Saya Harus Pergi', 'i have to study': 'Saya Harus Belajar', 'i have to work': 'Saya Harus Bekerja',
    "i'm waiting": 'Saya Sedang Menunggu', 'wait for me': 'Tunggu Saya', 'come with me': 'Ikut Dengan Saya', 'follow me': 'Ikuti Saya',
    'sit down': 'Duduklah', 'stand up': 'Berdirilah', 'open the door': 'Buka Pintunya', 'close the door': 'Tutup Pintunya',
    'open the window': 'Buka Jendelanya', 'close the window': 'Tutup Jendelanya', 'turn on the light': 'Nyalakan Lampunya',
    'turn off the light': 'Matikan Lampunya', 'can you hear me?': 'Bisakah Kamu Mendengar Saya?', 'i can hear you': 'Saya Bisa Mendengarmu',
    'can you see me?': 'Bisakah Kamu Melihat Saya?', 'i can see you': 'Saya Bisa Melihatmu', 'i forgot': 'Saya Lupa', 'i remember': 'Saya Ingat',
    'i need more time': 'Saya Butuh Waktu Lagi', 'take your time': 'Santai Saja', "don't be afraid": 'Jangan Takut',
    "don't be sad": 'Jangan Sedih', "don't cry": 'Jangan Menangis', 'calm down': 'Tenanglah', 'cheer up': 'Semangat Ya',
    'keep going': 'Teruskan', 'never give up': 'Jangan Menyerah', 'you can do it': 'Kamu Pasti Bisa',
    'believe in yourself': 'Percayalah Pada Dirimu Sendiri', "i'm proud of you": 'Saya Bangga Padamu',
    "that's amazing": 'Itu Luar Biasa', "that's awesome": 'Itu Keren', "that's interesting": 'Itu Menarik',
    "that's funny": 'Itu Lucu', "that's great": 'Itu Hebat', 'really?': 'Benarkah?', 'are you serious?': 'Kamu Serius?',
    'no way!': 'Tidak Mungkin!', "i don't think so": 'Saya Rasa Tidak', 'i hope so': 'Saya Harap Begitu',
    "i hope you're fine": 'Semoga Kamu Baik-baik Saja', 'i hope everything is okay': 'Semoga Semuanya Baik-baik Saja',
    'have a safe trip': 'Semoga Perjalananmu Aman', 'drive safely': 'Berkendaralah Dengan Hati-hati', 'sleep well': 'Tidurlah Yang Nyenyak',
    'sweet dreams': 'Mimpi Indah', 'see you next time': 'Sampai Jumpa Lain Waktu', 'talk to you later': 'Ngobrol Lagi Nanti',
    'text me later': 'Chat Saya Nanti', 'call me later': 'Telepon Saya Nanti', "i'm here": 'Saya Di Sini',
    "i'm outside": 'Saya Di Luar', "i'm inside": 'Saya Di Dalam'
  };

  function seedKamusIndonesia() {
    Object.keys(BASIC_EN_ID_DICT).forEach(k => {
      bigKamusDict.indonesia[k] = BASIC_EN_ID_DICT[k];
    });
  }
  const bigKamusLangLabel = { indonesia: '🇮🇩 Indonesia', inggris: '🇬🇧 Inggris', jepang: '🇯🇵 Jepang', rusia: '🇷🇺 Rusia', china: '🇨🇳 China' };

  function getCurrentKamusLang() {
    // The legacy list controls were removed when the current dictionary UI was added.
    // Keep these compatibility helpers from aborting the rest of page initialization.
    return document.getElementById('bigk-lang')?.value || 'indonesia';
  }

  let bigKamusShowAll = false;
  const BIGK_PREVIEW_COUNT = 10;

  function renderKamusList() {
    const lang = getCurrentKamusLang();
    const dict = bigKamusDict[lang];
    const listBox = document.getElementById('bigk-list');
    // This renderer belongs to the retired legacy view; the active UI uses renderKamusDatabaseView.
    if (!listBox) return;
    const keys = Object.keys(dict);
    if (keys.length === 0) {
      listBox.innerHTML = `<div style="color:#64748b;font-size:12.5px;">Belum ada kosakata untuk ${bigKamusLangLabel[lang]}. Tambahin dulu di atas.</div>`;
      return;
    }
    const showAll = bigKamusShowAll || keys.length <= BIGK_PREVIEW_COUNT;
    const visibleKeys = showAll ? keys : keys.slice(0, BIGK_PREVIEW_COUNT);
    let html = visibleKeys.map(k =>
      `<span class="kamus-tag"><b>${k}</b> = ${dict[k]} <button class="kamus-tag-del" onclick="deleteKamusEntry('${k.replace(/'/g, "\\'")}')">×</button></span>`
    ).join('');
    if (keys.length > BIGK_PREVIEW_COUNT) {
      if (showAll) {
        html += `<div><button class="kamus-showall-btn" onclick="toggleKamusShowAll()">🔼 Tampilkan Lebih Sedikit</button></div>`;
      } else {
        html += `<div><button class="kamus-showall-btn" onclick="toggleKamusShowAll()">🔽 Lihat Semua (${keys.length} kosakata)</button></div>`;
      }
    }
    listBox.innerHTML = html;
  }

  function toggleKamusShowAll() {
    bigKamusShowAll = !bigKamusShowAll;
    renderKamusList();
  }

  function addKamusEntry() {
    const lang = getCurrentKamusLang();
    const dict = bigKamusDict[lang];
    const raw = document.getElementById('bigk-tambah').value.trim();
    if (!raw) return;
    const pairs = raw.split(',');
    let added = 0;
    pairs.forEach(p => {
      const idx = p.indexOf('=');
      if (idx === -1) return;
      const key = p.slice(0, idx).trim().toLowerCase();
      const val = p.slice(idx + 1).trim();
      if (key && val) { dict[key] = val; added++; }
    });
    if (added > 0) {
      document.getElementById('bigk-tambah').value = '';
      persistUserDictionaries();
      renderKamusList();
    }
  }

  function deleteKamusEntry(key) {
    const lang = getCurrentKamusLang();
    delete bigKamusDict[lang][key];
    persistUserDictionaries();
    renderKamusList();
  }

  function translateKamus() {
    const lang = getCurrentKamusLang();
    const dict = bigKamusDict[lang];
    const teks = document.getElementById('bigk-teks').value.trim();
    const box = document.getElementById('bigk-result');
    box.classList.add('show');
    if (!teks) { box.innerHTML = '<div class="result-error">Tulis kalimat yang mau diterjemahkan dulu.</div>'; return; }
    const keys = Object.keys(dict);
    if (keys.length === 0) { box.innerHTML = `<div class="result-error">Kamus untuk ${bigKamusLangLabel[lang]} masih kosong. Tambahin kosakata dulu di atas.</div>`; return; }

    // urutkan key berdasarkan jumlah kata terbanyak dulu (longest-match)
    const sortedKeys = keys.sort((a, b) => b.split(' ').length - a.split(' ').length);
    const maxWords = Math.max(...keys.map(k => k.split(' ').length));

    const words = teks.split(/\s+/);
    const outputParts = [];
    let i = 0;
    let matchedCount = 0;
    while (i < words.length) {
      let matched = false;
      for (let n = Math.min(maxWords, words.length - i); n >= 1; n--) {
        const candidateRaw = words.slice(i, i + n).join(' ');
        const candidateClean = candidateRaw.toLowerCase().replace(/[.,!?;:]+$/, '');
        if (dict.hasOwnProperty(candidateClean)) {
          outputParts.push(`<span class="kamus-match">${dict[candidateClean]}</span>`);
          i += n;
          matched = true;
          matchedCount++;
          break;
        }
      }
      if (!matched) {
        outputParts.push(`<span class="kamus-nomatch">${words[i]}</span>`);
        i++;
      }
    }

    box.innerHTML = `
      <div class="result-line" style="color:#64748b">Bahasa tujuan: ${bigKamusLangLabel[lang]} · ${matchedCount} frasa/kata cocok dari kamus. Yang abu-abu berarti belum terdaftar.</div>
      <div class="result-line" style="margin-top:8px">${outputParts.join(' ')}</div>
    `;
    addHistory('Translate Kamus', `${bigKamusLangLabel[lang]} · ${matchedCount} kata/frasa cocok`, 'Bahasa Inggris · Kamus & Translate');
  }

  /* ------- Cara Baca Gaul (slang pronunciation reference) ------- */
  function filterGaul() {
    const q = document.getElementById('bigs-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#bigs-cards .gaul-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bigs-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function addGaulEntry() {
    const raw = document.getElementById('bigs-tambah').value.trim();
    if (!raw) return;
    const pairs = raw.split(',');
    const container = document.getElementById('bigs-cards');
    let added = 0;
    pairs.forEach(p => {
      const idx = p.indexOf('=');
      if (idx === -1) return;
      const frasa = p.slice(0, idx).trim();
      const keterangan = p.slice(idx + 1).trim();
      if (!frasa || !keterangan) return;
      const card = document.createElement('div');
      card.className = 'bindo-card gaul-card';
      card.innerHTML = `<div class="bindo-card-title">${frasa}</div><div class="bindo-card-body">${keterangan}</div>`;
      container.appendChild(card);
      added++;
    });
    if (added > 0) {
      document.getElementById('bigs-tambah').value = '';
      document.getElementById('bigs-search').value = '';
    }
  }

  /* ------- Singkatan Chat (kategori referensi + auto-seed kamus Inggris) ------- */
  const CHAT_ABBR_CATEGORIES = [
    { title: '📱 Singkatan Chat Umum', items: [
      ['Please', 'Pls / Plz'], ['People', 'Ppl'], ['Because', 'Cuz / Coz'], ['Thanks', 'Thx / Ty'],
      ["You're welcome", 'YW'], ["I don't know", 'IDK'], ['Oh my God', 'OMG'], ['Laughing out loud', 'LOL'],
      ['By the way', 'BTW'], ['As soon as possible', 'ASAP'], ['For your information', 'FYI'],
      ['Good game', 'GG'], ['No problem', 'NP'], ['Be right back', 'BRB'], ['Talk to you later', 'TTYL'],
      ['Got to go', 'GTG / G2G'], ['Just kidding', 'JK'], ['What do you think?', 'WDYT'], ['What you mean?', 'WYM'],
      ['Direct message', 'DM'], ['Private message', 'PM']
    ]},
    { title: '💬 Singkatan Chat Populer', items: [
      ['Never mind', 'NVM'], ['In my opinion', 'IMO'], ['In my humble opinion', 'IMHO'], ['To be honest', 'TBH'],
      ['To be fair', 'TBF'], ['I know, right?', 'IKR'], ['For real', 'FR'], ['Not gonna lie', 'NGL'],
      ['Shaking my head', 'SMH'], ['What are you doing?', 'WYD'], ['Where you at?', 'WYA'], ['How about you?', 'HBU'],
      ['Let me know', 'LMK'], ["I don't care", 'IDC'], ['I love you', 'ILY'], ['I love you so much', 'ILYSM'],
      ['Good morning', 'GM'], ['Good night', 'GN'], ['Best friends forever', 'BFF'], ['On my way', 'OMW'],
      ['Away from keyboard', 'AFK'], ['Right now', 'RN'], ['Too much information', 'TMI'], ['Fear of missing out', 'FOMO'],
      ['Greatest of all time', 'GOAT'], ['Lowkey', 'LWK / Lowkey'], ['Highkey', 'Highkey'], ['Oke/Deal', 'Bet'],
      ['Bohong', 'Cap'], ['Serius/nggak bohong', 'No cap'], ['Mencurigakan', 'Sus'], ['Keren banget', 'Slay'],
      ['Bro/Ya ampun', 'Bruh'], ['Oke', 'Aight'], ['Laughing My Ass Off', 'LMAO'], ['Rolling On the Floor Laughing', 'ROFL'],
      ['Hit Me Up', 'HMU'], ['See You', 'CU / CYA'], ['What The F***', 'WTF']
    ]},
    { title: '🔥 TikTok / X / Discord', items: [
      ['At this point', 'ATP'], ['I just burst out laughing', 'IJBOL'], ['This shit / This stuff', 'TS'],
      ['Just saying', 'JS'], ['For sure', 'FS'], ["Don't worry", 'DW'], ["I don't give a f***", 'IDGAF'],
      ['Hope you know', 'HYK'], ['Put me on (rekomendasiin)', 'PMO'], ['Thank you so much', 'TYSM'],
      ['Oh my Lord', 'OML'], ['I swear to God', 'ISTG'], ["I can't lie", 'ICL'], ['Whatever', 'WTV'],
      ['As far as I know', 'AFAIK'], ['Be for real', 'BFR'], ['So much', 'SM'], ['For real for real', 'FRFR'],
      ['On God', 'ONG'], ['You only live once', 'YOLO']
    ]},
    { title: '❤️ Romantis', items: [
      ['I Love You', 'ILY'], ['I Love You Too', 'ILYT'], ['I Love You More', 'ILYM'], ['I Love You So Much', 'ILYSM'],
      ['I Love You So Bad', 'ILYSB'], ['I Love You So Freaking Much', 'ILYSFM'], ['I Love You Always', 'ILYA'],
      ['I Love You To The Moon And Back', 'ILYTTMAB'], ['Love Of My Life', 'LOML'], ['Love You', 'LY'],
      ['Love You So Much', 'LYSM'], ['Love You More', 'LYM'], ['My Love', 'ML / MLI'], ['Before Anyone Else', 'BAE'],
      ['Baby', 'BB / BBY'], ['Baby Girl', 'BBG'], ['Husband', 'Hubby'], ['Wife', 'Wifey'],
      ['I Hope You Know', 'IHYK'], ['I Hope You Know I Love You So Much', 'IHYKILYSM'], ['I Hope You Know I Miss You', 'IHYKIM'],
      ['I Miss You', 'IMY / IMU'], ['I Miss You So Much', 'IMYSM'], ['I Miss You Too', 'IMYT'], ['Kiss', 'MWAH'],
      ['Hugs and Kisses', 'XOXO / HAK'], ['Kiss On The Lips', 'KOTL'], ['Kiss On The Cheek', 'KOTC'],
      ['Girlfriend', 'GF'], ['Boyfriend', 'BF'], ['Significant Other', 'SO'], ['One True Pairing', 'OTP'],
      ['My Favorite Person', 'MY FP'], ['My Person', 'MYP'], ['Favorite', 'FAV'], ['For Life', '4L'], ['Forever', '4E'],
      ['I Love You', '143'], ['I Love You Too', '1432'], ['I Love You (8 letters, 3 words, 1 meaning)', '831'],
      ['Always and Forever (kode)', '637'], ['Cutie', 'QT'], ['Cutie Pie', 'QTPI'], ['Bub', 'BUB'], ['Bubbles', 'BUBS'],
      ['Honey', 'HUN / HNY'], ['Love', 'LUV'], ['Best Friends For Life', 'BFFL'], ['My Sunshine', 'My Sun'],
      ['My Moon', 'My Moon'], ['Angel', 'Angel'], ['Princess', 'Princess'], ['King', 'King'], ['Queen', 'Queen'],
      ['My Heart', 'MH'], ['My Whole Life', 'MHL'], ['I Want You', 'IWY'], ['I Know What You Mean', 'IKWYM'],
      ["I Know That's Right", 'IKTR'], ['I Love You 3000', 'ILY3000'], ['I Miss You Already', 'IMAA'],
      ['Love You Like A Sister', 'LYLAS'], ['Love You Like A Brother', 'LYLAB'], ['Talk To Me', 'TTM'],
      ['Made Me Smile', 'MMS'], ['My Favorite Girl', 'MFG'], ['My Favorite Boy', 'MFB'], ['Of Course', 'OFC'],
      ['On My Way To You', 'OMW2U'], ['I Love You Very Much', '14344'], ['I Love You (keypad code)', '459'],
      ['At The Moment', 'ATM'], ['How Are You?', 'HRU'], ['Good Night My Love', 'GNML'], ['Good Morning Love', 'GML'], ['Babe', 'BABE']
    ]},
    { title: '🔢 Kode Angka', items: [
      ['I Love You (Mandarin: wǔ èr líng ≈ wǒ ài nǐ)', '520'], ['I Love You', '521'],
      ['I Miss You (versi internet Tiongkok)', '530'], ['Forever', '1314'], ['I Love You Forever', '5201314'],
      ['Bye Bye', '88'], ['Forever / Long-lasting (di beberapa konteks Asia)', '99']
    ]}
  ];

  function renderSingkatanChat() {
    const container = document.getElementById('bigch-container');
    let html = '';
    CHAT_ABBR_CATEGORIES.forEach((cat, ci) => {
      html += `<div class="bindo-card-title" style="margin:${ci === 0 ? '0' : '18px'} 0 8px 0;">${cat.title}</div>`;
      cat.items.forEach(([full, abbr]) => {
        html += `<div class="bindo-card singkatan-row" style="padding:10px 14px;margin-bottom:6px;"><span style="color:#e5e7eb">${full}</span> <span style="color:#64748b">→</span> <b style="color:#8ab4f8">${abbr}</b></div>`;
      });
    });
    container.innerHTML = html;
  }

  function filterSingkatan() {
    const q = document.getElementById('bigch-search').value.trim().toLowerCase();
    const rows = document.querySelectorAll('#bigch-container .singkatan-row');
    const titles = document.querySelectorAll('#bigch-container .bindo-card-title');
    let anyVisible = false;
    rows.forEach(row => {
      const match = q === '' || row.textContent.toLowerCase().includes(q);
      row.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    // sembunyikan judul kategori kalau semua isinya gak match
    let idx = 0;
    CHAT_ABBR_CATEGORIES.forEach((cat, ci) => {
      const catRows = Array.from(rows).slice(idx, idx + cat.items.length);
      const anyInCat = catRows.some(r => !r.classList.contains('hidden'));
      if (titles[ci]) titles[ci].classList.toggle('hidden', !anyInCat);
      idx += cat.items.length;
    });
    document.getElementById('bigch-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function seedKamusFromSingkatan() {
    CHAT_ABBR_CATEGORIES.forEach(cat => {
      cat.items.forEach(([full, abbrRaw]) => {
        abbrRaw.split('/').map(a => a.trim().toLowerCase()).forEach(abbr => {
          if (abbr && abbr !== full.toLowerCase()) {
            bigKamusDict.inggris[abbr] = full;
          }
        });
      });
    });
  }

  /* ===================== MODE: BAHASA JEPANG ===================== */
  const HIRAGANA_GOJUON = [
    ['あ','a'],['い','i'],['う','u'],['え','e'],['お','o'],
    ['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko'],
    ['さ','sa'],['し','shi'],['す','su'],['せ','se'],['そ','so'],
    ['た','ta'],['ち','chi'],['つ','tsu'],['て','te'],['と','to'],
    ['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no'],
    ['は','ha'],['ひ','hi'],['ふ','fu'],['へ','he'],['ほ','ho'],
    ['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo'],
    ['や','ya'],['ゆ','yu'],['よ','yo'],
    ['ら','ra'],['り','ri'],['る','ru'],['れ','re'],['ろ','ro'],
    ['わ','wa'],['を','wo'],['ん','n']
  ];
  const HIRAGANA_DAKUTEN = [
    ['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go'],
    ['ざ','za'],['じ','ji'],['ず','zu'],['ぜ','ze'],['ぞ','zo'],
    ['だ','da'],['ぢ','ji'],['づ','zu'],['で','de'],['ど','do'],
    ['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo'],
    ['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po']
  ];
  const KATAKANA_GOJUON = [
    ['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o'],
    ['カ','ka'],['キ','ki'],['ク','ku'],['ケ','ke'],['コ','ko'],
    ['サ','sa'],['シ','shi'],['ス','su'],['セ','se'],['ソ','so'],
    ['タ','ta'],['チ','chi'],['ツ','tsu'],['テ','te'],['ト','to'],
    ['ナ','na'],['ニ','ni'],['ヌ','nu'],['ネ','ne'],['ノ','no'],
    ['ハ','ha'],['ヒ','hi'],['フ','fu'],['ヘ','he'],['ホ','ho'],
    ['マ','ma'],['ミ','mi'],['ム','mu'],['メ','me'],['モ','mo'],
    ['ヤ','ya'],['ユ','yu'],['ヨ','yo'],
    ['ラ','ra'],['リ','ri'],['ル','ru'],['レ','re'],['ロ','ro'],
    ['ワ','wa'],['ヲ','wo'],['ン','n']
  ];
  const KATAKANA_DAKUTEN = [
    ['ガ','ga'],['ギ','gi'],['グ','gu'],['ゲ','ge'],['ゴ','go'],
    ['ザ','za'],['ジ','ji'],['ズ','zu'],['ゼ','ze'],['ゾ','zo'],
    ['ダ','da'],['ヂ','ji'],['ヅ','zu'],['デ','de'],['ド','do'],
    ['バ','ba'],['ビ','bi'],['ブ','bu'],['ベ','be'],['ボ','bo'],
    ['パ','pa'],['ピ','pi'],['プ','pu'],['ペ','pe'],['ポ','po']
  ];

  const HIRAGANA_YOON = [
    ['きゃ','kya'],['きゅ','kyu'],['きょ','kyo'],
    ['しゃ','sha'],['しゅ','shu'],['しょ','sho'],
    ['ちゃ','cha'],['ちゅ','chu'],['ちょ','cho'],
    ['にゃ','nya'],['にゅ','nyu'],['にょ','nyo'],
    ['ひゃ','hya'],['ひゅ','hyu'],['ひょ','hyo'],
    ['みゃ','mya'],['みゅ','myu'],['みょ','myo'],
    ['りゃ','rya'],['りゅ','ryu'],['りょ','ryo'],
    ['ぎゃ','gya'],['ぎゅ','gyu'],['ぎょ','gyo'],
    ['じゃ','ja'],['じゅ','ju'],['じょ','jo'],
    ['びゃ','bya'],['びゅ','byu'],['びょ','byo'],
    ['ぴゃ','pya'],['ぴゅ','pyu'],['ぴょ','pyo']
  ];
  const KATAKANA_YOON = [
    ['キャ','kya'],['キュ','kyu'],['キョ','kyo'],
    ['シャ','sha'],['シュ','shu'],['ショ','sho'],
    ['チャ','cha'],['チュ','chu'],['チョ','cho'],
    ['ニャ','nya'],['ニュ','nyu'],['ニョ','nyo'],
    ['ヒャ','hya'],['ヒュ','hyu'],['ヒョ','hyo'],
    ['ミャ','mya'],['ミュ','myu'],['ミョ','myo'],
    ['リャ','rya'],['リュ','ryu'],['リョ','ryo'],
    ['ギャ','gya'],['ギュ','gyu'],['ギョ','gyo'],
    ['ジャ','ja'],['ジュ','ju'],['ジョ','jo'],
    ['ビャ','bya'],['ビュ','byu'],['ビョ','byo'],
    ['ピャ','pya'],['ピュ','pyu'],['ピョ','pyo']
  ];

  const KANJI_LIST = [
    ['一','ichi / hitotsu','satu'], ['二','ni / futatsu','dua'], ['三','san / mittsu','tiga'],
    ['四','yon / shi','empat'], ['五','go / itsutsu','lima'], ['六','roku','enam'],
    ['七','nana / shichi','tujuh'], ['八','hachi','delapan'], ['九','kyuu / ku','sembilan'], ['十','juu','sepuluh'],
    ['日','hi / nichi','hari / matahari'], ['月','tsuki / getsu','bulan'], ['年','toshi / nen','tahun'],
    ['人','hito / jin','orang'], ['大','ookii / dai','besar'], ['小','chiisai / shou','kecil'],
    ['中','naka / chuu','tengah'], ['山','yama / san','gunung'], ['川','kawa','sungai'], ['田','ta / den','sawah'],
    ['水','mizu / sui','air'], ['火','hi / ka','api'], ['木','ki / moku','pohon / kayu'], ['金','kane / kin','uang / emas'],
    ['土','tsuchi / do','tanah'], ['上','ue / jou','atas'], ['下','shita / ka','bawah'], ['左','hidari / sa','kiri'],
    ['右','migi / u','kanan'], ['学','mana(bu) / gaku','belajar'], ['校','kou','sekolah'], ['生','i(kiru) / sei','hidup / murid'],
    ['先','saki / sen','sebelum / duluan'], ['今','ima / kon','sekarang'], ['何','nani / nan','apa'],
    ['名','na / mei','nama'], ['国','kuni / koku','negara'], ['時','toki / ji','waktu / jam'],
    ['語','kata(ru) / go','bahasa'], ['気','ki','udara / perasaan']
  ];

  KANJI_LIST.push(
    ['名前','namae','nama'],['友達','tomodachi','teman'],['家族','kazoku','keluarga'],['学校','gakkou','sekolah'],['先生','sensei','guru'],
    ['学生','gakusei','pelajar'],['会社','kaisha','perusahaan'],['仕事','shigoto','pekerjaan'],['電話','denwa','telepon'],['電車','densha','kereta'],
    ['駅前','ekimae','depan stasiun'],['毎日','mainichi','setiap hari'],['今週','konshuu','minggu ini'],['来週','raishuu','minggu depan'],['昨日','kinou','kemarin'],
    ['今日','kyou','hari ini'],['明日','ashita','besok'],['午前','gozen','pagi / sebelum tengah hari'],['午後','gogo','sore / setelah tengah hari'],['時間','jikan','waktu'],
    ['天気','tenki','cuaca'],['食事','shokuji','waktu makan'],['朝食','choushoku','sarapan'],['昼食','chuushoku','makan siang'],['夕食','yuushoku','makan malam'],
    ['買物','kaimono','belanja'],['入口','iriguchi','pintu masuk'],['出口','deguchi','pintu keluar'],['病院','byouin','rumah sakit'],['銀行','ginkou','bank']
  );
  const HIRAGANA_WORDS = [
    ['あさ','asa','pagi'],['ひる','hiru','siang'],['よる','yoru','malam'],['きょう','kyou','hari ini'],['あした','ashita','besok'],['きのう','kinou','kemarin'],['みず','mizu','air'],['おちゃ','ocha','teh'],['ごはん','gohan','nasi / makanan'],['さかな','sakana','ikan'],['にく','niku','daging'],['やさい','yasai','sayur'],['くだもの','kudamono','buah'],['いえ','ie','rumah'],['へや','heya','kamar'],['ともだち','tomodachi','teman'],['かぞく','kazoku','keluarga'],['こども','kodomo','anak'],['せんせい','sensei','guru'],['がくせい','gakusei','pelajar'],['えき','eki','stasiun'],['みせ','mise','toko'],['でんしゃ','densha','kereta'],['くるま','kuruma','mobil'],['じかん','jikan','waktu']
  ];
  const KATAKANA_WORDS = [
    ['コーヒー','koohii','kopi'],['パン','pan','roti'],['テレビ','terebi','televisi'],['ラジオ','rajio','radio'],['カメラ','kamera','kamera'],['ホテル','hoteru','hotel'],['レストラン','resutoran','restoran'],['スーパー','suupaa','supermarket'],['コンビニ','konbini','minimarket'],['バス','basu','bus'],['タクシー','takushii','taksi'],['トイレ','toire','toilet'],['エレベーター','erebeetaa','lift'],['スマートフォン','sumaatofon','ponsel pintar'],['メール','meeru','email'],['ニュース','nyuusu','berita'],['スポーツ','supootsu','olahraga'],['テニス','tenisu','tenis'],['サッカー','sakkaa','sepak bola'],['アニメ','anime','animasi Jepang'],['ゲーム','geemu','permainan'],['チョコレート','chokoreeto','cokelat'],['アイスクリーム','aisukuriimu','es krim'],['シャツ','shatsu','kemeja'],['プレゼント','purezento','hadiah']
  ];
  function renderKanaGrid(containerId, groups, vocabulary = []) {
    const container = document.getElementById(containerId);
    let html = '';
    groups.forEach(g => {
      html += '<div class="kana-group-title">' + g.title + '</div><div class="kana-grid">';
      g.data.forEach(([char, romaji]) => { html += '<div class="kana-cell kana-item"><div class="kana-char">' + char + '</div><div class="kana-romaji">' + romaji + '</div></div>'; });
      html += '</div>';
    });
    if (vocabulary.length) {
      html += '<div class="kana-group-title">Kosakata contoh</div>';
      vocabulary.forEach(([word, reading, meaning]) => { html += '<div class="kanji-row kana-item"><div class="kanji-info"><div style="color:#e5e7eb;font-size:17px;font-weight:700">' + word + '</div><div class="kana-romaji">' + reading + '</div><div class="kanji-meaning">' + meaning + '</div></div></div>'; });
    }
    container.innerHTML = html;
  }


  function renderKanjiList() {
    const container = document.getElementById('bjkj-container');
    container.innerHTML = KANJI_LIST.map(([char, reading, meaning]) =>
      `<div class="kanji-row kanji-item"><div class="kanji-char">${char}</div><div class="kanji-info"><div class="kanji-reading">${reading}</div><div class="kanji-meaning">${meaning}</div></div></div>`
    ).join('');
  }

  function filterKana(type) {
    const q = document.getElementById(type === 'h' ? 'bjh-search' : 'bjk-search').value.trim().toLowerCase();
    const containerId = type === 'h' ? 'bjh-container' : 'bjk-container';
    const emptyId = type === 'h' ? 'bjh-empty' : 'bjk-empty';
    const cells = document.querySelectorAll(`#${containerId} .kana-item`);
    let anyVisible = false;
    cells.forEach(cell => {
      const match = q === '' || cell.textContent.toLowerCase().includes(q);
      cell.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.querySelectorAll(`#${containerId} .kana-group-title`).forEach(t => t.classList.remove('hidden'));
    document.getElementById(emptyId).classList.toggle('hidden', anyVisible || q === '');
  }

  function filterKanji() {
    const q = document.getElementById('bjkj-search').value.trim().toLowerCase();
    const rows = document.querySelectorAll('#bjkj-container .kanji-item');
    let anyVisible = false;
    rows.forEach(row => {
      const match = q === '' || row.textContent.toLowerCase().includes(q);
      row.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bjkj-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  /* ------- Kata Sehari-hari Jepang (Formal & Non-Formal) ------- */
  const JEPANG_SEHARIHARI = [
    { title: '🎩 Formal (丁寧語)', items: [
      ['こんにちは', 'Konnichiwa', 'Halo / Selamat siang'],
      ['おはようございます', 'Ohayou gozaimasu', 'Selamat pagi'],
      ['こんばんは', 'Konbanwa', 'Selamat malam'],
      ['ありがとうございます', 'Arigatou gozaimasu', 'Terima kasih'],
      ['すみません', 'Sumimasen', 'Permisi / maaf'],
      ['お元気ですか', 'Ogenki desu ka', 'Apa kabar?'],
      ['はい', 'Hai', 'Ya'],
      ['いいえ', 'Iie', 'Tidak'],
      ['お願いします', 'Onegaishimasu', 'Tolong / mohon'],
      ['失礼します', 'Shitsurei shimasu', 'Permisi (masuk/keluar ruangan)'],
      ['はじめまして', 'Hajimemashite', 'Salam kenal'],
      ['よろしくお願いします', 'Yoroshiku onegaishimasu', 'Mohon bantuannya'],
      ['お休みなさい', 'Oyasuminasai', 'Selamat tidur'],
      ['さようなら', 'Sayounara', 'Selamat tinggal'],
      ['わかりました', 'Wakarimashita', 'Saya mengerti'],
      ['大丈夫です', 'Daijoubu desu', 'Tidak apa-apa / baik-baik saja'],
      ['お先に失礼します', 'Osaki ni shitsurei shimasu', 'Duluan ya (pamit lebih dulu)'],
      ['申し訳ございません', 'Moushiwake gozaimasen', 'Mohon maaf (sangat formal)'],
      ['いってきます', 'Ittekimasu', 'Saya berangkat (pamit dari rumah)'],
      ['いってらっしゃい', 'Itterasshai', 'Hati-hati di jalan (balasan utk ittekimasu)'],
      ['ただいま', 'Tadaima', 'Saya pulang'],
      ['おかえりなさい', 'Okaerinasai', 'Selamat datang kembali'],
      ['いただきます', 'Itadakimasu', 'Selamat makan (diucapkan sebelum makan)'],
      ['ごちそうさまでした', 'Gochisousama deshita', 'Terima kasih atas makanannya (setelah makan)'],
      ['お疲れ様でした', 'Otsukaresama deshita', 'Terima kasih atas kerja kerasnya'],
      ['かしこまりました', 'Kashikomarimashita', 'Baik, saya mengerti (sangat formal, ke atasan/customer)'],
      ['少々お待ちください', 'Shoushou omachi kudasai', 'Mohon tunggu sebentar'],
      ['どういたしまして', 'Dou itashimashite', 'Sama-sama'],
      ['お邪魔します', 'Ojama shimasu', 'Permisi (saat masuk rumah orang)'],
      ['いくらですか', 'Ikura desu ka', 'Berapa harganya?'],
      ['これは何ですか', 'Kore wa nan desu ka', 'Ini apa?'],
      ['トイレはどこですか', 'Toire wa doko desu ka', 'Di mana toilet?'],
      ['わかりません', 'Wakarimasen', 'Saya tidak mengerti'],
      ['もう一度お願いします', 'Mou ichido onegaishimasu', 'Tolong ulangi sekali lagi'],
      ['ゆっくり話してください', 'Yukkuri hanashite kudasai', 'Tolong bicara pelan-pelan'],
      ['手伝っていただけますか', 'Tetsudatte itadakemasu ka', 'Bisakah Anda membantu saya?'],
      ['お大事に', 'Odaiji ni', 'Semoga cepat sembuh'],
      ['頑張ってください', 'Ganbatte kudasai', 'Semangat ya'],
      ['おめでとうございます', 'Omedetou gozaimasu', 'Selamat'],
      ['お名前は何ですか', 'Onamae wa nan desu ka', 'Siapa nama Anda?'],
      ['どこから来ましたか', 'Doko kara kimashita ka', 'Anda berasal dari mana?'],
      ['何歳ですか', 'Nansai desu ka', 'Berapa umur Anda?'],
      ['お仕事は何ですか', 'Oshigoto wa nan desu ka', 'Pekerjaan Anda apa?'],
      ['何時ですか', 'Nanji desu ka', 'Jam berapa sekarang?'],
      ['今日は何曜日ですか', 'Kyou wa nan youbi desu ka', 'Hari ini hari apa?'],
      ['天気はどうですか', 'Tenki wa dou desu ka', 'Bagaimana cuacanya?'],
      ['何を食べたいですか', 'Nani wo tabetai desu ka', 'Anda mau makan apa?'],
      ['お会計お願いします', 'Okaikei onegaishimasu', 'Tolong bill-nya'],
      ['予約をお願いします', 'Yoyaku wo onegaishimasu', 'Saya mau reservasi'],
      ['駅はどこですか', 'Eki wa doko desu ka', 'Di mana stasiun?'],
      ['タクシーを呼んでください', 'Takushii wo yonde kudasai', 'Tolong panggilkan taksi'],
      ['写真を撮ってもいいですか', 'Shashin wo tottemo ii desu ka', 'Boleh saya foto?'],
      ['気をつけてください', 'Ki wo tsukete kudasai', 'Hati-hati'],
      ['お先にどうぞ', 'Osaki ni douzo', 'Silakan duluan'],
      ['どうぞ', 'Douzo', 'Silakan'],
      ['結構です', 'Kekkou desu', 'Tidak usah, terima kasih (menolak dengan sopan)'],
      ['大丈夫ですか', 'Daijoubu desu ka', 'Apakah Anda baik-baik saja?'],
      ['ご迷惑をおかけしました', 'Gomeiwaku wo okakeshimashita', 'Maaf telah merepotkan'],
      ['いらっしゃいませ', 'Irasshaimase', 'Selamat datang (kepada pelanggan)'],
      ['承知しました', 'Shouchi shimashita', 'Baik, saya mengerti'],
      ['失礼いたしました', 'Shitsurei itashimashita', 'Mohon maaf atas kekeliruan'],
      ['恐れ入ります', 'Osoreirimasu', 'Permisi / maaf merepotkan (sopan)'],
      ['ご確認ください', 'Gokakunin kudasai', 'Mohon periksa'],
      ['少々お待ちいただけますか', 'Shoushou omachi itadakemasu ka', 'Bisakah menunggu sebentar?'],
      ['お待たせしました', 'Omatase shimashita', 'Maaf telah membuat Anda menunggu'],
      ['こちらをください', 'Kochira wo kudasai', 'Tolong yang ini'],
      ['お水をお願いします', 'Omizu wo onegaishimasu', 'Tolong air putih'],
      ['おすすめは何ですか', 'Osusume wa nan desu ka', 'Apa rekomendasinya?'],
      ['領収書をお願いします', 'Ryoushuusho wo onegaishimasu', 'Tolong tanda terimanya'],
      ['手伝いましょうか', 'Tetsudaimashou ka', 'Bolehkah saya membantu?'],
      ['もう一度言っていただけますか', 'Mou ichido itte itadakemasu ka', 'Bisakah Anda mengulanginya sekali lagi?'],
      ['こちらへどうぞ', 'Kochira e douzo', 'Silakan ke sini'],
      ['お待ちください', 'Omachi kudasai', 'Mohon tunggu'],
      ['お会いできてうれしいです', 'Oai dekite ureshii desu', 'Senang bertemu dengan Anda'],
      ['またお越しください', 'Mata okoshi kudasai', 'Silakan datang kembali'],
      ['お手数をおかけします', 'Otesuu wo okake shimasu', 'Maaf merepotkan'],
      ['お気をつけてお帰りください', 'Oki wo tsukete okaeri kudasai', 'Hati-hati dalam perjalanan pulang'],
      ['よろしくお願いいたします', 'Yoroshiku onegai itashimasu', 'Mohon bantuannya (sangat sopan)'],
      ['お世話になりました', 'Osewa ni narimashita', 'Terima kasih atas bantuannya selama ini']
    ]},
    { title: '😎 Non-Formal (タメ口)', items: [
      ['おはよう', 'Ohayou', 'Pagi (versi santai)'],
      ['ありがとう', 'Arigatou', 'Makasih'],
      ['ごめん', 'Gomen', 'Maaf (santai)'],
      ['うん', 'Un', 'Iya (santai)'],
      ['ううん', 'Uun', 'Enggak (santai)'],
      ['じゃあね', 'Jaa ne', 'Dadah / sampai nanti'],
      ['またね', 'Mata ne', 'Sampai ketemu lagi'],
      ['元気？', 'Genki?', 'Apa kabar? (santai)'],
      ['わかった', 'Wakatta', 'Ngerti / paham (santai)'],
      ['だいじょうぶ', 'Daijoubu', 'Gapapa (santai)'],
      ['なに？', 'Nani?', 'Apa?'],
      ['すごい', 'Sugoi', 'Keren / hebat'],
      ['やばい', 'Yabai', 'Gila / parah (bisa positif/negatif)'],
      ['マジで？', 'Maji de?', 'Serius?'],
      ['ちょっと待って', 'Chotto matte', 'Tunggu sebentar'],
      ['めっちゃ', 'Meccha', 'Banget / super (kansai-ben, umum dipakai)'],
      ['行こう', 'Ikou', 'Ayo pergi'],
      ['食べよう', 'Tabeyou', 'Ayo makan'],
      ['いってくる', 'Itte kuru', 'Berangkat dulu ya (santai)'],
      ['ただいまー', 'Tadaima~', 'Aku pulang (santai)'],
      ['いただきまーす', 'Itadakimasu~', 'Makan yuk (santai)'],
      ['お疲れ', 'Otsukare', 'Kerja bagus / cape ya (santai)'],
      ['おっけー', 'Okke', 'Oke'],
      ['なるほど', 'Naruhodo', 'Oh gitu ya / begitu rupanya'],
      ['まじ？', 'Maji?', 'Serius?'],
      ['うそ！', 'Uso!', 'Bohong! / masa sih!'],
      ['がんばれ！', 'Ganbare!', 'Semangat!'],
      ['おめでとう', 'Omedetou', 'Selamat (santai)'],
      ['どうしたの？', 'Doushita no?', 'Kenapa? / ada apa?'],
      ['なんで？', 'Nande?', 'Kenapa?'],
      ['ほんとに？', 'Honto ni?', 'Beneran?'],
      ['やった！', 'Yatta!', 'Yes! / berhasil!'],
      ['つかれた', 'Tsukareta', 'Capek'],
      ['おなかすいた', 'Onaka suita', 'Lapar'],
      ['のどかわいた', 'Nodo kawaita', 'Haus'],
      ['ねむい', 'Nemui', 'Ngantuk'],
      ['たのしい', 'Tanoshii', 'Seru / senang'],
      ['こわい', 'Kowai', 'Takut / serem'],
      ['かわいい', 'Kawaii', 'Lucu / imut'],
      ['かっこいい', 'Kakkoii', 'Keren'],
      ['名前なに？', 'Namae nani?', 'Namanya siapa?'],
      ['どこ出身？', 'Doko shusshin?', 'Asal dari mana?'],
      ['何歳？', 'Nansai?', 'Umur berapa?'],
      ['今何時？', 'Ima nanji?', 'Sekarang jam berapa?'],
      ['何食べたい？', 'Nani tabetai?', 'Mau makan apa?'],
      ['一緒に行こう', 'Issho ni ikou', 'Ayo pergi bareng'],
      ['待って！', 'Matte!', 'Tunggu!'],
      ['早く！', 'Hayaku!', 'Cepetan!'],
      ['気をつけて', 'Ki wo tsukete', 'Hati-hati (santai)'],
      ['いいよ', 'Ii yo', 'Boleh / oke'],
      ['だめ', 'Dame', 'Gak boleh'],
      ['わかんない', 'Wakannai', 'Gak ngerti (sangat santai)'],
      ['しらない', 'Shiranai', 'Gak tau'],
      ['どうしよう', 'Doushiyou', 'Gimana ya / harus gimana nih'],
      ['ウケる', 'Ukeru', 'Lucu banget / ngakak'],
      ['キモい', 'Kimoi', 'Jijik / geli'],
      ['ダサい', 'Dasai', 'Norak / kampungan'],
      ['イケメン', 'Ikemen', 'Cowok ganteng'],
      ['今なにしてる？', 'Ima nani shiteru?', 'Lagi ngapain?'],
      ['今どこ？', 'Ima doko?', 'Sekarang di mana?'],
      ['あとでね', 'Atode ne', 'Nanti ya'],
      ['また明日', 'Mata ashita', 'Sampai besok'],
      ['いいね！', 'Ii ne!', 'Bagus juga!'],
      ['ちょっといい？', 'Chotto ii?', 'Boleh sebentar?'],
      ['気にしないで', 'Ki ni shinaide', 'Jangan dipikirkan'],
      ['なんとかなるよ', 'Nantoka naru yo', 'Nanti juga ada jalan'],
      ['お腹いっぱい', 'Onaka ippai', 'Kenyang'],
      ['もう帰るね', 'Mou kaeru ne', 'Aku pulang dulu ya'],
      ['手伝って', 'Tetsudatte', 'Bantuin dong'],
      ['これ好き', 'Kore suki', 'Aku suka ini'],
      ['どっちがいい？', 'Docchi ga ii?', 'Kamu pilih yang mana?'],
      ['それいいね', 'Sore ii ne', 'Itu bagus ya'],
      ['知らなかった', 'Shiranakatta', 'Aku tidak tahu itu'],
      ['一緒に来る？', 'Issho ni kuru?', 'Mau ikut bareng?'],
      ['先に行ってて', 'Saki ni ittete', 'Pergi duluan ya'],
      ['あとで連絡する', 'Atode renraku suru', 'Nanti aku kabari'],
      ['ちょっと疲れた', 'Chotto tsukareta', 'Agak capek'],
      ['また今度ね', 'Mata kondo ne', 'Lain kali ya'],
      ['美人', 'Bijin', 'Cewek cantik']
    ]}
  ];

  function renderSeharihari() {
    const container = document.getElementById('bjsh-container');
    let html = '';
    JEPANG_SEHARIHARI.forEach((cat, ci) => {
      html += `<div class="kana-group-title" style="margin-top:${ci === 0 ? '0' : '18px'}">${cat.title}</div>`;
      cat.items.forEach(([jp, romaji, arti]) => {
        html += `<div class="kanji-row seharihari-item"><div class="kanji-info"><div style="color:#e5e7eb;font-size:15px">${jp}</div><div class="kanji-reading">${romaji}</div><div class="kanji-meaning">${arti}</div></div></div>`;
      });
    });
    container.innerHTML = html;
  }

  function filterSeharihari() {
    const q = document.getElementById('bjsh-search').value.trim().toLowerCase();
    const rows = document.querySelectorAll('#bjsh-container .seharihari-item');
    const titles = document.querySelectorAll('#bjsh-container .kana-group-title');
    let anyVisible = false;
    rows.forEach(row => {
      const match = q === '' || row.textContent.toLowerCase().includes(q);
      row.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    let idx = 0;
    JEPANG_SEHARIHARI.forEach((cat, ci) => {
      const catRows = Array.from(rows).slice(idx, idx + cat.items.length);
      const anyInCat = catRows.some(r => !r.classList.contains('hidden'));
      if (titles[ci]) titles[ci].classList.toggle('hidden', !anyInCat);
      idx += cat.items.length;
    });
    document.getElementById('bjsh-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function seedKamusJepang() {
    JEPANG_SEHARIHARI.forEach(cat => {
      cat.items.forEach(([jp, romaji, arti]) => {
        // arti bisa punya beberapa alternatif dipisah " / ", ambil yang pertama sebagai key utama
        const artiKey = arti.split('(')[0].split('/')[0].trim().toLowerCase();
        if (artiKey) bigKamusDict.jepang[artiKey] = `${jp} (${romaji})`;
      });
    });
  }

