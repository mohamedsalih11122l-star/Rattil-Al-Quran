const surahs = [
  ["الفاتحة",7],["البقرة",286],["آل عمران",200],["النساء",176],["المائدة",120],["الأنعام",165],["الأعراف",206],
  ["الأنفال",75],["التوبة",129],["يونس",109],["هود",123],["يوسف",111],["الرعد",43],["إبراهيم",52],["الحجر",99],
  ["النحل",128],["الإسراء",111],["الكهف",110],["مريم",98],["طه",135],["الأنبياء",112],["الحج",78],["المؤمنون",118],
  ["النور",64],["الفرقان",77],["الشعراء",227],["النمل",93],["القصص",88],["العنكبوت",69],["الروم",60],["لقمان",34],
  ["السجدة",30],["الأحزاب",73],["سبأ",54],["فاطر",45],["يس",83],["الصافات",182],["ص",88],["الزمر",75],["غافر",85],
  ["فصلت",54],["الشورى",53],["الزخرف",89],["الدخان",59],["الجاثية",37],["الأحقاف",35],["محمد",38],["الفتح",29],
  ["الحجرات",18],["ق",45],["الذاريات",60],["الطور",49],["النجم",62],["القمر",55],["الرحمن",78],["الواقعة",96],
  ["الحديد",29],["المجادلة",22],["الحشر",24],["الممتحنة",13],["الصف",14],["الجمعة",11],["المنافقون",11],["التغابن",18],
  ["الطلاق",12],["التحريم",12],["الملك",30],["القلم",52],["الحاقة",52],["المعارج",44],["نوح",28],["الجن",28],
  ["المزمل",20],["المدثر",56],["القيامة",40],["الإنسان",31],["المرسلات",50],["النبأ",40],["النازعات",46],
  ["عبس",42],["التكوير",29],["الانفطار",19],["المطففين",36],["الانشقاق",25],["البروج",22],["الطارق",17],
  ["الأعلى",19],["الغاشية",26],["الفجر",30],["البلد",20],["الشمس",15],["الليل",21],["الضحى",11],["الشرح",8],
  ["التين",8],["العلق",19],["القدر",5],["البينة",8],["الزلزلة",8],["العاديات",11],["القارعة",11],["التكاثر",8],
  ["العصر",3],["الهمزة",9],["الفيل",5],["قريش",4],["الماعون",7],["الكوثر",3],["الكافرون",6],["النصر",3],
  ["المسد",5],["الإخلاص",4],["الفلق",5],["الناس",6]
];

