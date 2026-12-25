/*
  DAR LIST — edit this file to add your Dars, then rebuild the APK.

  Each Dar has:
    country   – country name, e.g. "India"
    city      – city / area name, e.g. "Kozhikode"
    name      – name of the Dar
    address   – street address (optional)
    photos    – list of pictures, e.g. ["photos/dar1.jpg", "photos/dar1b.jpg"] (files go in assets/photos); the first is the cover
    lat, lng  – map coordinates (right-click the spot in Google Maps to copy them)
    mapLink   – OR a Google Maps share link instead of lat/lng (optional)
    amir      – { name, phone, whatsapp, photo }  (the Masool; photo like "photos/masool1.jpg")  (phone with country code, e.g. "+91 98470 00000")
    notes     – timings or any other note (optional)

  updateUrl: optional link to a JSON file with { "dars": [ ... ] } in the same format.
  If set, the app downloads the newest list when online, so you can update
  the Dars without sending a new APK.
*/
window.DAR_CONFIG = {
  appTitle: "Al-Wisal",
  appTitleAr: "الوصال",
  appVersion: 21,   // raise this with android:versionCode for every new APK
  countries: ["Saudi Arabia", "India", "Misr"],   // always listed in Find Dar
  showMasool: false,   // Masool name, number, Call and WhatsApp hidden (Muhammed, 2026-12-24); set true to show
  showFindDar: true,   // set to false to hide Find Dar again
  webVersion: 62,   // raise this for every design update (index.html and small files), no new APK needed
  updateUrl: "https://raw.githubusercontent.com/muhammedmammu404-cpu/al-wisal/main/update.json"
};

/*
  CITY PICTURES — shown when someone opens a city (the globe dives in, then this picture opens out).
  Key is "Country/City". Without one, the cover photo of a Dar in that city is used.
*/
window.CITIES = {
  // "Saudi Arabia/Dammam": "photos/dammam.jpg"
};

window.DARS = [
 {
  "country": "Saudi Arabia",
  "city": "Dammam",
  "name": "Maqarul kiram Dammam",
  "address": "",
  "photos": [
   "https://raw.githubusercontent.com/muhammedmammu404-cpu/al-wisal/main/photos/maqarul-kiram-dammam.jpg"
  ],
  "lat": 26.446827,
  "lng": 50.08129,
  "amir": {
   "name": "",
   "phone": "",
   "whatsapp": "",
   "photo": ""
  },
  "notes": ""
 }
];
