/* =====================================================
   ONE FILE FOR ALL CONTENT
   The website (index.html) and the CV (cv.html → cv.pdf) both read this file.
   Change something here and both update; cv.pdf is rebuilt automatically on GitHub.
   ===================================================== */

/* PROFILE: who you are, experience and education (used by the About section and the CV) */
const PROFILE = {
  name: "Maxmuler Sarker Sunam",
  title: "Multimedia Producer · Video, Design, Music, Web & AI",
  location: "Khulna, Bangladesh",
  email: "sunamsarker98@gmail.com",
  phone: "+880 1984-469770",
  whatsapp: "wa.me/8801984469770",
  website: "maxxmuler.github.io/maxmuler-studio",
  github: "github.com/Maxxmuler",
  facebook: "facebook.com/share/1KLMLvj8Pr",
  summary: "Multimedia producer and Online Editing and Digital Music Supervisor at Shushilan, an NGO in Khulna. I make documentaries, event and awareness films, graphic design, music and live sound, plus websites and apps built with AI. My films are shot on a smartphone and finished in Adobe Premiere Pro, After Effects, Photoshop and Illustrator. I'm also a tabla performer and teacher, and I'm completing a Master's in Management.",
  // newest first; "cv:false" hides a line from the CV
  experience: [
    {when:"2024 – now", role:"Online Editing and Digital Music Supervisor", org:"Shushilan (NGO), Khulna",
     points:["Produce the organisation's documentaries, event, awareness and AI films","Create social media content, publication illustrations and event graphics","Run sound systems and technical support at programmes and field campaigns"]},
    {when:"2022 – 2024", role:"Performer & Audio-Visual Editor", org:"Rupantar (NGO), Khulna",
     points:["Performed in folk pot shows and theatre productions","Edited audio-visual content and documentaries; handled reporting and technical issues"]},
    {when:"2020", role:"Awareness Campaign Performer", org:"Shushilan (NGO), Khulna", points:["Arranged and managed awareness campaigns"]},
    {when:"2019", role:"Computer Operator", org:"Fair Travel Ltd., Dhaka", points:["MS Office and office documentation"]},
    {when:"2018", role:"Supervisor", org:"Piyal Decorator, Khulna", points:["Managed decoration workers and work sites"]},
    {when:"2016 – 2017", role:"Computer Operator", org:"Nagar Hut Stationery, Khulna", points:["Sales and print design"]},
    {when:"Ongoing", role:"Tabla Instructor & Freelance Editor", org:"Music academies in Khulna · Maxmuler Studio", points:["Teach tabla; edit videos on contract for organisations"]}
  ],
  education: [
    {when:"Ongoing", what:"Master's in Management", where:"Final year"},
    {when:"2022", what:"BBS, Business Studies", where:"Govt. Hazi Muhammad Muhsin College"},
    {when:"2019", what:"HSC, Business Studies", where:"Govt. Hazi Muhammad Muhsin College"},
    {when:"2015", what:"SSC, Business Studies", where:"St. Paul's High School"}
  ],
  training: [
    {when:"2015, 2018", what:"Christian Formation and Human Development Training", where:"Youth Commission"}
  ]
};

/* =====================================================
   WORK, SKILLS & TOOLKIT
   video: YouTube link (https://youtu.be/ID or https://www.youtube.com/watch?v=ID)
          or Google Drive link (https://drive.google.com/file/d/ID/view)
   img:   thumbnail image path/URL ("" = colour cover)
   live:  website / app link (for web & app projects)
   downloads: [{label, note, url}] install files for apps (hosted on GitHub Releases)
   ===================================================== */
const SHOWREEL = "https://drive.google.com/file/d/1Oyjnrs-V07K1IMRRo0Kh1A4YKnWfFgyp/view"; // your best video link (YouTube or Drive)