const hadiths = [
  {book:"bukhari", source:"صحيح البخاري", text:"إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.", extra:"حديث رقم 1"},
  {book:"muslim", source:"صحيح مسلم", text:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ.", extra:"حديث رقم 47"},
  {book:"nawawi", source:"الأربعون النووية", text:"الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِم.", extra:"الحديث السابع"},
  {book:"bukhari", source:"صحيح البخاري", text:"المُسْلِمُ مَنْ سَلِمَ المُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ.", extra:"حديث رقم 10"},
  {book:"muslim", source:"صحيح مسلم", text:"لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.", extra:"حديث رقم 45"},
  {book:"nawawi", source:"الأربعون النووية", text:"مَنْ سَنَّ فِي الْإِسْلَامِ سُنَّةً حَسَنَةً فَلَهُ أَجْرُهَا وَأَجْرُ مَنْ عَمِلَ بِهَا.", extra:"الحديث الثاني عشر"},
  {book:"bukhari", narrator:"aisha", source:"صحيح البخاري - رواية عائشة", text:"كَانَ أَحَبَّ الدِّينِ إِلَيْهِ مَا دَاوَمَ عَلَيْهِ صَاحِبُهُ.", extra:"رواية أم المؤمنين عائشة رضي الله عنها"},
  {book:"muslim", narrator:"aisha", source:"صحيح مسلم - رواية عائشة", text:"اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا، فَإِنَّمَا هُنَّ عَوَانٌ عِنْدَكُمْ.", extra:"رواية أم المؤمنين عائشة رضي الله عنها"},
  {book:"bukhari", narrator:"umar", source:"صحيح البخاري - رواية عمر", text:"إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.", extra:"رواية عمر بن الخطاب رضي الله عنه"},
  {book:"tirmidhi", narrator:"umar", source:"جامع الترمذي - رواية عمر", text:"لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ.", extra:"رواية عمر بن الخطاب رضي الله عنه"},
  {book:"muslim", narrator:"ali", source:"صحيح مسلم - رواية علي", text:"مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ.", extra:"رواية علي بن أبي طالب رضي الله عنه"},
  {book:"muslim", narrator:"abu-bakr", source:"صحيح مسلم - رواية أبي بكر", text:"اللَّهُمَّ إِنِّي أَظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.", extra:"دعاء علمه النبي لأبي بكر رضي الله عنه"},
  {book:"muslim", narrator:"abu-bakr", source:"صحيح مسلم - رواية أبي بكر", text:"اللَّهُمَّ اهْدِنِي لِأَعْمَلَ بِأَصْلَحِ الْأَعْمَالِ وَأَحَبِّهَا إِلَيْكَ.", extra:"رواية أبو بكر الصديق رضي الله عنه"},
  {book:"bukhari", narrator:"fatima", source:"صحيح البخاري - رواية فاطمة", text:"أَبْشِرْ يَا فَاطِمَةُ إِنَّهُ لَيْسَ مِنْكِ وَلَا مِنْهُ إِلَّا كُلُّهُ مِنَّا.", extra:"رواية فاطمة الزهراء رضي الله عنها"},
  {book:"muslim", narrator:"fatima", source:"صحيح مسلم - رواية فاطمة", text:"أَنْتِ سَيِّدَةُ نِسَاءِ هَذِهِ الْأُمَّةِ.", extra:"رواية فاطمة الزهراء رضي الله عنها"}
];

const adhkar = {
  morning: [
    ["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", 1],
    ["اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", 1],
    ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", 100],
    ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا.", 1]
  ],
  evening: [
    ["أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", 1],
    ["اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", 1],
    ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", 3]
  ],
  prayer: [
    ["أَسْتَغْفِرُ اللَّهَ.", 3],
    ["اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", 1],
    ["سُبْحَانَ اللَّهِ.", 33],
    ["الْحَمْدُ لِلَّهِ.", 33],
    ["اللَّهُ أَكْبَرُ.", 33]
  ],
  sleep: [
    ["بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا.", 1],
    ["اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ.", 1],
    ["آيَةُ الْكُرْسِي.", 1]
  ]
};

const surahSelect = document.getElementById("surahSelect");
surahs.forEach((surah, index) => {
  const option = document.createElement("option");
  option.value = String(index + 1);
  option.textContent = `${index + 1}. ${surah[0]}`;
  surahSelect.appendChild(option);
});

const tafsirSurahSelect = document.getElementById("tafsirSurahSelect");
surahs.forEach((surah, index) => {
  const option = document.createElement("option");
  option.value = String(index + 1);
  option.textContent = `${index + 1}. ${surah[0]}`;
  tafsirSurahSelect.appendChild(option);
});

const reciterFolders = {
  "ar.mansoursalmi": "mansoursalmi",
  "ar.alafasy": "afs",
  "ar.abdurrahmaansudais": "Sudais",
  "ar.mahermuaiqly": "MaherAlMuaiqly",
  "ar.minshawy": "Minshawy_Murattal",
  "ar.husary": "Husary",
  "ar.abdulbasit": "Abdul_Basit_Murattal_192kbps",
  "ar.ajamy": "Ahmed_ibn_Ali_al-Ajamy_128kbps",
  "ar.ghamdi": "Saad_Alghamdi_128kbps",
  "ar.shatri": "Abu_Bakr_Shaatree_128kbps",
  "ar.shuraym": "Saood_ash-Shuraym_128kbps",
  "ar.ayyoub": "Muhammad_Ayyoub_128kbps",
  "ar.juhany": "Abdullah_Basheer_Al-Juhani_128kbps",
  "ar.jibreel": "Muhammad_Jibreel_128kbps",
  "ar.hudhaify": "Ali_Hudhaify_128kbps",
  "ar.tablawy": "Mohammad_al_Tablaway_128kbps",
  "ar.bandar": "Bandar_Balee_Shaekh_192kbps",
  "ar.kandari": "Fares_Abbad_64kbps"
};

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    toast("الصوت النصي غير مدعوم في هذا المتصفح");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.88;
  utterance.pitch = 1;
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find(voice => voice.lang && voice.lang.startsWith("ar")) || null;
  window.speechSynthesis.speak(utterance);
}

