/* CRTXMath — Mesin kamus & terjemahan */
  /* ===================== MODE: KAMUS & TRANSLATE MANDIRI ===================== */
  const SEED_KAMUS_DATA = {
    indonesia: {
      "hello": "halo", "hi": "hai", "good morning": "selamat pagi", "good afternoon": "selamat siang",
      "good evening": "selamat sore", "good night": "selamat malam", "how are you": "apa kabar",
      "i am fine": "saya baik-baik saja", "thank you": "terima kasih", "you are welcome": "sama-sama",
      "please": "tolong / silakan", "sorry": "maaf", "excuse me": "permisi", "goodbye": "selamat tinggal",
      "see you later": "sampai jumpa lagi", "yes": "ya", "no": "tidak", "maybe": "mungkin",
      "what is your name": "siapa nama kamu", "my name is": "nama saya adalah", "nice to meet you": "senang bertemu denganmu",
      "where are you from": "dari mana asalmu", "i love you": "aku mencintaimu", "friend": "teman",
      "family": "keluarga", "school": "sekolah", "teacher": "guru", "student": "siswa / murid",
      "book": "buku", "pen": "pulpen", "pencil": "pensil", "computer": "komputer", "phone": "ponsel / hp",
      "water": "air", "food": "makanan", "coffee": "kopi", "tea": "teh", "bread": "roti",
      "rice": "nasi", "eat": "makan", "drink": "minum", "sleep": "tidur", "study": "belajar",
      "work": "bekerja", "go": "pergi", "come": "datang", "buy": "membeli", "sell": "menjual",
      "money": "uang", "price": "harga", "market": "pasar", "hospital": "rumah sakit",
      "house": "rumah", "car": "mobil", "motorcycle": "sepeda motor", "bicycle": "sepeda",
      "road": "jalan", "city": "kota", "country": "negara", "world": "dunia", "sun": "matahari",
      "moon": "bulan", "star": "bintang", "sky": "langit", "earth": "bumi", "galaxy": "galaksi",
      "space": "antariksa", "universe": "alam semesta", "planet": "planet", "math": "matematika",
      "science": "sains / ipa", "history": "sejarah", "language": "bahasa", "question": "pertanyaan",
      "answer": "jawaban", "problem": "masalah", "solution": "solusi", "help": "bantuan",
      "happy": "senang / bahagia", "sad": "sedih", "angry": "marah", "tired": "lelah",
      "beautiful": "cantik / indah", "smart": "pintar / cerdas", "big": "besar", "small": "kecil",
      "fast": "cepat", "slow": "lambat", "good": "bagus / baik", "bad": "buruk",
      "new": "baru", "old": "tua / lama", "today": "hari ini", "tomorrow": "besok",
      "yesterday": "kemarin", "now": "sekarang", "always": "selalu", "never": "tidak pernah"
    },
    inggris: {
      "idk": "I don't know (Aku tidak tahu)",
      "tbh": "To be honest (Sejujurnya)",
      "imo": "In my opinion (Menurut pendapatku)",
      "imho": "In my humble opinion (Menurut hemat saya)",
      "btw": "By the way (Ngomong-ngomong)",
      "brb": "Be right back (Segera kembali)",
      "fr": "For real (Beneran / Sungguh)",
      "no cap": "No lie / For real (Gak bohong / Beneran)",
      "cap": "Lie / Fake (Bohong)",
      "rizz": "Charisma / Charm (Pesona memikat)",
      "sus": "Suspicious (Mencurigakan)",
      "ikr": "I know, right? (Iya kan? Aku tahu kok)",
      "smh": "Shaking my head (Geleng-geleng kepala)",
      "ttyl": "Talk to you later (Nanti kita ngobrol lagi)",
      "fomo": "Fear of missing out (Takut ketinggalan tren)",
      "goat": "Greatest of all time (Terbaik sepanjang masa)",
      "pov": "Point of view (Sudut pandang)",
      "diy": "Do it yourself (Bikin sendiri)",
      "faq": "Frequently asked questions (Pertanyaan sering diajukan)",
      "asap": "As soon as possible (Secepat mungkin)",
      "omg": "Oh my god (Ya ampun)",
      "lol": "Laugh out loud (Tertawa terbahak-bahak)",
      "lmao": "Laughing my a** off (Tertawa ngakak)",
      "rofl": "Rolling on the floor laughing (Tertawa guling-guling)",
      "gg": "Good game (Permainan bagus)",
      "afk": "Away from keyboard (Sedang tidak di depan layar)",
      "np": "No problem (Tidak masalah / Sama-sama)",
      "yw": "You are welcome (Sama-sama)",
      "glhf": "Good luck, have fun (Semoga beruntung dan selamat bermain)",
      "dm": "Direct message (Pesan pribadi)",
      "pm": "Private message (Pesan privat)",
      "eta": "Estimated time of arrival (Perkiraan waktu tiba)",
      "wfh": "Work from home (Kerja dari rumah)",
      "rn": "Right now (Saat ini juga)",
      "hmu": "Hit me up (Hubungi aku ya)",
      "tldr": "Too long, didn't read (Terlalu panjang, ringkasannya)",
      "irl": "In real life (Di kehidupan nyata)",
      "npc": "Non-player character (Orang yang kaku / pasif)",
      "simp": "Overly devoted person (Orang yang terlalu bucin)",
      "bussin": "Extremely delicious / good (Enak banget / Mantap)",
      "slay": "Did an amazing job (Keren banget / Sukses besar)",
      "flex": "Show off (Pamer)",
      "ghosting": "Suddenly cutting off contact (Menghilang tanpa kabar)",
      "spill the tea": "Share the gossip (Bocorin rahasianya / Ceritain infonya)",
      "bet": "Agreed / Yes (Setuju / Siap)",
      "lit": "Exciting / Amazing (Keren banget / Asik parah)"
    },
    jepang: {
      "arigatou": "ありがとう (Terima kasih - santai)",
      "arigatou gozaimasu": "ありがとうございます (Terima kasih banyak - formal)",
      "konnichiwa": "こんにちは (Halo / Selamat siang)",
      "ohayou": "おはよう (Selamat pagi - santai)",
      "ohayou gozaimasu": "おはようございます (Selamat pagi - formal)",
      "konbanwa": "こんばんは (Selamat malam)",
      "oyasumi": "おやすみ (Selamat tidur - santai)",
      "oyasuminasai": "おやすみなさい (Selamat istirahat / tidur - formal)",
      "sayonara": "さようなら (Selamat tinggal)",
      "mata ne": "またね (Sampai jumpa lagi)",
      "gomen": "ごめん (Maaf - santai)",
      "gomennasai": "ごめんなさい (Mohon maaf)",
      "sumimasen": "すみません (Permisi / Maaf)",
      "hai": "はい (Ya / Benar)",
      "iie": "いいえ (Tidak / Bukan)",
      "daijoubu": "大丈夫 / だいじょうぶ (Tidak apa-apa / Aman)",
      "o-genki desu ka": "お元気ですか (Apa kabar?)",
      "genki desu": "元気です (Kabar baik / Sehat)",
      "watashi": "私 / わたし (Saya)",
      "anata": "あなた (Kamu / Anda)",
      "tomodachi": "友達 / ともだち (Teman)",
      "sensei": "先生 / せんせい (Guru / Pengajar)",
      "nihon": "日本 / にほん (Jepang)",
      "nihongo": "日本語 / にほんご (Bahasa Jepang)",
      "mizu": "水 / みず (Air)",
      "taberu": "食べる / たべる (Makan)",
      "nomu": "飲む / のむ (Minum)",
      "iku": "行く / いく (Pergi)",
      "kuru": "来る / くる (Datang)",
      "hon": "本 / ほん (Buku)",
      "kuruma": "車 / くるま (Mobil)",
      "ie": "家 / いえ (Rumah)",
      "suki": "好き / すき (Suka)",
      "daisuki": "大好き / だいすき (Sangat suka / Cinta)",
      "kawaii": "かわいい (Lucu / Imut)",
      "sugoi": "すごい (Luar biasa / Hebat)",
      "kakkoii": "かっこいい (Keren)",
      "oishii": "おいしい (Enak / Lezat)",
      "ganbatte": "頑張って / がんばって (Semangat ya!)"
    },
    rusia: {
      "privet": "Привет [Privet] (Halo / Hai - informal)",
      "zdravstvuyte": "Здравствуйте [Zdravstvuyte] (Halo - formal)",
      "dobroe utro": "Доброе утро [Dobroye utro] (Selamat pagi)",
      "dobryy den": "Добрый день [Dobryy den'] (Selamat siang)",
      "dobryy vecher": "Добрый вечер [Dobryy vecher] (Selamat malam)",
      "spasibo": "Спасибо [Spasibo] (Terima kasih)",
      "bolshoe spasibo": "Большое спасибо [Bol'shoye spasibo] (Terima kasih banyak)",
      "pozhaluysta": "Пожалуйста [Pozhaluysta] (Sama-sama / Tolong)",
      "da": "Да [Da] (Ya)",
      "net": "Нет [Net] (Tidak)",
      "izvinite": "Извините [Izvinite] (Maaf / Permisi)",
      "dosvidaniya": "До свидания [Do svidaniya] (Selamat tinggal)",
      "poka": "Пока [Poka] (Sampai jumpa - santai)",
      "kak dela": "Как дела? [Kak dela?] (Apa kabar?)",
      "horosho": "Хорошо [Khorosho] (Baik / Bagus)",
      "ploho": "Плохо [Plokho] (Buruk)",
      "ya tebya lyublyu": "Я тебя люблю [Ya tebya lyublyu] (Aku mencintaimu)",
      "drug": "Друг [Drug] (Teman laki-laki)",
      "podruga": "Подруга [Podruga] (Teman perempuan)",
      "mir": "Мир [Mir] (Dunia / Perdamaian)",
      "kosmos": "Космос [Kosmos] (Luar angkasa / Kosmos)",
      "zemlya": "Земля [Zemlya] (Bumi)",
      "voda": "Вода [Voda] (Air)",
      "dom": "Дом [Dom] (Rumah)",
      "kniga": "Книга [Kniga] (Buku)",
      "horoshego dnya": "Хорошего дня [Khoroshego dnya] (Semoga harimu menyenangkan)"
    },
    china: {
      "ni hao": "你好 [Nǐ hǎo] (Halo / Apa kabar)",
      "nin hao": "您好 [Nín hǎo] (Halo - sopan/formal)",
      "zao shang hao": "早上好 [Zǎoshang hǎo] (Selamat pagi)",
      "xia wu hao": "下午好 [Xiàwǔ hǎo] (Selamat siang/sore)",
      "wan shang hao": "晚上好 [Wǎnshang hǎo] (Selamat malam)",
      "wan an": "晚安 [Wǎn'ān] (Selamat tidur)",
      "xie xie": "谢谢 [Xièxie] (Terima kasih)",
      "bu ke qi": "不客气 [Bù kèqì] (Sama-sama)",
      "dui bu qi": "对不起 [Duìbuqǐ] (Mohon maaf)",
      "mei guan xi": "没关系 [Méi guānxi] (Tidak apa-apa)",
      "zai jian": "再见 [Zàijiàn] (Sampai jumpa lagi)",
      "shi": "是 [Shì] (Ya / Benar)",
      "bu shi": "不是 [Bù shì] (Bukan / Tidak)",
      "wo ai ni": "我爱你 [Wǒ ài nǐ] (Aku mencintaimu)",
      "peng you": "朋友 [Péngyǒu] (Teman)",
      "lao shi": "老师 [Lǎoshī] (Guru)",
      "xue sheng": "学生 [Xuéshēng] (Siswa / Murid)",
      "jia": "家 [Jiā] (Rumah / Keluarga)",
      "shui": "水 [Shuǐ] (Air)",
      "cha": "茶 [Chá] (Teh)",
      "fan": "饭 [Fàn] (Nasi / Makanan)",
      "shu": "书 [Shū] (Buku)",
      "che": "车 [Chē] (Mobil / Kendaraan)",
      "qian": "钱 [Qián] (Uang)",
      "tian kong": "天空 [Tiānkōng] (Langit)",
      "tai yang": "太阳 [Tàiyáng] (Matahari)",
      "yue liang": "月亮 [Yuèliang] (Bulan)",
      "di qiu": "地球 [Dìqiú] (Bumi)",
      "yu zhou": "宇宙 [Yǔzhòu] (Alam semesta / Kosmos)",
      "jia you": "加油 [Jiāyóu] (Semangat!)"
    }
  };

  let activeKamusDatabase = { indonesia: {}, inggris: {}, jepang: {}, rusia: {}, china: {} };

  function initKamusEngine() {
    for (const lang of ['indonesia', 'inggris', 'jepang', 'rusia', 'china']) {
      activeKamusDatabase[lang] = {};
      const seedObj = SEED_KAMUS_DATA[lang] || {};
      for (const [rawK, rawV] of Object.entries(seedObj)) {
        const normKey = rawK.trim().toLowerCase();
        if (normKey && !activeKamusDatabase[lang].hasOwnProperty(normKey)) {
          activeKamusDatabase[lang][normKey] = String(rawV).trim();
        }
      }
    }
    renderKamusDatabaseView();
  }

  function onKamusLangChange() {
    const langSelect = document.getElementById('kamus-lang-select');
    if (!langSelect) return;
    const lang = langSelect.value;
    const input = document.getElementById('kamus-input-text');
    if (input) {
      if (lang === 'indonesia') input.placeholder = 'Ketik teks bahasa Inggris (misal: hello how are you, friend, good morning)...';
      else if (lang === 'inggris') input.placeholder = 'Ketik singkatan atau slang chat (misal: idk tbh i gotta go fr rn)...';
      else if (lang === 'jepang') input.placeholder = 'Ketik romaji atau kata Jepang (misal: konnichiwa arigatou daisuki tomodachi)...';
      else if (lang === 'rusia') input.placeholder = 'Ketik kata transliterasi Rusia (misal: privet spasibo horosho da)...';
      else if (lang === 'china') input.placeholder = 'Ketik pinyin atau kata Mandarin (misal: ni hao xie xie zai jian)...';
    }
  }

  function executeTranslate() {
    const langSelect = document.getElementById('kamus-lang-select');
    const inputEl = document.getElementById('kamus-input-text');
    const resultBox = document.getElementById('kamus-translate-result');
    if (!langSelect || !inputEl || !resultBox) return;

    const lang = langSelect.value;
    const rawText = inputEl.value.trim();
    resultBox.classList.add('show');

    if (!rawText) {
      resultBox.innerHTML = '<div class="result-error">Silakan masukkan teks atau frasa yang ingin diterjemahkan.</div>';
      return;
    }

    const dict = activeKamusDatabase[lang] || {};
    const tokens = rawText.match(/\b[\w'-]+\b|[^\w\s]|\s+/g) || [rawText];
    let outputHtml = '';
    let matchCount = 0;
    let i = 0;

    while (i < tokens.length) {
      let matched = false;
      for (let lookahead = Math.min(tokens.length - i, 8); lookahead >= 1; lookahead--) {
        const phraseTokens = tokens.slice(i, i + lookahead);
        const phraseClean = phraseTokens.join('').trim().toLowerCase().replace(/\s+/g, ' ');
        if (dict.hasOwnProperty(phraseClean)) {
          outputHtml += `<span class="kamus-match" title="Asli: ${phraseTokens.join('')}">${dict[phraseClean]}</span>`;
          i += lookahead;
          matched = true;
          matchCount++;
          break;
        }
      }
      if (!matched) {
        const tok = tokens[i];
        if (/^\s+$/.test(tok)) {
          outputHtml += tok;
        } else {
          outputHtml += `<span class="kamus-nomatch">${tok}</span>`;
        }
        i++;
      }
    }

    const langNames = {
      indonesia: 'Indonesia', inggris: 'Inggris (Chat & Slang)', jepang: 'Jepang', rusia: 'Rusia', china: 'China'
    };

    resultBox.innerHTML = `
      <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">
        Bahasa Tujuan: <b style="color:var(--accent-blue);">${langNames[lang] || lang}</b> • 
        Terjemahan: <b style="color:#4ade80;">${matchCount} frasa cocok</b> (kata abu-abu belum terdaftar).
      </div>
      <div style="font-size:15px;line-height:1.7;color:#f8fafc;padding:6px 0;">${outputHtml}</div>
    `;

    addHistory(`Translate (${langNames[lang]})`, `${rawText.slice(0, 20)}... ➔ ${matchCount} cocok`, 'Kamus & Translate');
  }

  function renderKamusDatabaseView() {
    const langFilter = document.getElementById('kamus-db-lang-filter')?.value || 'all';
    const searchQuery = (document.getElementById('kamus-db-search')?.value || '').trim().toLowerCase();
    const listEl = document.getElementById('kamus-db-list');
    const summaryEl = document.getElementById('kamus-db-summary');
    if (!listEl) return;

    const langs = langFilter === 'all' ? ['indonesia', 'inggris', 'jepang', 'rusia', 'china'] : [langFilter];
    let totalEntries = 0;
    let itemsHtml = '';

    const langBadges = {
      indonesia: '🇮🇩 ID', inggris: '🇬🇧 EN', jepang: '🇯🇵 JP', rusia: '🇷🇺 RU', china: '🇨🇳 ZH'
    };

    langs.forEach(l => {
      const d = activeKamusDatabase[l] || {};
      const sortedKeys = Object.keys(d).sort();
      sortedKeys.forEach(k => {
        const val = d[k];
        if (!searchQuery || k.includes(searchQuery) || val.toLowerCase().includes(searchQuery)) {
          totalEntries++;
          itemsHtml += `
            <span class="kamus-tag">
              <span style="font-size:10px;padding:1px 4px;border-radius:4px;background:rgba(138,180,248,0.15);color:var(--accent-blue);">${langBadges[l]}</span>
              <b>${k}</b> = ${val}
              <button class="kamus-tag-del" onclick="deleteCustomKamusEntry('${l}', '${k.replace(/'/g, "\\'")}')" title="Hapus kosakata">×</button>
            </span>
          `;
        }
      });
    });

    if (summaryEl) {
      summaryEl.textContent = `Ditemukan ${totalEntries} kosakata unik terdaftar (100% bebas duplikasi).`;
    }

    if (totalEntries === 0) {
      listEl.innerHTML = '<div style="color:#64748b;font-size:13px;padding:14px 0;text-align:center;">Tidak ada kosakata yang cocok.</div>';
    } else {
      listEl.innerHTML = itemsHtml;
    }
  }

  function deleteCustomKamusEntry(lang, key) {
    if (activeKamusDatabase[lang] && activeKamusDatabase[lang].hasOwnProperty(key)) {
      delete activeKamusDatabase[lang][key];
      persistUserDictionaries();
      renderKamusDatabaseView();
    }
  }

  function handleAddCustomKamus() {
    const lang = document.getElementById('kamus-add-lang').value;
    const inputEl = document.getElementById('kamus-add-input');
    const rawInput = (inputEl ? inputEl.value : '').trim();
    const statusBox = document.getElementById('kamus-add-status');
    statusBox.classList.add('show');

    if (!rawInput) {
      statusBox.innerHTML = '<div class="result-error">Masukkan pasangan kosakata terlebih dahulu. Contoh: galaxy = galaksi, star = bintang</div>';
      return;
    }

    const pairs = rawInput.split(',');
    let addedCount = 0;
    let duplicateCount = 0;
    const dupeList = [];

    if (!activeKamusDatabase[lang]) activeKamusDatabase[lang] = {};

    pairs.forEach(p => {
      const parts = p.split('=');
      if (parts.length >= 2) {
        const k = parts[0].trim().toLowerCase();
        const v = parts.slice(1).join('=').trim();
        if (k && v) {
          if (activeKamusDatabase[lang].hasOwnProperty(k)) {
            duplicateCount++;
            dupeList.push(k);
          } else {
            activeKamusDatabase[lang][k] = v;
            addedCount++;
          }
        }
      }
    });

    let msg = '';
    if (addedCount > 0) {
      msg += `<div style="color:#4ade80;font-weight:600;">Berhasil mendaftarkan ${addedCount} kosakata baru ke kamus!</div>`;
      if (inputEl) inputEl.value = '';
    }
    if (duplicateCount > 0) {
      msg += `<div style="color:#facc15;font-size:12.5px;margin-top:4px;">⚠️ ${duplicateCount} kata sudah ada sebelumnya dan diabaikan (anti-duplikasi): <i>${dupeList.join(', ')}</i></div>`;
    }
    if (addedCount === 0 && duplicateCount === 0) {
      msg = '<div class="result-error">Format tidak sesuai. Gunakan format: kata = arti, pisahkan dengan tanda koma.</div>';
    }

    statusBox.innerHTML = msg;
    if(addedCount>0)persistUserDictionaries();
    renderKamusDatabaseView();
  }

