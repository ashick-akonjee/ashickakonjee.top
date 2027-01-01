/* =========================================================
   EDIT THIS FILE to put your own content on the site.
   (Ei file-ta edit korlei site-e apnar nam, video, project shob bodlabe.)

   Every project/video item supports:
     title    – name of the work
     tag      – small label, e.g. "30s · TVC"
     format   – "v" = vertical 9:16 card, "h" = horizontal 16:9 card
     thumb    – poster image path, e.g. "assets/tvc/coffee.jpg"  (optional)
     preview  – short muted .mp4 that plays on hover          (optional)
     video    – full video link: YouTube, Vimeo, Google Drive or .mp4
     mp4      – light copy of the video inside assets/videos/, plays first   (optional)
                (1080p, under 25 MB; if it is missing, the "video" link plays instead)
     hue      – 0-360, colour of the placeholder until you add a thumb
   ========================================================= */

window.PORTFOLIO = {
  name: "Ashick Akonjee",
  role: "AI commercials | AI medical animation | AI long form video",
  headline: "AI Commercial Production Specialist | AI TVC Creator",
  location: "Dhaka, Bangladesh",
  email: "ashick.akonjee@gmail.com",
  whatsapp: "8801711895076", // country code + number, no +. Leave empty to hide.
  whatsappMessage: "Hi Ashick, I saw your portfolio and would like to talk about a project.",
  // Contact form: paste your free Web3Forms access key here (web3forms.com) so
  // form messages arrive in your inbox. Empty "" = the form opens the visitor's email app.
  formKey: "8adfaa4c-f044-46ca-96b7-9224ae62c6a0",
  showreel: "",             // YouTube / Vimeo / mp4 link of your showreel

  // Empty "" = icon hidden. Supported: instagram, youtube, vimeo, linkedin, facebook, tiktok, behance
  socials: {
    linkedin: "https://www.linkedin.com/in/ashickakonjee",
    instagram: "",
    youtube: "",
    facebook: "",
    vimeo: ""
  },

  about: [
    "I'm Ashick, an AI video creator based in Dhaka. My focus is AI commercials and AI medical animation. I make TVCs, product ads and social campaigns for brands, and animated videos that explain health topics to patients.",
    "I've been making AI videos for the last year and a half. For the past year, I've been creating AI commercials at a Bangladeshi ad agency. I also make long-form videos for YouTube and podcasts.",
    "I handle each project from start to finish. I write the prompts, design the key frames, turn them into moving shots, add the English or Bengali voiceover and cut the final edit myself. You work with one person the whole way through.",
    "I graduated in Computer Science from Southeast University in 2016. Before AI video, I spent six and a half years in 2D graphic design and sales operations at a US-based company that sells customized products. That's where I learned to hit deadlines, care about the small details and keep clients in the loop, and I still work that way today."
  ],

  facts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Focus", value: "AI commercials, AI medical animation" },
    { label: "Education", value: "Computer Science, Southeast University (2016)" },
    { label: "Honour", value: "Best Photography Award, Southeast University (2015)" }
  ],

  // Client brands (all delivered projects). Shown as wordmarks scrolling under the hero, in this order.
  // To use a real logo instead, add e.g. logo: "assets/logos/banglalink.png" (transparent PNG/SVG).
  clients: [
    { name: "Banglalink", logo: "" },
    { name: "ACI Rapid", logo: "" },
    { name: "Mithai", logo: "" },
    { name: "Zeros", logo: "" },
    { name: "Glitter", logo: "" },
    { name: "Kidstar", logo: "" },
    { name: "Staysafe", logo: "" },
    { name: "Activo", logo: "" },
    { name: "Dentin", logo: "" },
    { name: "Livana", logo: "" },
    { name: "RFL Water Pump", logo: "" },
    { name: "Property Lifts", logo: "" },
    { name: "Property Generator", logo: "" },
    { name: "Property Forklift", logo: "" },
    { name: "Property Solar", logo: "" },
    { name: "PDL HVAC", logo: "" },
    { name: "Safemet", logo: "" }
  ],

  /* logo files live in assets/tools/ (leave logo "" to show the name only) */
  tools: [
    { name: "Claude",          logo: "assets/tools/claude.svg" },
    { name: "Claude Code",     logo: "assets/tools/claudecode.svg" },
    { name: "GPT Image",       logo: "assets/tools/openai.svg" },
    { name: "Seedream",        logo: "assets/tools/bytedance.svg" },
    { name: "Nano Banana",     logo: "assets/tools/nanobanana.svg" },
    { name: "Seedance",        logo: "assets/tools/bytedance.svg" },
    { name: "Kling",           logo: "assets/tools/kling.svg" },
    { name: "Google Omni",     logo: "assets/tools/google.svg" },
    { name: "ElevenLabs",      logo: "assets/tools/elevenlabs.svg" },
    { name: "Suno",            logo: "assets/tools/suno.svg" },
    { name: "DaVinci Resolve", logo: "assets/tools/davinciresolve.svg" }
  ],

  /* ---------- AI TVC (each group = one carousel row) ---------- */
  tvc: [
    {
      group: "Product TVC",
      items: [
        {
          title: "Staysafe · Dance Practice", tag: "Product TVC", format: "h", hue: 290,
          thumb: "assets/thumbs/staysafe-dance-practice.jpg",
          preview: "",
          mp4: "assets/videos/staysafe-dance-practice.mp4",
          video: "https://drive.google.com/file/d/1PzyHsga1rVaLrGDS7SBP1aatwcBMtqYp/view?usp=drive_link"
        },
        {
          title: "Activo Energy · Football", tag: "Product TVC", format: "h", hue: 200,
          thumb: "assets/thumbs/activo-energy-football.jpg",
          preview: "",
          mp4: "assets/videos/activo-energy-football.mp4",
          video: "https://drive.google.com/file/d/1QOy2-i8xGhCj5vwQteneeUVO-v_p57jK/view?usp=drive_link"
        },
        {
          title: "Glitter Antibacterial · Robot Wife", tag: "Product TVC · Vertical", format: "v", hue: 140,
          thumb: "assets/thumbs/glitter-robot-wife.jpg",
          preview: "",
          mp4: "assets/videos/glitter-robot-wife.mp4",
          video: "https://drive.google.com/file/d/1_3fsiFj1_mtvjE74v_XttuilEaKpGkOo/view?usp=drive_link"
        },
        {
          title: "Glitter Antibacterial · Durga Puja", tag: "Festive TVC", format: "h", hue: 30,
          thumb: "assets/thumbs/glitter-durga-puja.jpg",
          preview: "",
          mp4: "assets/videos/glitter-durga-puja.mp4",
          video: "https://drive.google.com/file/d/1FMtrkyVtYaLHFJyPiF0ez6AYgCbWRRVr/view?usp=drive_link"
        },
        {
          title: "Staysafe · Office Presentation", tag: "Product TVC", format: "h", hue: 290,
          thumb: "assets/thumbs/staysafe-office-presentation.jpg",
          preview: "",
          mp4: "assets/videos/staysafe-office-presentation.mp4",
          video: "https://drive.google.com/file/d/1aNpuJfIKY_2xvqL1oqAaUt6QA0EibLxe/view?usp=drive_link"
        },
        {
          title: "Kidstar Baby Diaper · Desert to Sea", tag: "Product TVC · Vertical", format: "v", hue: 36,
          thumb: "assets/thumbs/kidstar-desert-to-sea.jpg",
          preview: "",
          mp4: "assets/videos/kidstar-desert-to-sea.mp4",
          video: "https://drive.google.com/file/d/1F8hagdUrSKy4diBlO7JlErrrHRvsoA--/view?usp=drive_link"
        },
        {
          title: "Kidstar Baby Diaper · Baby Race", tag: "Product TVC", format: "h", hue: 36,
          thumb: "assets/thumbs/kidstar-baby-race.jpg",
          preview: "",
          mp4: "assets/videos/kidstar-baby-race.mp4",
          video: "https://drive.google.com/file/d/1dcMcQ1MPzLQXxhUs8w84ILX8KTH9qQ1v/view?usp=drive_link"
        }
      ]
    },
    {
      group: "Character & animated TVC",
      items: [
        {
          title: "Kidstar · Aladdin", tag: "Animated TVC", format: "h", hue: 36,
          thumb: "assets/thumbs/kidstar-aladdin.jpg",
          preview: "",
          mp4: "assets/videos/kidstar-aladdin.mp4",
          video: "https://drive.google.com/file/d/1AdcT5gL4AP-IVrujMFN7tRfW4Ib-fXz9/view?usp=sharing"
        },
        {
          title: "Glitter Antibacterial · Kitchen Courtroom", tag: "Animated TVC", format: "h", hue: 140,
          thumb: "assets/thumbs/glitter-kitchen-courtroom.jpg",
          preview: "",
          mp4: "assets/videos/glitter-kitchen-courtroom.mp4",
          video: "https://drive.google.com/file/d/1N5NQscvma8I3ODNB6McIDOOw0gCrK12v/view?usp=drive_link"
        }
      ]
    }
  ],

  /* ---------- AI Medical Animation: featured videos (2-column cards, same as the commercial cases) ---------- */
  medical: [
    {
      client: "5 Acne Myths",
      type: "Medical animation",
      desc: "An animated explainer on five acne myths that keep skin from clearing.",
      meta: { Topic: "Skin health", Platform: "YouTube", Format: "16:9" },
      frames: [{ thumb: "assets/thumbs/medical-acne-myths.jpg", hue: 170 }],
      video: "https://youtu.be/b5GfC26tNLI"
    },
    {
      client: "Adult ADHD Evaluation",
      type: "Medical animation",
      desc: "An animated explainer on what happens in an adult ADHD evaluation.",
      meta: { Topic: "Mental health", Platform: "YouTube", Format: "16:9" },
      frames: [{ thumb: "assets/thumbs/medical-adult-adhd.jpg", hue: 255 }],
      video: "https://youtu.be/QXZNiMirI6c"
    }
  ],

  /* ---------- AI Medical Animation: carousel rows (same as the TVCs) ---------- */
  animation: [
    {
      group: "Skin & hair care patient education",
      items: [
        { title: "Skin Care Products", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-skin-care-products.jpg", preview: "",
          mp4: "assets/videos/medical-skin-care-products.mp4",
          video: "https://drive.google.com/file/d/1wumzvLeQdoRFWq5CySbur2CXPtJzGbz9/view?usp=sharing" },
        { title: "Children Skin Care", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-children-skin-care.jpg", preview: "",
          mp4: "assets/videos/medical-children-skin-care.mp4",
          video: "https://drive.google.com/file/d/1AA6PMR7Cw3dg3-HRqa0GFXAIZmv-y1UW/view?usp=sharing" },
        { title: "Men's Skin Care", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-mens-skin-care.jpg", preview: "",
          mp4: "assets/videos/medical-mens-skin-care.mp4",
          video: "https://drive.google.com/file/d/1y0n99DzE5UrmpVloXLjmxgOYeVq8NHT9/view?usp=sharing" },
        { title: "Women's Skin Care", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-womens-skin-care.jpg", preview: "",
          mp4: "assets/videos/medical-womens-skin-care.mp4",
          video: "https://drive.google.com/file/d/1zoWyyo1U-XysxU1rf2WcpBI6vSoerrXk/view?usp=sharing" },
        { title: "Nail Care", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-nail-care.jpg", preview: "",
          mp4: "assets/videos/medical-nail-care.mp4",
          video: "https://drive.google.com/file/d/1S2HFNa5R8arBaJlOBZaxmCxWs8ebxecB/view?usp=sharing" },
        { title: "Skin Pigmentation", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-skin-pigmentation.jpg", preview: "",
          mp4: "assets/videos/medical-skin-pigmentation.mp4",
          video: "https://drive.google.com/file/d/1wVWx_329SYteOHR_V4QX0GTIuh8sFvCV/view?usp=sharing" },
        { title: "White Skin: Causes & Treatment", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-white-skin.jpg", preview: "",
          mp4: "assets/videos/medical-white-skin.mp4",
          video: "https://drive.google.com/file/d/1XvD5aWNyWbjP63YrWri0bzgTVc1oojX7/view?usp=sharing" },
        { title: "Sunscreen · Patient Education", tag: "Medical animation", format: "h", hue: 200,
          thumb: "assets/thumbs/medical-sunscreen.jpg", preview: "",
          mp4: "assets/videos/medical-sunscreen.mp4",
          video: "https://drive.google.com/file/d/1qO79Z-02hBNnHrF3fYd60qsI60_ug72S/view?usp=sharing" }
      ]
    }
  ],

  /* ---------- Commercial cases (2-column cards) ---------- */
  commercials: [
    {
      client: "Banglalink · Asche Starlink",
      type: "Brand commercial",
      desc: "A speedboat heads out to the deep sea, and the phone still finds St. Martin's Island. A teaser for Starlink coming to Banglalink.",
      meta: { Brand: "Banglalink", Film: "Asche Starlink", Format: "16:9 TVC" },
      frames: [{ thumb: "assets/thumbs/banglalink-asche-starlink.jpg", hue: 200 }],
      mp4: "assets/videos/banglalink-asche-starlink.mp4",
      video: "https://drive.google.com/file/d/18d_KvqFRnC2ILz6MiEiI--I7GZ2RmnBt/view?usp=sharing"
    },
    {
      client: "Banglalink · Connected Thakun",
      type: "Brand commercial",
      desc: "A hiker loses signal on a hill trail in Bandarban. Then Starlink connects and the map comes back.",
      meta: { Brand: "Banglalink", Film: "Connected Thakun", Format: "16:9 TVC" },
      frames: [{ thumb: "assets/thumbs/banglalink-connected-thakun.jpg", hue: 200 }],
      mp4: "assets/videos/banglalink-connected-thakun.mp4",
      video: "https://drive.google.com/file/d/1vNArJ4wP6J4JGR_glcs25KCJ9V1EwOZj/view?usp=sharing"
    },
    {
      client: "Banglalink × Starlink",
      type: "Brand commercial",
      desc: "A commercial for Banglalink's Starlink internet service. The film opens over a village under floodwater.",
      meta: { Brand: "Banglalink", Film: "Flood", Format: "16:9 TVC" },
      frames: [{ thumb: "assets/thumbs/banglalink-starlink-flood.jpg", hue: 200 }],
      mp4: "assets/videos/banglalink-starlink-flood.mp4",
      video: "https://drive.google.com/file/d/1Vw6gJf6-6RcA8840VmANzfGIvs_67ODo/view?usp=drive_link"
    }
  ],

  /* ---------- Long-form films (big banner slider) ---------- */
  longform: [
    {
      title: "60s Rockstars",
      meta: "AI video · YouTube",
      desc: "A tribute to the rock legends of the 1960s, told through photoreal AI scenes in one full-length film.",
      thumb: "assets/thumbs/longform-60s-rockstars.jpg", hue: 210,
      mp4: "assets/videos/longform-60s-rockstars.mp4",
      video: "https://drive.google.com/file/d/1JR5prj-kgs7KiG5J3CnplsM6Q_cGyP_p/view?usp=drive_link"
    },
    {
      title: "Close Encounters (1977): Then vs. Now",
      meta: "Then vs. Now · YouTube",
      desc: "The cast of a Hollywood classic, then and now. I built the key frames in Nano Banana and animated them in Kling.",
      thumb: "assets/thumbs/longform-close-encounters.jpg", hue: 38,
      video: "https://drive.google.com/file/d/1tQP-mvR9MERWMojOf9_9CD9qHb4NbxMq/view?usp=drive_link"
    },
    {
      title: "Medical Mystery Podcast · EP04",
      meta: "AI podcast · Episode 4",
      desc: "A full episode of a medical mystery podcast, with AI visuals, a natural voiceover and an edit that keeps the story moving.",
      thumb: "assets/thumbs/longform-medical-mystery-ep04.jpg", hue: 30,
      mp4: "assets/videos/longform-medical-mystery-ep04.mp4",
      video: "https://drive.google.com/file/d/1QnZlvdCBkHirRWEUMzXVbXGbA8FNQVIS/view?usp=drive_link"
    },
    {
      title: "Medical Mystery Podcast · EP08",
      meta: "AI podcast · Episode 8",
      desc: "Another episode from the same series. The characters stay consistent from the first symptom all the way to recovery.",
      thumb: "assets/thumbs/longform-medical-mystery-ep08.jpg", hue: 200,
      mp4: "assets/videos/longform-medical-mystery-ep08.mp4",
      video: "https://drive.google.com/file/d/1wFD5xxyjnFJ1437vPCucpucLLReLsyU1/view?usp=drive_link"
    }
  ],

  /* ---------- Process (How I work) ---------- */
  processIntro: "Every ad is built like a real shoot, with a script, a cast, sets and a shot list. The only difference is that the camera is AI.",
  process: [
    { title: "Brief & script", text: "We pin down your product, audience and the feeling the ad should leave, then I write 2–3 timed scripts." },
    { title: "Cast, sets & product", text: "Characters, locations and props as reference sheets, with your exact product and logo locked in first." },
    { title: "Shot-by-shot plan", text: "Every second planned: shot size, camera move, timing, transitions and where each voiceover line lands." },
    { title: "Moodboard deck", text: "A slide deck of every character, location, prop and shot. I fix your notes before we move on." },
    { title: "Key frames", text: "Opening frames for every shot in GPT Image or Nano Banana, approved by you before anything moves." },
    { title: "AI motion", text: "Seedance and Kling animate the frames, keeping product, characters and locations consistent." },
    { title: "Voice, music & final cut", text: "English or Bengali voiceover, music, sound, colour grade and an end card, delivered in every size." }
  ],
  processNote: "A 20-second ad usually takes 3–4 days. You approve it at four points: script → moodboard deck → key frames → final cut."
};