function speakReminderVoice(text) {
  if (!("speechSynthesis" in window)) {
    toast("الصوت النصي غير مدعوم في هذا المتصفح");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.volume = 1;

  const style = settings.reminderVoiceStyle || "khushoo";
  const styles = {
    khushoo: { rate: 0.72, pitch: 0.72 },
    deep: { rate: 0.68, pitch: 0.45 },
    soft: { rate: 0.78, pitch: 0.82 }
  };
  utterance.rate = styles[style].rate;
  utterance.pitch = styles[style].pitch;

  const arabicVoices = window.speechSynthesis.getVoices().filter(
    voice => voice.lang && voice.lang.toLowerCase().startsWith("ar")
  );
  const maleNames = /male|man|hamed|hamed|hamed|maj?ed|tariq|naif|khalid|husam|yousef|omar|saleh|maged|mohamed|محمد|خالد|ناصر|سعد/i;
  const maleVoice = arabicVoices.find(voice => maleNames.test(`${voice.name} ${voice.voiceURI}`));
  utterance.voice = maleVoice || arabicVoices[0] || null;
  window.speechSynthesis.speak(utterance);
}

function openVoiceDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("wrattil-voices", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("voices");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveVoice(key, file) {
  const db = await openVoiceDatabase();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction("voices", "readwrite");
    transaction.objectStore("voices").put(file, key);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  db.close();
}

async function getVoice(key) {
  const db = await openVoiceDatabase();
  const blob = await new Promise((resolve, reject) => {
    const transaction = db.transaction("voices", "readonly");
    const request = transaction.objectStore("voices").get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return blob;
}

let selectedVoiceAudio = null;
async function playSheikhVoice(key, fallbackText) {
  const voice = await getVoice(key);
  if (selectedVoiceAudio) {
    selectedVoiceAudio.pause();
  }
  if (voice) {
    selectedVoiceAudio = new Audio(URL.createObjectURL(voice));
    await selectedVoiceAudio.play();
    return;
  }
  if (key === "reminder") speakReminderVoice(fallbackText);
  else speakText(fallbackText);
}

async function loadSurah(number) {
  const text = document.getElementById("quranText");
  text.innerHTML = '<div class="loading">جارِ تحميل الآيات...</div>';
  try {
    const url = `https://api.alquran.cloud/v1/surah/${number}/quran-uthmani`;
    let response = await caches.match(url);
    if (!response) {
      response = await fetch(url);
      if (response.ok) {
        const cache = await caches.open("wrattil-offline");
        await cache.put(url, response.clone());
      }
    }
    if (!response.ok) throw new Error("تعذر تحميل السورة");
    const data = await response.json();
    const bismillah = number !== 1 && number !== 9
      ? '<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'
      : "";
    const ayahs = data.data.ayahs.map(a =>
      `<span class="ayah" data-ayah="${a.numberInSurah}" title="عرض تفسير الآية">${a.text} <span class="ayah-num">${a.numberInSurah}</span></span>`
    ).join(" ");
    text.innerHTML = bismillah + ayahs;
    text.querySelectorAll(".ayah").forEach(ayah => {
      ayah.style.cursor = "pointer";
      ayah.addEventListener("click", () => {
        tafsirSurahSelect.value = String(number);
        populateTafsirAyahs();
        document.getElementById("tafsirAyahSelect").value = ayah.dataset.ayah;
        loadTafsirAyah();
        document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
        document.querySelector('[data-view="tafsir"]').classList.add("active");
        document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
        document.getElementById("tafsirView").classList.add("active");
        closeSidebar();
      });
    });
  } catch (error) {
    text.innerHTML = '<div class="loading">تعذر الاتصال. تحقق من الإنترنت وحاول مرة أخرى.</div>';
  }
  document.getElementById("trackTitle").textContent = `سورة ${surahs[number - 1][0]}`;
  updateAudio();
}

async function loadTafsirAyah() {
  const surahNumber = Number(tafsirSurahSelect.value);
  const ayahNumber = Number(document.getElementById("tafsirAyahSelect").value);
  const edition = document.getElementById("tafsirEdition").value;
  const text = document.getElementById("tafsirText");
  text.innerHTML = '<div class="loading">جارِ تحميل التفسير...</div>';

  try {
    const url = `https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumber}/${edition}`;
    let response = await caches.match(url);
    if (!response) {
      response = await fetch(url);
      if (response.ok) {
        const cache = await caches.open("wrattil-offline");
        await cache.put(url, response.clone());
      }
    }
    if (!response.ok) throw new Error("تعذر تحميل التفسير");
    const data = await response.json();
    const ayahText = data.data.text || "لا يتوفر تفسير لهذه الآية.";
    text.innerHTML = `<strong>الآية ${ayahNumber}</strong><br>${ayahText}`;
  } catch (_) {
    text.innerHTML = "تعذر تحميل التفسير. تحقق من الاتصال بالإنترنت وحاول مرة أخرى.";
  }
}

function populateTafsirAyahs() {
  const ayahSelect = document.getElementById("tafsirAyahSelect");
  const surahNumber = Number(tafsirSurahSelect.value);
  ayahSelect.innerHTML = "";
  for (let ayah = 1; ayah <= surahs[surahNumber - 1][1]; ayah++) {
    const option = document.createElement("option");
    option.value = String(ayah);
    option.textContent = `الآية ${ayah}`;
    ayahSelect.appendChild(option);
  }
  loadTafsirAyah();
}

tafsirSurahSelect.value = "2";
document.getElementById("tafsirEdition").value = "ar.muyassar";
populateTafsirAyahs();
tafsirSurahSelect.addEventListener("change", populateTafsirAyahs);
document.getElementById("tafsirAyahSelect").addEventListener("change", loadTafsirAyah);
document.getElementById("tafsirEdition").addEventListener("change", loadTafsirAyah);

async function updateAudio() {
  const surah = surahSelect.value.padStart(3, "0");
  const reciter = document.getElementById("reciterSelect").value;
  const reciterName = document.getElementById("reciterSelect").selectedOptions[0].textContent;
  const audio = document.getElementById("audioPlayer");
  audio.removeAttribute("src");
  audio.load();
  if (reciter === "ar.mansoursalmi") {
    const mansourUrl = `./assets/mansour-al-salmi-surah-${surah}.mp3`;
    const alafasyUrl = `./assets/alafasy-surah-${surah}.mp3`;
    const mansourFiles = new Set([
      "001","002","003","004","005","006","007","008","009","011","013","016","019","020","021","022","023",
      "025","026","035","036","039","040","042","046","047","053","055","056","061","067","069","071","076",
      "077","083","085","086","089","090","094","095","098","101","108","113"
    ]);
    const hasMansour = mansourFiles.has(surah);
    if (hasMansour) {
      audio.src = mansourUrl;
    } else {
      try {
        const localResponse = await fetch(alafasyUrl);
        audio.src = localResponse.ok ? alafasyUrl : "https://server8.mp3quran.net/afs/" + surah + ".mp3";
      } catch (_) {
        audio.src = "https://server8.mp3quran.net/afs/" + surah + ".mp3";
      }
    }
    document.getElementById("trackSubtitle").textContent = hasMansour
      ? `${reciterName} · سورة ${surahs[surahSelect.value - 1][0]}`
      : `مشاري راشد العفاسي · سورة ${surahs[surahSelect.value - 1][0]}`;
    return;
  }
  const url = `https://server8.mp3quran.net/${reciterFolders[reciter]}/${surah}.mp3`;
  try {
    const cache = await caches.open("wrattil-offline");
    const cached = await cache.match(url);
    if (cached) {
      const blob = await cached.blob();
      audio.src = URL.createObjectURL(blob);
    } else {
      audio.src = url;
    }
  } catch (_) {
    audio.src = url;
  }
  document.getElementById("trackSubtitle").textContent = reciterName;
}

surahSelect.addEventListener("change", () => {
  loadSurah(Number(surahSelect.value));
  if (settings.autoPlay) {
    window.setTimeout(async () => {
      try {
        await document.getElementById("audioPlayer").play();
        document.getElementById("playSurahBtn").textContent = "Ⅱ";
      } catch (_) {
        toast("حمّل السورة أولًا للاستماع دون اتصال");
      }
    }, 300);
  }
});
document.getElementById("reciterSelect").addEventListener("change", () => {
  if (document.getElementById("reciterSelect").value === "ar.mansoursalmi") {
    surahSelect.value = "2";
    loadSurah(2);
  }
  updateAudio();
  toast("تم اختيار القارئ");
});
document.getElementById("playSurahBtn").addEventListener("click", async function() {
  const audio = document.getElementById("audioPlayer");
  const reciter = document.getElementById("reciterSelect").value;
  if (audio.paused) {
    if (!audio.src) {
      toast("لم يتم العثور على تسجيل هذه السورة");
      return;
    }
    await updateAudio();
    try {
      await audio.play();
      this.textContent = "Ⅱ";
    } catch (_) {
      toast("لم يتم تشغيل السورة؛ حمّلها من زر التحميل أولًا");
    }
  } else {
    audio.pause();
    this.textContent = "▶";
  }
});
document.getElementById("audioPlayer").addEventListener("ended", () => {
  document.getElementById("playSurahBtn").textContent = "▶";
});

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const surahNumber = surahSelect.value.padStart(3, "0");
  const reciter = document.getElementById("reciterSelect").value;
  if (reciter === "ar.mansoursalmi") {
    toast("السورة محفوظة محليًا بصوت الشيخ منصور أو مشاري راشد بحسب التوفر");
    return;
  }
  const url = `https://server8.mp3quran.net/${reciterFolders[reciter]}/${surahNumber}.mp3`;
  const button = document.getElementById("downloadBtn");
  button.disabled = true;
  button.textContent = "جارِ الحفظ...";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("تعذر تنزيل السورة");
    const cache = await caches.open("wrattil-offline");
    await cache.put(url, response.clone());
    await updateAudio();
    toast("تم حفظ السورة للاستماع دون إنترنت");
  } catch (_) {
    toast("تعذر حفظ السورة؛ تأكد من الاتصال");
  } finally {
    button.disabled = false;
    button.textContent = "تحميل السورة";
  }
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
    document.getElementById(`${button.dataset.view}View`).classList.add("active");
    closeSidebar();
  });
});

