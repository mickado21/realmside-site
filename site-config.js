/* RealmSide.online — public landing page settings.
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
    { type: 'video', src: 'assets/hero.mp4', poster: 'assets/hero-sm.webp', caption: 'Sunset over Briarwick and Dawnspire Castle — in-engine flythrough' },
    { src: 'assets/gallery/portal.webp',  thumb: 'assets/gallery/portal-thumb.webp',  caption: 'The First Gate, an ancient portal on the valley hills' },
    { src: 'assets/gallery/castle.webp',  thumb: 'assets/gallery/castle-thumb.webp',  caption: 'The approach to Dawnspire Castle at golden hour' },
    { src: 'assets/gallery/ride.webp',    thumb: 'assets/gallery/ride-thumb.webp',    caption: 'Riding out from the training grounds' },
    { src: 'assets/gallery/village.webp', thumb: 'assets/gallery/village-thumb.webp', caption: 'Briarwick market square' },
    { src: 'assets/gallery/night.webp',   thumb: 'assets/gallery/night-thumb.webp',   caption: 'Lanterns and lit windows after dark' },
    { src: 'assets/gallery/farm.webp',    thumb: 'assets/gallery/farm-thumb.webp',    caption: 'Briarwick Farms, beyond the valley' }
  ],

  // status: 'available' (in the current preview), 'partial' or 'planned'
  features: [
    { icon: 'compass', title: 'Explore a Living World', text: 'Discover settlements, forests, mountains and hidden locations.',
      status: 'available', note: 'In the current preview' },
    { icon: 'portal', title: 'Beyond One Realm', text: 'Venture into extraordinary worlds beyond the familiar.',
      status: 'planned', note: 'Planned' },
    { icon: 'tools', title: 'Your Own Adventure', text: 'Gather, craft, fish, ride horses and discover at your own pace.',
      status: 'partial', note: 'Gathering, crafting and riding in the preview · fishing planned' },
    { icon: 'hearth', title: 'A Place to Call Home', text: 'Establish and shape a personal realm of your own.',
      status: 'planned', note: 'Planned' }
  ],

  disclaimer: 'RealmSide is currently in early development. Features, visuals and gameplay are subject to change.'
};
