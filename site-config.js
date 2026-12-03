/* Realmside.online — public landing page settings.
   Edit this file to change what visitors see; no other file needs touching.

   mode: 'coming-soon'  the reveal page is shown at realmside.online (the game stays behind /play/ with the password)
     'live'         realmside.online forwards straight to /play/ (use this when the public alpha opens)
*/
window.REALMSIDE_SITE = {
  mode: 'coming-soon',

  announcement: {
    badge: 'Public alpha — coming soon',
    line: 'Your adventure begins soon. Play directly in your browser.'
    // No dates or countdowns until the launch date is final.
  },

  // Leave a link empty ('') to hide its button and footer icon.
  social: {
    x: 'https://x.com/MickadoOfficial',
    xHandle: '@MickadoOfficial',
    discord: ''            // e.g. 'https://discord.gg/your-invite'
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
    { type: 'video', src: 'assets/gallery/gameplay-hq/index.m3u8', poster: 'assets/gallery/realmside-gameplay-hq-poster.jpg', caption: 'Explore Realmside — original 1440p · 60 fps footage' },
    { src: 'assets/gallery/square.webp',     thumb: 'assets/gallery/square-thumb.webp',     caption: 'The fountain square in Briarwick' },
    { src: 'assets/gallery/forest.webp',     thumb: 'assets/gallery/forest-thumb.webp',     caption: 'Deer and foxes in the pine woods' },
    { src: 'assets/gallery/castlewall.webp', thumb: 'assets/gallery/castlewall-thumb.webp', caption: 'The river falls beneath the castle walls' },
    { src: 'assets/gallery/mine.webp',       thumb: 'assets/gallery/mine-thumb.webp',       caption: 'Deep in the lantern-lit mine' },
    { src: 'assets/gallery/portal.webp',     thumb: 'assets/gallery/portal-thumb.webp',     caption: 'The First Gate, an ancient portal on the valley hills' },
    { src: 'assets/gallery/road.webp',       thumb: 'assets/gallery/road-thumb.webp',       caption: 'The road into Briarwick' }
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