const radioPlayer = document.getElementById("radioPlayer");
const radioPlayBtn = document.getElementById("radioPlayBtn");
const radioCard = document.querySelector(".radio-card");
let radioUrl = "https://radio.xecod.com/station/quran-cairo";

radioPlayer.src = radioUrl;

radioPlayBtn.addEventListener("click", async () => {
  if (radioPlayer.paused) {
    radioPlayer.src = radioUrl;
    radioPlayer.load();
    try {
      await radioPlayer.play();
      radioPlayBtn.textContent = "Ⅱ";
      radioCard.classList.add("playing");
      document.getElementById("radioStatus").textContent = "البث المباشر يعمل الآن";
    } catch (_) {
      document.getElementById("radioStatus").textContent = "تعذر الاتصال بالراديو";
      toast("تعذر تشغيل البث المباشر");
    }
  } else {
    radioPlayer.pause();
    radioPlayBtn.textContent = "▶";
    radioCard.classList.remove("playing");
    document.getElementById("radioStatus").textContent = "تم إيقاف البث";
  }
});

radioPlayer.addEventListener("error", () => {
  document.getElementById("radioStatus").textContent = "تعذر الاتصال بالراديو";
  radioPlayBtn.textContent = "▶";
  radioCard.classList.remove("playing");
});

document.querySelectorAll(".radio-station").forEach(station => {
  station.addEventListener("click", () => {
    document.querySelectorAll(".radio-station").forEach(item => item.classList.remove("active"));
    station.classList.add("active");
    radioUrl = station.dataset.url;
    document.getElementById("radioTitle").textContent = station.dataset.name;
    document.getElementById("radioStatus").textContent = "جارِ الاتصال بالمحطة...";
    radioPlayer.src = radioUrl;
    radioPlayer.load();
    radioPlayer.play().then(() => {
      radioPlayBtn.textContent = "Ⅱ";
      radioCard.classList.add("playing");
      document.getElementById("radioStatus").textContent = "البث المباشر يعمل الآن";
    }).catch(() => {
      radioPlayBtn.textContent = "▶";
      document.getElementById("radioStatus").textContent = "اضغط التشغيل للاتصال بالمحطة";
    });
  });
});

function renderHadiths() {
  const filter = document.getElementById("hadithBook").value;
  const companion = document.getElementById("hadithCompanion").value;
  const list = document.getElementById("hadithList");
  list.innerHTML = hadiths
    .filter(item => (filter === "all" || item.book === filter)
      && (companion === "all" || item.narrator === companion))
    .map(item => `<article class="hadith-card"><header><span>${item.extra}</span><span>${item.source}</span></header><p>${item.text}</p><button class="voice-btn" data-text="${item.text.replace(/"/g,"&quot;")}">▶ استمع للحديث</button></article>`)
    .join("");
  list.querySelectorAll(".voice-btn").forEach(button => {
    button.addEventListener("click", () => playSheikhVoice("adhkar", button.dataset.text));
  });
}
document.getElementById("hadithBook").addEventListener("change", renderHadiths);
document.getElementById("hadithCompanion").addEventListener("change", renderHadiths);

