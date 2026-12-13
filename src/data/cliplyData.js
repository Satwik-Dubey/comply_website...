export const DOWNLOAD_LINKS = {
  mac: {
    platform: 'macOS',
    arch: 'Apple Silicon (M1 / M2 / M3 / M4)',
    filename: 'Cliply-1.0.0-arm64.dmg',
    url: 'https://github.com/Satwik-Dubey/Cliply/releases/download/v1.0.0/Cliply-1.0.0-arm64.dmg',
  },
  windows: {
    platform: 'Windows',
    arch: 'Windows 10 / 11 (64-bit)',
    filename: 'Cliply-Setup-1.0.0.exe',
    url: 'https://github.com/Satwik-Dubey/Cliply/releases/download/v1.0.0/Cliply-Setup-1.0.0.exe',
  },
  repo: 'https://github.com/Satwik-Dubey/Cliply',
  version: 'v1.0.0',
}

export const SAMPLE_CLIPS = [
  {
    id: 1,
    type: 'Link',
    content: 'docs.docker.com/build/building/multi-stage',
    meta: 'Pinned · Chrome',
    daysAgo: 'Saved 4 days ago',
  },
  {
    id: 2,
    type: 'Screenshot',
    content: 'Docker build error',
    meta: 'Terminal · 10:31',
    daysAgo: 'Saved 2 days ago',
  },
  {
    id: 3,
    type: 'Code',
    content: 'const hash = createHash("sha256").update(content)',
    meta: 'VS Code · 09:58',
    daysAgo: 'Saved 5 days ago',
  },
  {
    id: 4,
    type: 'Text',
    content: 'Hi Priya, thanks for sharing the report. I’ll review it by Friday.',
    meta: 'Gmail · Yesterday',
    daysAgo: 'Saved yesterday',
  },
  {
    id: 5,
    type: 'File',
    content: 'Documents/thesis-draft.pdf',
    meta: 'Finder · Yesterday',
    daysAgo: 'Saved 6 days ago',
  },
]

export const VAULT_ENTRY = {
  title: 'Net banking',
  fields: [
    { id: 'website', label: 'Website', value: 'netbanking.hdfcbank.com', secret: false },
    { id: 'username', label: 'Username', value: 'user12345', secret: false },
    { id: 'password', label: 'Password', value: 'S@twik#2026!', secret: true },
  ],
}

export const STORY_POINTS = [
  {
    tag: '01 · Zero Overwrites',
    title: 'More than one copied thing at a time.',
    description:
      'Default clipboards wipe your previous item the moment you press Cmd+C or Ctrl+C again. Cliply saves every link, snippet, and file automatically.',
  },
  {
    tag: '02 · Searchable Screenshots',
    title: 'No more digging through unnamed files.',
    description:
      'Instead of screenshots piling up with raw timestamps you can’t search, Cliply indexes them right alongside your clipboard feed.',
  },
  {
    tag: '03 · Monday-to-Friday Recall',
    title: 'Stays on your machine until you delete it.',
    description:
      'Sorted by type and source app inside an encrypted local database—so what you copied on Monday is ready on Friday in one shortcut.',
  },
]

export const FEATURES = [
  {
    title: 'Multi-Day Persistent History',
    description:
      'Unlike built-in clipboards that wipe after 24 hours or a reboot, Cliply keeps your copied links, snippets, and files intact until you choose to delete them.',
    badge: 'No 24h Expiry',
  },
  {
    title: 'SQLCipher Encrypted Vault',
    description:
      'Sensitive logins like Net Banking credentials live behind AES-256 SQLCipher database encryption with a Master Password and recovery key.',
    badge: 'Local Security',
  },
  {
    title: 'Smart Type & App Tagging',
    description:
      'Automatically classifies every clip as Link, Screenshot, Code, Text, or File and records whether it came from Chrome, Terminal, VS Code, or Finder.',
    badge: 'Auto-Indexed',
  },
  {
    title: 'Instant Screenshot Capture',
    description:
      'Grabs screenshots straight into your searchable feed so error logs and visual references never get buried on your Desktop.',
    badge: 'Visual Memory',
  },
  {
    title: 'Zero-Latency Keyboard Flow',
    description:
      'Summon Cliply from your menu bar or system tray, filter by type, and paste back into your active window without touching the mouse.',
    badge: 'Fast Recall',
  },
  {
    title: 'Offline by Architecture',
    description:
      'No accounts, no subscriptions, and zero telemetry. Your clipboard data never leaves your Mac or Windows machine.',
    badge: 'Zero Cloud',
  },
]
