(function(){
  const C = window.WEDDING, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const events = C.events, date = new Date(C.countdownTo || events[0].dateTime), valid = !isNaN(date);
  const tz = "Asia/Jakarta";

  // Text placeholders
  $$("[data-w]").forEach(el => el.textContent = C[el.dataset.w] || "");
  // Instagram: @username -> link ke profil
  $$("a.ig").forEach(a => { const u = a.textContent.trim().replace(/^@/, ""); if (u) a.href = "https://www.instagram.com/" + encodeURIComponent(u) + "/"; });
  document.title = `The Wedding of ${C.groom} & ${C.bride}`;
  // Tanggal di cover (dari countdownTo)
  if (valid) $(".cdate").textContent = date.toLocaleDateString("id-ID", {day:"2-digit", month:"long", year:"numeric", timeZone: tz});

  // Guest name from ?to=Name
  const to = new URLSearchParams(location.search).get("to");
  if (to) { $$(".guest").forEach(el => el.textContent = to); $("#rsvpForm [name=name]").value = to; }

  // Events: date card, Google Calendar, Google Maps
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const zf = d => d.toISOString().replace(/[-:]|\.\d{3}/g,"");
  events.forEach(ev => {
    const d = new Date(ev.dateTime), ok = !isNaN(d);
    const f = o => ok ? d.toLocaleDateString("id-ID", Object.assign({timeZone: tz}, o)) : "XXX";
    const time = ok ? d.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:tz}).replace(".",":") + " WIB" : "XXX";
    const q = encodeURIComponent(`${ev.venueName} ${ev.venueAddress}`);
    const mapUrl = ev.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
    const loc = [ev.venueName, ev.venueAddress].filter(Boolean).join(", ");
    let cal = "#";
    if (ok) {
      const end = new Date(d.getTime() + (ev.durationHours || 3)*3600e3);
      cal = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
        action:"TEMPLATE", text:`${ev.title} ${C.groom} & ${C.bride}`,
        dates:`${zf(d)}/${zf(end)}`, location:loc,
        details:`Anda diundang ke ${ev.title} ${C.groom} & ${C.bride}.\nLokasi: ${loc}`
      });
    }
    if (ev.dateTime === C.countdownTo && ok) { const hb = $("#hero .btn"); hb.href = cal; hb.target = "_blank"; hb.rel = "noopener"; }
    const el = document.createElement("div"); el.className = "event reveal";
    el.innerHTML = `
      <div class="datecard"><h3>${esc(ev.title)}</h3><div class="dline"></div>
        <div class="drow"><span>${esc(f({weekday:"long"}))}</span><b>${esc(f({day:"2-digit"}))}</b><span>${esc(f({month:"long"}))} ${esc(f({year:"numeric"}))}</span></div>
        <div class="dline"></div><p class="time">${esc(time)}</p>
        <a class="dlink" href="${esc(cal)}" target="_blank" rel="noopener">+ Simpan ke Google Calendar</a></div>
      ${ev.venueName ? `<h3 class="venue-name">${esc(ev.venueName)}</h3>` : ""}
      <a class="addr" href="${esc(mapUrl)}" target="_blank" rel="noopener">${esc(ev.venueAddress)}</a>
      ${ev.mapUrl ? "" : `<div class="map"><iframe loading="lazy" title="Peta lokasi ${esc(ev.title)}" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${q}&output=embed"></iframe></div>`}
      <a class="btn dark" href="${esc(mapUrl)}" target="_blank" rel="noopener">Lihat Lokasi</a>`;
    $("#events").append(el);
  });

  // Countdown
  const pad = n => String(n).padStart(2,"0");
  const setAll = (cls, v) => $$(cls).forEach(el => el.textContent = v);
  function tick(){
    const s = valid ? Math.max(0, Math.floor((date - Date.now())/1000)) : 0;
    setAll(".cd-d", Math.floor(s/86400)); setAll(".cd-h", pad(Math.floor(s%86400/3600)));
    setAll(".cd-m", pad(Math.floor(s%3600/60))); setAll(".cd-s", pad(s%60));
  }
  tick(); setInterval(tick,1000);

  // Photos (missing files are skipped)
  const load = (url, cb) => { const i = new Image(); i.onload = () => cb(i); i.src = url; };
  [["#groomImg",C.groomPhoto],["#brideImg",C.bridePhoto]].forEach(([s,u]) =>
    load(u, i => { const el = $(s); el.src = u; el.hidden = false; }));
  load(C.heroPhoto, () => { const el = $("#heroImg"); el.src = C.heroPhoto; el.hidden = false; });
  load(C.eventPhoto, () => $$(".datecard").forEach(el => el.style.setProperty("--ev", `url(${C.eventPhoto})`)));
  let shown = 0;
  C.gallery.forEach(u => load(u, i => {
    i.loading = "lazy"; i.alt = `Foto ${C.groom} & ${C.bride}`; $("#gallery").append(i);
    if (!shown++) $("#galeri").hidden = false;
  }));

  // Music + open
  const bgm = $("#bgm"), mBtn = $("#musicBtn");
  const setMusic = on => mBtn.classList.toggle("on", on);
  bgm.addEventListener("play", () => setMusic(true));
  bgm.addEventListener("pause", () => setMusic(false));
  bgm.addEventListener("error", () => { mBtn.hidden = true; });
  mBtn.onclick = () => bgm.paused ? bgm.play().catch(()=>{}) : bgm.pause();
  $("#openBtn").onclick = () => {
    $("#env").classList.add("open");
    document.body.classList.remove("locked");
    setTimeout(() => $("#env").style.display = "none", 1500);
    if (C.music) { bgm.src = C.music; mBtn.hidden = false; bgm.play().catch(()=>{}); } // dipanggil langsung dari klik agar tidak diblokir browser
    window.scrollTo(0,0);
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), {threshold:.12});
    $$(".reveal").forEach(el => io.observe(el));
  };

  if (!(C.story||[]).length) $("#story").hidden = true; // sembunyikan bila cerita kosong

  // Love story, banks, gift address
  const LOGOS = { bca:"bca", mandiri:"mandiri", nagari:"bank-nagari", seabank:"seabank", "sea bank":"seabank" };
  const logoOf = b => b.logo || (k => k ? `assets/bank/${LOGOS[k]}.svg` : "")(Object.keys(LOGOS).find(k => b.bank.toLowerCase().includes(k)));
  $("#storyText").innerHTML = (C.story || []).map(p => `<p>${esc(p)}</p>`).join("");
  load(C.storyPhoto, () => { const el = $("#storyImg"); el.src = C.storyPhoto; el.hidden = false; });
  $("#banks").innerHTML = (C.banks || []).map((b, i) => `<div class="card">${logoOf(b) ? `<img class="bl" src="${esc(logoOf(b))}" alt="${esc(b.bank)}" onerror="this.outerHTML='<small>'+this.alt+'</small>'">` : `<small>${esc(b.bank)}</small>`}<b>${esc(b.account)}</b><span>a.n. ${esc(b.holder)}</span><button class="btn dark sm" type="button" data-i="${i}">Salin Nomor</button></div>`).join("");
  $("#banks").onclick = e => { const i = e.target.dataset.i; if (i === undefined || !navigator.clipboard) return;
    navigator.clipboard.writeText(C.banks[i].account).then(() => { e.target.textContent = "Tersalin ✓"; setTimeout(() => e.target.textContent = "Salin Nomor", 1800); }); };
  if (!C.giftAddress) $("#giftCard").hidden = true;

  // Guest count only when attending
  const att = $("#rsvpForm [name=attendance]");
  att.onchange = () => $("#guestsSel").style.display = att.value === "Attending" ? "" : "none";

  // Wishes
  const wishBox = $("#wishes");
  function render(list){
    $("#wishCount").textContent = list.length;
    if(!list.length){ wishBox.innerHTML = '<p class="note">Jadilah yang pertama memberi ucapan ♡</p>'; return; }
    wishBox.textContent = "";
    list.forEach(w => {
      const d = document.createElement("div"); d.className = "wish";
      const n = document.createElement("b"); n.textContent = w.name;
      if (w.attendance) {
        const t = document.createElement("span"), ya = w.attendance === "Hadir";
        t.className = "tag " + (ya ? "ya" : "tidak"); t.textContent = ya ? "Hadir" : "Tidak hadir";
        n.append(" ", t);
      }
      const m = document.createElement("q"); m.textContent = w.message;
      d.append(n, m); wishBox.append(d);
    });
  }
  function loadWishes(){
    if(!C.rsvpEndpoint){ wishBox.innerHTML = '<p class="note">Ucapan akan tampil di sini setelah endpoint RSVP diatur.</p>'; return; }
    fetch(C.rsvpEndpoint + "?t=" + Date.now()).then(r => r.json()).then(d => render(d.wishes || []))
      .catch(() => { wishBox.innerHTML = '<p class="note">Ucapan belum dapat dimuat.</p>'; });
  }
  loadWishes(); setInterval(loadWishes, 30000);

  // RSVP submit
  $("#rsvpForm").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, msg = $("#formMsg"), btn = $("#sendBtn");
    if (f.website.value) return; // honeypot
    if (!C.rsvpEndpoint){ msg.textContent = "RSVP belum terhubung."; return; }
    const data = { name:f.name.value.trim(), attendance:f.attendance.value,
      guests: f.attendance.value === "Attending" ? f.guests.value : "0", message:f.message.value.trim(),
      from: new URLSearchParams(location.search).get("to") || "" };
    btn.disabled = true; msg.textContent = "Mengirim…";
    try {
      const r = await fetch(C.rsvpEndpoint, { method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body: JSON.stringify(data) });
      const j = await r.json(); if(!j.ok) throw new Error(j.error);
      msg.textContent = "Terima kasih! Konfirmasi Anda sudah kami terima ♡";
      f.message.value = ""; loadWishes();
    } catch(err){ msg.textContent = "Terjadi kesalahan. Silakan coba lagi."; }
    btn.disabled = false;
  };
})();
