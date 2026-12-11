/* Realmside.online — public landing page settings.
   Edit this file to change what visitors see; no other file needs touching.

   mode: 'coming-soon'  the reveal page is shown at realmside.online (the game stays behind /play/ with the password)
     'live'         realmside.online forwards straight to /play/ (use this when the public alpha opens)
*/
window.REALMSIDE_SITE = {
  mode: 'coming-soon',

  announcement: {
    badge: 'Public alpha — coming soon',
    line: 'Your adventure begins soon.'
    // No dates or countdowns until the launch date is final.
  },

  // Leave a link empty ('') to hide its button and footer icon.
  social: {
    x: 'https://x.com/MickadoOfficial',
    xHandle: '@MickadoOfficial',
    discord: ''
  },

  // Launch-notification sign-ups go to the Supabase table created by dev/supabase_setup.sql.
  // The Notify Me button only appears once that table answers, so no sign-up is ever faked.
  notify: {
    url: 'https://pkgnnlehkpzkwzaxefse.supabase.co',
    key: 'sb_publishable_2oul7ZzPwo1Pxy7zJrf61g_eTJZfG7A',   // publishable key: insert-only access, safe in a web page
    table: 'launch_signups'
  },

  // Gameplay footage and screenshots, in order. Captured in-game.
  gallery: [
    { src: 'assets/gallery/dec11-keep.png', thumb: 'assets/gallery/dec11-keep-thumb.jpg', caption: 'The gates of Dawnspire Keep at dawn', width: 1440, height: 810 },
    { src: 'assets/gallery/dec11-horses.png', thumb: 'assets/gallery/dec11-horses-thumb.jpg', caption: 'Horses in the meadow below the valley hills', width: 1440, height: 810 },
    { src: 'assets/gallery/dec11-woods.png', thumb: 'assets/gallery/dec11-woods-thumb.jpg', caption: 'Birch and broadleaf woods beyond the valley', width: 1440, height: 810 },
    { type: 'video', src: 'assets/gallery/gameplay-hq/index.m3u8', preview: 'assets/gallery/gameplay-preview.mp4', poster: 'assets/gallery/realmside-gameplay-hq-poster.jpg', caption: 'Explore Realmside — original 1440p · 60 fps footage' },
    { src: 'assets/gallery/portal.webp',     thumb: 'assets/gallery/portal-thumb.webp',     caption: 'The First Gate, an ancient portal on the valley hills' },
    { src: 'assets/gallery/dec4-sunset.png', thumb: 'assets/gallery/dec4-sunset-thumb.jpg', caption: 'Sunset over the mountain-lined valley', width: 2048, height: 1008 },
    { src: 'assets/gallery/dec4-rain.png', thumb: 'assets/gallery/dec4-rain-thumb.jpg', caption: 'Rain on the road near Briarwick', width: 2048, height: 1151 },
    { src: 'assets/gallery/dec4-golden-stag.png', thumb: 'assets/gallery/dec4-golden-stag-thumb.jpg', caption: 'An evening inside the Golden Stag', width: 2048, height: 1149 },
    { type: 'video', src: 'assets/gallery/dec4-woodland.mp4', preview: 'assets/gallery/dec4-woodland-preview.mp4', poster: 'assets/gallery/dec4-woodland-poster.jpg', caption: 'A rainy walk through the woodland' },
    { type: 'video', src: 'assets/gallery/dec4-briarwick.mp4', preview: 'assets/gallery/dec4-briarwick-preview.mp4', poster: 'assets/gallery/dec4-briarwick-poster.jpg', caption: 'Exploring Briarwick in the rain' }
  ],

  // status: 'available' (in the current preview), 'partial' or 'planned'
  features: [
    { icon: 'compass', title: 'A World to Discover', text: 'Explore a vast world filled with mystery and possibility.',
      status: 'available', note: 'In the current preview' },
    { icon: 'portal', title: 'Beyond One Realm', text: 'Journey between realms, each with its own identity.',
      status: 'planned', note: 'Planned' },
    { icon: 'tools', title: 'Your Own Adventure', text: 'Experience adventure on your own terms.',
      status: 'partial', note: 'Gathering, crafting and riding in the preview · fishing planned' },
    { icon: 'hearth', title: 'A Place to Call Home', text: 'Shape a realm that is uniquely yours.',
      status: 'planned', note: 'Planned' }
  ],

  disclaimer: 'Realmside is currently in early development. Features, visuals and gameplay are subject to change.'
};
