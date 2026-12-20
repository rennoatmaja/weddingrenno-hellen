/* ============================================================
   EDIT ONLY THIS FILE to change the invitation content.
   Ganti semua "XXX". Format tanggal: ISO 8601 + zona WIB (+07:00), mis. "2027-03-20T10:00:00+07:00"
   ============================================================ */
window.WEDDING = {
  groom: "Renno",  groomTitle: "", groomFull: "Renno Dwiatmaja", groomDegree: "",  groomChildOrder: "Putra Kedua dari",
  bride: "Hellena",  brideTitle: "", brideFull: "Hellena Dewi Permatasari", brideDegree: "",  brideChildOrder: "Putri Pertama dari",
  groomFather: "Kaserin (Alm.)", groomMother: "Erna Setyawati",
  brideFather: "Dahlan (Alm.)", brideMother: "Lina Herlina",
  groomInstagram: "@separoakudukun", brideInstagram: "", hashtag: "",

  countdownTo: "2027-01-16T15:30:00+07:00", // samakan dengan tanggal acara utama
  events: [
    { title: "Akad Nikah", dateTime: "2027-01-16T15:30:00+07:00", durationHours: 1, venueName: "Kajene Forest", venueAddress: "Jl. Siliwangi Cigembang No.50, Purwawinangun, Kec. Kuningan, Kabupaten Kuningan, Jawa Barat", mapUrl: "https://maps.app.goo.gl/8UYj1WtHPibL86F29" },
    { title: "Resepsi",    dateTime: "2027-01-16T16:00:00+07:00", durationHours: 3, venueName: "Kajene Forest", venueAddress: "Jl. Siliwangi Cigembang No.50, Purwawinangun, Kec. Kuningan, Kabupaten Kuningan, Jawa Barat", mapUrl: "https://maps.app.goo.gl/8UYj1WtHPibL86F29" }
  ],

  banks: [ { bank: "BCA", account: "7145059585", holder: "Renno Dwiatmaja" } ],
  giftAddress: "",

  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbz8RxUgljBX9FskIJs3zJni25hHbbxMTe10CsUspJXljoqdT8jqnuP_cRR_jCgCkmw/exec", // tempel URL Web App Apps Script (berakhir /exec)

  story: [],

  // file yang tidak ada dilewati otomatis
  heroPhoto: "assets/photos/hero.jpg", groomPhoto: "assets/photos/groom.jpg", bridePhoto: "assets/photos/bride.jpg",
  storyPhoto: "assets/photos/story.jpg", eventPhoto: "assets/photos/event.jpg",
  gallery: ["assets/photos/1.jpg","assets/photos/2.jpg","assets/photos/3.jpg"],
  music: "assets/music/music.mp3"
};