function renderAdhkar(type) {
  const list = document.getElementById("adhkarList");
  list.innerHTML = adhkar[type].map((item, index) =>
    `<article class="adhkar-card">
      <div><p>${item[0]}</p><button class="voice-btn dhikr-voice" data-text="${item[0].replace(/"/g,"&quot;")}">▶ استمع للذكر</button></div>
      <button class="dhikr-count" data-type="${type}" data-index="${index}" data-total="${item[1]}" data-current="0">${item[1]}<br><small>مرات</small></button>
    </article>`
  ).join("");
  list.querySelectorAll(".dhikr-voice").forEach(button => {
    button.addEventListener("click", () => playSheikhVoice("adhkar", button.dataset.text));
  });
  list.querySelectorAll(".dhikr-count").forEach(button => {
    button.addEventListener("click", () => {
      const total = Number(button.dataset.total);
      let current = Number(button.dataset.current) + 1;
      if (current > total) current = 0;
      button.dataset.current = String(current);
      button.innerHTML = `${total - current}<br><small>متبقٍ</small>`;
      if (current === total) {
        button.classList.add("done");
        button.innerHTML = "تم ✓";
      } else {
        button.classList.remove("done");
      }
    });
  });
}
document.querySelectorAll(".adhkar-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".adhkar-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    renderAdhkar(button.dataset.adhkar);
  });
});

document.getElementById("reminderBtn").addEventListener("click", async () => {
  if (!("Notification" in window)) {
    toast("التنبيهات غير مدعومة في هذا المتصفح");
    return;
  }
  if (Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      toast("لم يتم السماح بالتنبيهات");
      return;
    }
  }
  if (Notification.permission === "granted") {
    settings.dailyReminder = true;
    localStorage.setItem("appSettings", JSON.stringify(settings));
    startDhikrReminder();
    toast("تم تفعيل تذكير الأذكار");
  }
});

const counterState = JSON.parse(localStorage.getItem("tasbihState") || '{"count":0,"goal":33,"today":0,"total":0,"completed":0,"date":""}');
if (counterState.date !== new Date().toLocaleDateString("ar-EG")) {
  counterState.today = 0;
  counterState.date = new Date().toLocaleDateString("ar-EG");
}
let currentCount = counterState.count || 0;

function saveCounter() {
  counterState.count = currentCount;
  localStorage.setItem("tasbihState", JSON.stringify(counterState));
  document.getElementById("tasbihCount").textContent = currentCount;
  document.getElementById("todayCount").textContent = counterState.today;
  document.getElementById("totalCount").textContent = counterState.total;
  document.getElementById("completedCount").textContent = counterState.completed;
  document.getElementById("goalCount").textContent = counterState.goal;
}

document.getElementById("tasbihCounter").addEventListener("click", () => {
  currentCount++;
  counterState.today++;
  counterState.total++;
  playSheikhVoice("tasbih", document.getElementById("tasbihDhikr").textContent);
  if (currentCount >= counterState.goal) {
    counterState.completed++;
    currentCount = 0;
    toast("تم إكمال الذكر");
  }
  saveCounter();
});
document.getElementById("resetCounter").addEventListener("click", () => {
  currentCount = 0;
  saveCounter();
});
document.getElementById("goalMinus").addEventListener("click", () => {
  counterState.goal = Math.max(1, counterState.goal - 1);
  currentCount = Math.min(currentCount, counterState.goal);
  saveCounter();
});
document.getElementById("goalPlus").addEventListener("click", () => {
  counterState.goal = Math.min(1000, counterState.goal + 1);
  saveCounter();
});
document.querySelectorAll("#dhikrSelect button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#dhikrSelect button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("tasbihDhikr").textContent = button.dataset.dhikr;
  });
});
document.getElementById("voiceTasbih").addEventListener("click", () => {
  playSheikhVoice("tasbih", document.getElementById("tasbihDhikr").textContent);
});

document.getElementById("themeBtn").addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

const settings = JSON.parse(localStorage.getItem("appSettings") || "{}");

function applyTheme(theme) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = theme === "dark" || (theme === "system" && systemDark);
  document.body.classList.toggle("dark", dark);
  settings.theme = theme;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  syncThemeOptions();
}

function syncThemeOptions() {
  document.querySelectorAll(".theme-option").forEach(option => {
    const active = option.dataset.theme === (settings.theme || "light");
    option.classList.toggle("active", active);
    option.setAttribute("aria-checked", String(active));
  });
}

function applyAccent(accent) {
  document.body.classList.remove("accent-blue", "accent-purple", "accent-brown");
  if (accent !== "green") document.body.classList.add(`accent-${accent}`);
  settings.accent = accent;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  document.querySelectorAll(".accent-option").forEach(option => {
    const active = option.dataset.accent === accent;
    option.classList.toggle("active", active);
    option.setAttribute("aria-checked", String(active));
  });
}

function applyFontSize(size) {
  document.documentElement.style.setProperty("--quran-font-size", `${size}px`);
  document.querySelectorAll(".quran-text").forEach(el => el.style.fontSize = `${size}px`);
  settings.fontSize = size;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  document.getElementById("fontSizeLabel").textContent =
    size <= 21 ? "صغير" : size <= 28 ? "متوسط" : "كبير";
}