const WORKS = [
  {cat:"Documentary", feat:true, title:"Amar Ganer Tori: The Boat of My Songs", client:"Documentary · 2026",
   problem:"Tell a music-led human story with the depth of a full documentary.",
   action:"Story development, interviews, filming, editing, colour grading and sound design. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A full-length documentary film, Amar Ganer Tori.",
   tags:["Documentary","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1skTG5m-gCPNrnfdAJm9QBYjpaAZQVDI9/view", img:"", live:"", g:["#22e4ff","#8b5cff"]},
  {cat:"Commercial", title:"Atik Air: Brand Promo", client:"Atik Air · Commercial",
   problem:"Promote a travel brand with a short video that builds trust and drives enquiries.",
   action:"Concept, editing, motion graphics, brand titles and music for social media. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A promotional video for Atik Air's online channels.",
   tags:["Commercial","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1AE8JtzzmFjPkOv5hNSQlbtrJd2MfRp6M/view", img:"", live:"", g:["#22a6ff","#ffb347"]},
  {cat:"Documentary", title:"Shushilan Day 2025: The Documentary", client:"Shushilan · 2025",
   problem:"Tell the story of a year of the organisation's work in one film for staff, partners and guests.",
   action:"Story structure, interviews, field and event footage, editing, colour, music and titles. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A full-length documentary presented on Shushilan Day 2025.",
   tags:["Documentary","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/13R3VUeXOwvFO5LIWo5MYaR9yRnkA3F7m/view", img:"", live:"", g:["#8b5cff","#22e4ff"]},
  {cat:"Event", title:"Upokulbondhu Day 2026", client:"Shushilan · 2026",
   problem:"Capture a coastal community day and turn it into a film people want to share.",
   action:"Event coverage, interviews, editing, motion titles and music. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"An event film documenting Upokulbondhu (Friends of the Coast) Day 2026.",
   tags:["Event film","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1Oyjnrs-V07K1IMRRo0Kh1A4YKnWfFgyp/view", img:"", live:"", g:["#22e4ff","#1a5cff"]},
  {cat:"Awareness", title:"Sugar, the Silent Killer", client:"Shushilan Head Office · 2026",
   problem:"Make a health message clear and memorable for a general audience.",
   action:"Scripting, shooting, editing, graphics and sound design. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A health awareness film produced for the head office programme.",
   tags:["Awareness","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1ndj6y3CgT4seqwr2tP9ZfJKeIZ3xVEzD/view", img:"", live:"", g:["#ff3d8b","#ffb347"]},
  {cat:"Awareness", title:"We Don't Eat Sugar", client:"Shushilan Head Office · 2026",
   problem:"Follow up the sugar awareness message with a positive, relatable story of change.",
   action:"Scripting, filming staff stories, editing, graphics and music. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A second awareness film for the head office health programme.",
   tags:["Awareness","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1Nqvs2OZe0VXJo0w-VjtU_L9iIVAJyRBY/view", img:"", live:"", g:["#3dffa8","#22a6ff"]},
  {cat:"Music", title:"Hridoye Bajao Banshi: Monthly Music Show", client:"Upokulbondhu · Hridoye Bosobas channel",
   problem:"Run a monthly live music programme that brings artists and audiences together.",
   action:"Musician on stage and technical lead behind it: sound setup and live mix, multi-camera phone shooting, editing in Premiere Pro and graphics in After Effects and Photoshop.",
   result:"14+ episodes published, with themed editions such as the Love episode.",
   tags:["Musician","Technical lead","Live sound","Series"], video:"https://www.youtube.com/watch?v=eFOO0ZZs2bg", img:"", live:"", g:["#ff3d8b","#ffb347"]},
  {cat:"Documentary", title:"The Footprints on the Path", client:"Upokulbondhu · Documentary",
   problem:"Honour the work of the Upokulbondhu (Friends of the Coast) movement in a single film.",
   action:"Interviews, field footage, editing, colour and music.",
   result:"A documentary about Upokulbondhu published on the organisation's channel.",
   tags:["Documentary","Coastal","Storytelling"], video:"https://www.youtube.com/watch?v=ccDCOZyuITw", img:"", live:"", g:["#22a6ff","#3dffa8"]},
  {cat:"Awareness", title:"Chashir Ghame: Farming Photo-Drama", client:"Shushilan · Agriculture",
   problem:"Explain good farming practice to rural audiences in a way that feels like a story, not a lecture.",
   action:"Photo-drama concept, shooting, voice, sequencing and sound in Premiere Pro.",
   result:"An agricultural photo-drama for farmer outreach.",
   tags:["Photo-drama","Agriculture","Behaviour change"], video:"https://www.youtube.com/watch?v=93tjhcdv_VA", img:"", live:"", g:["#3dffa8","#ffb347"]},
  {cat:"Event", title:"Gaaner Tori: Talk Show", client:"Hridoye Bosobas channel · Series",
   problem:"Create a music talk show that goes behind the songs and the artists.",
   action:"Studio setup, sound, multi-camera recording and editing.",
   result:"A multi-episode talk show series on the organisation's channel.",
   tags:["Talk show","Music","Studio"], video:"https://www.youtube.com/watch?v=ESFqFcBi2S0", img:"", live:"", g:["#ffb347","#8b5cff"]},
  {cat:"Music", title:"Prane Prane Mil Kore Dao", client:"Music video · 2026",
   problem:"Bring a song of unity to the screen with visuals that match its emotion.",
   action:"Music video editing, rhythm cutting, colour and audio mix. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A music video combining song, performance and organisational footage.",
   tags:["Music video","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1NXPXghSPPda6GNxPGi1EgRUQnwPHrcHS/view", img:"", live:"", g:["#ff3d8b","#8b5cff"]},
  {cat:"AI", title:"AI Film for Shushilan Day 2026", client:"Shushilan · 2026",
   problem:"Create a fresh, eye-catching film for the day on a tight timeline.",
   action:"AI-generated visuals and voice, combined and finished in Premiere Pro. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"An AI-assisted video produced for Shushilan Day 2026.",
   tags:["AI video","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1wgUBOdcR9mDoo9hO4o3mKwjb3uAwACtD/view", img:"", live:"", g:["#8b5cff","#3dffa8"]},
  {cat:"Event", title:"Pohela Boishakh 1433", client:"Shushilan Head Office · 2026",
   problem:"Share the colour and energy of the Bengali New Year celebration.",
   action:"Multi-moment coverage and a short, fast-paced edit with music. Shot on a smartphone; edited in Premiere Pro, motion graphics in After Effects, artwork in Photoshop and Illustrator.",
   result:"A short celebration film of Pohela Boishakh 1433 at the head office.",
   tags:["Culture","Shot on phone","Premiere Pro","After Effects","Photoshop","Illustrator"], video:"https://drive.google.com/file/d/1xSvRlwCyj8XNcH9ip99C354OX-SwIXnH/view", img:"", live:"", g:["#ffb347","#ff3d8b"]},
  {cat:"Channel", title:"Kenobaz: The Why Channel", client:"YouTube channel · Creator",
   problem:"Turn everyday \"why?\" questions into short, fun videos people want to watch and share.",
   action:"Channel concept, research, scripting, voice, editing, motion graphics and thumbnails, made with Premiere Pro, After Effects, Photoshop and Illustrator.",
   result:"A growing Bangla explainer channel that makes curiosity entertaining.",
   tags:["YouTube","Explainer","Scripting","Thumbnails"], video:"", img:"https://yt3.googleusercontent.com/HMtdw-EBp3qzAOI9uq40cBlQZPpiHXlOBzVvzgAjpe9aT4CWqgmbMOwyyj08ZidZog96TFbJMA=s900-c-k-c0x00ffffff-no-rj", live:"https://www.youtube.com/@Kenobaz", g:["#ffb347","#ff3d8b"]},
  {cat:"Music", title:"Max Muler: Tabla & Music", client:"YouTube channel · Musician",
   problem:"Share live tabla performance and rhythm with a wider audience.",
   action:"Performance, audio recording and mixing, video editing and channel branding.",
   result:"A music channel featuring professional tabla playing.",
   tags:["Tabla","Live music","Audio mix","YouTube"], video:"", img:"https://yt3.googleusercontent.com/r9bvJK93DAJhB_mecL_52HBJGZfvlGvJ924hyJwwdainHhBP6DgaSN4DibpGWYs1rQ443dNBB8k=s900-c-k-c0x00ffffff-no-rj", live:"https://www.youtube.com/@MaxmulerS", g:["#8b5cff","#ff3d8b"]},
  {cat:"Music", title:"Learn Tabla the Easy Way", client:"YouTube lesson series · 8 episodes",
   problem:"Make tabla easy to learn at home for complete beginners.",
   action:"Teaching, performance, multi-angle phone filming, audio recording, editing and on-screen titles in Premiere Pro, with thumbnails in Photoshop.",
   result:"An 8-part step-by-step tabla course, from the basics to taal Kaharba.",
   tags:["Tabla","Education","Series","Shot on phone"], video:"https://www.youtube.com/watch?v=uxjHVQGtkUY&list=PLT57sinu3tsA4PXfIUWUX2L11v5XqaenV", img:"", live:"https://www.youtube.com/playlist?list=PLT57sinu3tsA4PXfIUWUX2L11v5XqaenV", g:["#ffb347","#8b5cff"]},
  {cat:"Channel", title:"Hridoy Bhumir Gaan", client:"YouTube music channel · Songs of the Heartland",
   problem:"Give a group of dedicated artists a home online for songs of life, people and the world.",
   action:"Music production, tabla and percussion, audio mixing, video shooting on phone and editing in Premiere Pro, with channel art in Photoshop and Illustrator.",
   result:"A music channel sharing folk and life-affirming songs with a growing audience.",
   tags:["Music","Folk","Audio mix","YouTube"], video:"", img:"https://yt3.googleusercontent.com/7dxU6o0uZYaqD__3pCXrFx_Moxtoav47Z43y5gJkyfzk7ALvv5QrrmiTYdViOoMjdPU5Zqfw=s900-c-k-c0x00ffffff-no-rj", live:"https://www.youtube.com/@hridoybhumirgaan", g:["#3dffa8","#ffb347"]},
  {cat:"Web", title:"Maxmuler Studio Portfolio", client:"Personal project · 2026",
   problem:"Build a portfolio that feels as creative as the work it shows.",
   action:"Design and front-end development: interactive starfield, 3D, sound, touch and tilt effects.",
   result:"This website: fast, responsive and hosted on GitHub Pages.",
   tags:["HTML/CSS/JS","Interaction","GitHub Pages"], video:"", img:"", live:"https://github.com/Maxxmuler/maxmuler-studio", g:["#22e4ff","#8b5cff"]},
  {cat:"App", title:"Max Mini Studio", client:"Desktop & Android app · 2026",
   problem:"Record and stream programmes with a simple studio tool that works on both PC and phone.",
   action:"Designed and built an OBS-style recording and streaming app with Electron and Node.js for Windows, plus an Android APK, with its own virtual camera and Maxmuler branding.",
   result:"A working studio app (version 2.3) installed and used for live programme recording.",
   tags:["Electron","Node.js","Android","Streaming"], video:"", img:"", live:"",
   downloads:[{label:"Windows", note:"v2.3.1 · 159 MB", url:"https://github.com/Maxxmuler/maxmuler-studio/releases/download/apps-v1/Max-Mini-Studio-Setup-2.3.1.exe"},{label:"Android", note:"11 MB", url:"https://github.com/Maxxmuler/maxmuler-studio/releases/download/apps-v1/Max-Mini-Studio-Android.apk"}], g:["#22e4ff","#3dffa8"]},
  {cat:"App", title:"Offline Video Editor for Android", client:"Shushilan · App",
   problem:"Give field staff a free video editor that works on low-cost phones without internet.",
   action:"Built an Android app in Kotlin with timeline editing, smart tools and on-device English speech-to-subtitle using a bundled Vosk model, so no data leaves the phone.",
   result:"A free, fully offline editor with installation and device-compatibility guides.",
   tags:["Android","Kotlin","Offline AI","Subtitles"], video:"", img:"", live:"",
   downloads:[{label:"Android", note:"v1.0.0 · 55 MB", url:"https://github.com/Maxxmuler/maxmuler-studio/releases/download/apps-v1/Shushilan-Video-Editor-1.0.0.apk"}], g:["#8b5cff","#22a6ff"]},
  {cat:"Web", title:"Lyricist: Song-Lyrics Platform", client:"Web platform · 2026",
   problem:"Give lyricists and singers one place to publish songs, recordings and competitions in Bangla and English.",
   action:"Built a full Laravel 12 and MySQL platform: song and audio library, recordings, search, competitions, visitor analytics, SEO and a secure admin panel, packaged for cPanel hosting.",
   result:"A complete, deployable lyrics website with its own admin dashboard.",
   tags:["Laravel","PHP","MySQL","Bilingual"], video:"", img:"", live:"", g:["#ffb347","#22e4ff"]},
];
const SKILLS = ["Smartphone Filmmaking","Video Editing","Documentary","Graphic Design","Motion Graphics","Audio & Music","Mixing & Mastering","Tabla","Live Sound","Script Writing","Web Development","App Development","AI Creative","AI Voice-over","Digital Campaigns","YouTube Content","Events & Culture"];

/* TOOLKIT: [app, level 40-95, note] — level words: 95 Expert · 80 Advanced · 60 Intermediate · 40 Basic */
const KIT = [
  {t:"Video & Motion", k:"Film", sum:"Documentaries, event films and reels, shot on a phone and finished in Premiere Pro.", items:[
    ["Adobe Premiere Pro",95,"Main editor · 999+ project files, every film on this site"],
    ["Smartphone cinematography",95,"All films shot on a phone"],
    ["Adobe After Effects",80,"Titles & motion graphics, with Red Giant Magic Bullet and aescripts plug-ins"],
    ["OBS Studio",80,"Live streams and Zoom programme recording"],
    ["CapCut",60,"Quick reels and shorts"],
    ["DaVinci Resolve",60,"Colour grading"],
    ["HandBrake · FFmpeg",60,"Encoding and delivery"],
    ["Maxon Cinema 4D",40,"3D basics"]]},
  {t:"Graphic Design", k:"Design", sum:"Banners, posters, invitations, thumbnails and Bangla print layout.", items:[
    ["Adobe Illustrator",95,"Banners, posters, invitations, song books · 300+ AI/EPS files"],
    ["Adobe Photoshop",80,"Thumbnails, photo editing, compositing · 75+ PSD files"],
    ["Bangla typography",95,"Bijoy Bayanno, SutonnyMJ and Unicode Bangla layout"],
    ["Canva",80,"Fast social graphics"]]},
  {t:"Music Production", k:"Studio", sum:"Recording, arranging, vocal tuning, mixing and mastering.", items:[
    ["PreSonus Studio One",95,"Main DAW · 500+ song projects"],
    ["Steinberg Cubase",80,"Recording & arranging (Cubase 5 to 13)"],
    ["FL Studio",60,"Beat making · 90 projects"],
    ["Celemony Melodyne · Antares Auto-Tune",80,"Vocal tuning"],
    ["Waves · iZotope Ozone & Nectar · FabFilter · soothe2",80,"Mixing and mastering"],
    ["Kontakt · Nexus · Stylus RMX · MODO Bass",80,"Virtual instruments"]]},
  {t:"Live Sound & Stage", k:"Live", sum:"Sound and multi-camera recording for live shows and events.", items:[
    ["Live mixing",80,"Monthly music shows and organisational events"],
    ["Dante · Focusrite RedNet",60,"Networked audio for stage and studio"],
    ["Multi-camera live recording",80,"Talk shows and concerts"]]},
  {t:"Web & App", k:"Code", sum:"Websites, a Laravel platform, desktop and Android apps.", items:[
    ["HTML · CSS · JavaScript",80,"Portfolio, wedding and invitation sites"],
    ["PHP · Laravel · MySQL",60,"Song-lyrics website with admin panel"],
    ["Node.js · Electron",60,"Max Mini Studio desktop app"],
    ["Android · Kotlin",60,"Offline video-editor app"],
    ["Python",60,"Speech-to-text and automation tools"],
    ["Git · GitHub Pages",60,"Version control and hosting"]]},
  {t:"AI Tools", k:"Lab", sum:"AI scripts, voice-over, subtitles and visuals.", items:[
    ["ChatGPT · Claude · Gemini",95,"Scripts, research, code and content"],
    ["ElevenLabs · Edge TTS",80,"Bangla & English AI voice-over"],
    ["Whisper",80,"Speech-to-text and subtitles"],
    ["Gemini · Grok image & video",80,"AI visuals for films and campaigns"]]},
  {t:"Office & Communication", k:"Office", sum:"Reports, presentations, PDFs and online meetings.", items:[
    ["Microsoft Word",95,"Reports, scripts, schedules"],
    ["Microsoft PowerPoint",80,"Event and programme presentations"],
    ["Microsoft Excel",60,"Lists, budgets, video databases"],
    ["PDF editing (Nitro · Foxit)",80,""],
    ["Zoom · Telegram",80,"Online meetings and programme recording"],
    ["Microsoft Visio · Project",40,""]]},
  {t:"Instruments", k:"Music", sum:"Tabla performer and teacher; plays six more instruments.", items:[
    ["Tabla",95,"Performer and instructor"],
    ["Harmonium",80,""],
    ["Keyboard",80,""],
    ["Flute",60,""],
    ["Guitar · Ukulele · Mandolin",60,""]]},
  {t:"Languages & Writing", k:"Words", sum:"Bangla and English, plus drama and documentary scripts.", items:[
    ["Bangla",95,"Native"],
    ["English",80,"Reading & writing excellent, speaking good"],
    ["Script writing",80,"Drama, documentary and voice-over scripts"]]}
];