document.querySelectorAll(".theme-option").forEach(option => {
  option.addEventListener("click", () => applyTheme(option.dataset.theme));
});
document.querySelectorAll(".accent-option").forEach(option => {
  option.addEventListener("click", () => applyAccent(option.dataset.accent));
});

const fontSizeRange = document.getElementById("fontSizeRange");
fontSizeRange.addEventListener("input", event => applyFontSize(Number(event.target.value)));

async function updateVoiceUploadStatus(key, statusId) {
  const voice = await getVoice(key);
  document.getElementById(statusId).textContent = voice
    ? `تم الرفع · ${voice.name || "ملف صوتي"}`
    : "لم يتم رفع ملف";
}

[
  ["adhkarAudioFile", "adhkar", "adhkarAudioStatus"],
  ["tasbihAudioFile", "tasbih", "tasbihAudioStatus"],
  ["reminderAudioFile", "reminder", "reminderAudioStatus"]
].forEach(([inputId, key, statusId]) => {
  const input = document.getElementById(inputId);
  input.addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("audio/")) {
      toast("يرجى اختيار ملف صوتي");
      return;
    }
    await saveVoice(key, file);
    await updateVoiceUploadStatus(key, statusId);
    toast("تم حفظ تسجيل الشيخ منصور السالمي");
  });
  updateVoiceUploadStatus(key, statusId).catch(() => {});
});

document.getElementById("autoPlay").addEventListener("change", event => {
  settings.autoPlay = event.target.checked;
  localStorage.setItem("appSettings", JSON.stringify(settings));
});
document.getElementById("dailyReminder").addEventListener("change", async event => {
  settings.dailyReminder = event.target.checked;
  if (event.target.checked && "Notification" in window) {
    if (Notification.permission === "default") await Notification.requestPermission();
    settings.dailyReminder = Notification.permission === "granted";
  }
  event.target.checked = settings.dailyReminder;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  if (settings.dailyReminder) startDhikrReminder();
  else stopDhikrReminder();
  toast(settings.dailyReminder ? "تم تفعيل التذكير اليومي" : "لم يتم تفعيل التنبيهات");
});
document.getElementById("reminderTime").addEventListener("change", event => {
  settings.reminderTime = event.target.value;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  if (settings.dailyReminder) startDhikrReminder();
});
document.getElementById("reminderVoiceStyle").addEventListener("change", event => {
  settings.reminderVoiceStyle = event.target.value;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  speakReminderVoice("حان وقت أذكارك، اللهم اجعل قلبك مطمئنًا بذكرك.");
});
document.getElementById("testReminderVoice").addEventListener("click", () => {
  speakReminderVoice("حان وقت أذكارك، اللهم اجعل قلبك مطمئنًا بذكرك.");
});

document.getElementById("defaultReciter").addEventListener("change", event => {
  settings.defaultReciter = event.target.value;
  document.getElementById("reciterSelect").value = event.target.value;
  updateAudio();
  localStorage.setItem("appSettings", JSON.stringify(settings));
  toast("تم حفظ القارئ الافتراضي");
});
document.getElementById("translationSetting").addEventListener("change", event => {
  settings.translation = event.target.value;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  toast(event.target.value === "none" ? "سيتم عرض النص القرآني فقط" : "تم حفظ خيار الترجمة");
});

document.getElementById("resetSettings").addEventListener("click", () => {
  localStorage.removeItem("appSettings");
  Object.keys(settings).forEach(key => delete settings[key]);
  document.getElementById("autoPlay").checked = false;
  document.getElementById("dailyReminder").checked = false;
  document.getElementById("reminderTime").value = "20:00";
  document.getElementById("reminderVoiceStyle").value = "khushoo";
  document.getElementById("defaultReciter").value = "ar.alafasy";
  document.getElementById("translationSetting").value = "none";
  document.getElementById("prayerCity").value = "القاهرة";
  document.getElementById("prayerCountry").value = "مصر";
  document.getElementById("iqamaDelay").value = "10";
  document.getElementById("adhanEnabled").checked = false;
  fontSizeRange.value = "26";
  applyTheme("light");
  applyAccent("green");
  applyFontSize(26);
  stopDhikrReminder();
  toast("تمت إعادة تعيين الإعدادات");
});

applyTheme(settings.theme || "light");
applyAccent(settings.accent || "green");
applyFontSize(Number(settings.fontSize || 26));
fontSizeRange.value = String(settings.fontSize || 26);
document.getElementById("autoPlay").checked = Boolean(settings.autoPlay);
document.getElementById("dailyReminder").checked = Boolean(settings.dailyReminder);
document.getElementById("reminderTime").value = settings.reminderTime || "20:00";
document.getElementById("reminderVoiceStyle").value = settings.reminderVoiceStyle || "khushoo";
document.getElementById("defaultReciter").value = settings.defaultReciter || "ar.alafasy";
document.getElementById("translationSetting").value = settings.translation || "none";
document.getElementById("reciterSelect").value = settings.defaultReciter || "ar.alafasy";
if (document.getElementById("reciterSelect").value === "ar.mansoursalmi") {
  surahSelect.value = "2";
} else {
  surahSelect.value = "2";
}

const hijriFormatter = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});
const gregorianFormatter = new Intl.DateTimeFormat("ar-EG", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});
document.getElementById("hijriDate").textContent = hijriFormatter.format(new Date());
document.getElementById("gregorianDate").textContent = gregorianFormatter.format(new Date());

const prayerNames = [
  ["Fajr", "الفجر"],
  ["Dhuhr", "الظهر"],
  ["Asr", "العصر"],
  ["Maghrib", "المغرب"],
  ["Isha", "العشاء"]
];
let prayerSchedule = {};
let prayerTimer = null;
let currentPrayerTimings = null;
let currentPrayerDate = null;

function minutesFromTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function addMinutes(time, minutes) {
  const total = (minutesFromTime(time) + Number(minutes)) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function renderPrayerTimes(timings, dateInfo) {
  currentPrayerTimings = timings;
  currentPrayerDate = dateInfo;
  const container = document.getElementById("prayerTimes");
  const delay = document.getElementById("iqamaDelay").value;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  let nextName = null;
  const rendered = prayerNames.map(([key, label]) => {
    const time = timings[key].replace(/\s*\(.*\)$/, "");
    prayerSchedule[key] = time;
    if (!nextName && minutesFromTime(time) > currentMinutes) nextName = key;
    const iqama = addMinutes(time, delay);
    return `<div class="prayer-time${nextName === key ? " next" : ""}">
      <strong>${time}</strong>
      <span>${label}</span>
      <small>الإقامة ${iqama}</small>
    </div>`;
  }).join("");
  container.innerHTML = rendered;
  document.getElementById("prayerHijriDate").textContent =
    `${dateInfo.hijri.day} ${dateInfo.hijri.month.ar} ${dateInfo.hijri.year} هـ`;
  document.getElementById("prayerGregorianDate").textContent =
    new Intl.DateTimeFormat("ar-EG", { year: "numeric", month: "long", day: "numeric" }).format(now);
}

async function loadPrayerTimesByAddress(city, country) {
  const container = document.getElementById("prayerTimes");
  container.innerHTML = '<div class="loading">جارِ تحميل مواقيت الصلاة...</div>';
  try {
    const now = new Date();
    const date = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}`;
    const url = `https://api.aladhan.com/v1/timingsByAddress/${date}?address=${encodeURIComponent(`${city}, ${country}`)}&method=5`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("تعذر تحميل المواقيت");
    const data = await response.json();
    renderPrayerTimes(data.data.timings, data.data.date);
  } catch (_) {
    container.innerHTML = '<div class="loading">تعذر تحميل المواقيت. تحقق من المدينة والاتصال بالإنترنت.</div>';
  }
}

async function loadPrayerTimesByCoordinates(latitude, longitude) {
  const container = document.getElementById("prayerTimes");
  container.innerHTML = '<div class="loading">جارِ تحديد مواقيت موقعك...</div>';
  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${latitude}&longitude=${longitude}&method=5`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("تعذر تحميل المواقيت");
    const data = await response.json();
    renderPrayerTimes(data.data.timings, data.data.date);
  } catch (_) {
    container.innerHTML = '<div class="loading">تعذر تحديد المواقيت لهذا الموقع.</div>';
  }
}

function playAdhan() {
  const audio = new Audio("./assets/adhan.mp3");
  audio.play().catch(() => toast("اضغط اختبار الأذان للسماح بتشغيل الصوت"));
}

function startPrayerAdhan() {
  if (prayerTimer) clearInterval(prayerTimer);
  prayerTimer = setInterval(() => {
    if (!document.getElementById("adhanEnabled").checked) return;
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    prayerNames.forEach(([key, label]) => {
      if (!prayerSchedule[key]) return;
      const adhanKey = `adhan-${now.toLocaleDateString("en-CA")}-${key}`;
      const delay = document.getElementById("iqamaDelay").value;
      if (current === prayerSchedule[key] && localStorage.getItem(adhanKey) !== "done") {
        localStorage.setItem(adhanKey, "done");
        if (Notification.permission === "granted") {
          new Notification(`حان وقت صلاة ${label}`, { body: "الإقامة بعد " + delay + " دقائق", icon: "./icon.svg" });
        }
        playAdhan();
      }
      const iqamaKey = `iqama-${now.toLocaleDateString("en-CA")}-${key}`;
      const iqamaTime = addMinutes(prayerSchedule[key], delay);
      if (current === iqamaTime && localStorage.getItem(iqamaKey) !== "done") {
        localStorage.setItem(iqamaKey, "done");
        if (Notification.permission === "granted") {
          new Notification(`الإقامة لصلاة ${label}`, { body: "حان وقت إقامة الصلاة", icon: "./icon.svg" });
        }
      }
    });
  }, 10000);
}

document.getElementById("loadPrayerTimes").addEventListener("click", () => {
  const city = document.getElementById("prayerCity").value.trim();
  const country = document.getElementById("prayerCountry").value.trim();
  if (!city || !country) {
    toast("أدخل اسم المدينة والدولة");
    return;
  }
  settings.prayerCity = city;
  settings.prayerCountry = country;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  loadPrayerTimesByAddress(city, country);
});

document.getElementById("locatePrayerBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    toast("تحديد الموقع غير مدعوم في هذا المتصفح");
    return;
  }
  navigator.geolocation.getCurrentPosition(position => {
    settings.prayerLatitude = position.coords.latitude;
    settings.prayerLongitude = position.coords.longitude;
    localStorage.setItem("appSettings", JSON.stringify(settings));
    loadPrayerTimesByCoordinates(position.coords.latitude, position.coords.longitude);
  }, () => toast("تعذر تحديد موقعك؛ أدخل المدينة والدولة يدويًا"), {
    enableHighAccuracy: true,
    timeout: 10000
  });
});

document.getElementById("iqamaDelay").addEventListener("change", event => {
  settings.iqamaDelay = event.target.value;
  localStorage.setItem("appSettings", JSON.stringify(settings));
  if (currentPrayerTimings && currentPrayerDate) {
    renderPrayerTimes(currentPrayerTimings, currentPrayerDate);
  }
});

document.getElementById("adhanEnabled").addEventListener("change", async event => {
  settings.adhanEnabled = event.target.checked;
  if (event.target.checked && "Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  localStorage.setItem("appSettings", JSON.stringify(settings));
  startPrayerAdhan();
  toast(event.target.checked ? "تم تفعيل الأذان والإقامة" : "تم إيقاف الأذان التلقائي");
});

document.getElementById("testAdhanBtn").addEventListener("click", playAdhan);

document.getElementById("prayerCity").value = settings.prayerCity || "القاهرة";
document.getElementById("prayerCountry").value = settings.prayerCountry || "مصر";
document.getElementById("iqamaDelay").value = settings.iqamaDelay || "10";
document.getElementById("adhanEnabled").checked = Boolean(settings.adhanEnabled);

if (settings.prayerLatitude && settings.prayerLongitude) {
  loadPrayerTimesByCoordinates(settings.prayerLatitude, settings.prayerLongitude);
} else {
  loadPrayerTimesByAddress(settings.prayerCity || "القاهرة", settings.prayerCountry || "مصر");
}
startPrayerAdhan();

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("sidebarOverlay");
menuBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("open");
});
overlay.addEventListener("click", closeSidebar);
function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("open");
}

let deferredPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  document.getElementById("installBtn").hidden = false;
});
document.getElementById("installBtn").addEventListener("click", async () => {
  if (!deferredPrompt) {
    toast("استخدم قائمة المتصفح واختر تثبيت التطبيق");
    return;
  }
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById("installBtn").hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}

renderHadiths();
renderAdhkar("morning");
saveCounter();
loadSurah(2);

let dhikrReminderTimer = null;
function stopDhikrReminder() {
  if (dhikrReminderTimer) {
    clearInterval(dhikrReminderTimer);
    dhikrReminderTimer = null;
  }
}
function startDhikrReminder() {
  stopDhikrReminder();
  dhikrReminderTimer = setInterval(() => {
    const time = document.getElementById("reminderTime").value || "20:00";
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    const key = `dhikr-reminder-${now.toLocaleDateString("ar-EG")}-${time}`;
    if (current !== time || localStorage.getItem(key) === "done") return;
    localStorage.setItem(key, "done");
    const text = "حان وقت أذكارك. اللهم صل وسلم على نبينا محمد.";
    if (Notification.permission === "granted") {
      new Notification("تذكير الأذكار", {
        body: "حان وقت أذكارك اليومية",
        icon: "./icon.svg"
      });
    }
    playSheikhVoice("reminder", text);
  }, 30000);
}
if (settings.dailyReminder && Notification.permission === "granted") startDhikrReminder();

document.getElementById("downloadFullQuran").addEventListener("click", async () => {
  const button = document.getElementById("downloadFullQuran");
  const status = document.getElementById("offlineStatus");
  button.disabled = true;
  const cache = await caches.open("wrattil-offline");
  let saved = 0;
  for (let number = 1; number <= 114; number++) {
    const url = `https://api.alquran.cloud/v1/surah/${number}/quran-uthmani`;
    status.textContent = `جارِ تنزيل نص المصحف: ${number} من 114`;
    try {
      if (await cache.match(url)) {
        saved++;
        continue;
      }
      const response = await fetch(url);
      if (response.ok) {
        await cache.put(url, response.clone());
        saved++;
      }
    } catch (_) {}
  }
  status.textContent = `النص جاهز دون إنترنت · تم حفظ ${saved} سورة`;
  button.disabled = false;
  toast(saved === 114 ? "تم تنزيل المصحف كاملًا" : `تم حفظ ${saved} سورة فقط`);
});

document.getElementById("downloadFullAudio").addEventListener("click", async () => {
  const button = document.getElementById("downloadFullAudio");
  const status = document.getElementById("offlineStatus");
  const reciter = document.getElementById("reciterSelect").value;
  const folder = reciterFolders[reciter];
  if (reciter === "ar.mansoursalmi") {
    status.textContent = "التسجيلات المتاحة للشيخ منصور السالمي محفوظة داخل التطبيق";
    toast("السور المتوفرة متاحة للاستماع دون اتصال");
    return;
  }
  if (!folder) {
    toast("هذا القارئ غير متاح للتنزيل الكامل حاليًا");
    return;
  }
  button.disabled = true;
  const cache = await caches.open("wrattil-offline");
  let saved = 0;
  for (let number = 1; number <= 114; number++) {
    const surahNumber = String(number).padStart(3, "0");
    const url = `https://server8.mp3quran.net/${folder}/${surahNumber}.mp3`;
    status.textContent = `جارِ تنزيل تلاوات القارئ: ${number} من 114`;
    try {
      if (await cache.match(url)) {
        saved++;
        continue;
      }
      const response = await fetch(url);
      if (response.ok) {
        await cache.put(url, response.clone());
        saved++;
      }
    } catch (_) {}
  }
  status.textContent = `الصوت جاهز دون إنترنت · تم حفظ ${saved} سورة`;
  button.disabled = false;
  toast(saved === 114 ? "تم تنزيل سور القارئ كاملًا" : `تم حفظ ${saved} سورة فقط`);
});
