export const profile = {
  name: 'Sabin Regmi',
  role: 'Software Engineer',
  github: 'https://github.com/wheregmis',
  linkedin: 'https://linkedin.com/in/wheregmis',
  x: 'https://twitter.com/wheregmis',
};

export const featured = [
  {
    id: 'threadlane',
    repo: 'threadlane',
    title: 'Threadlane',
    kind: 'Desktop app + CLI · Agent orchestration',
    tagline: 'Your coding agents. Your machines. You approve what ships.',
    description: 'Threadlane runs command-line coding agents such as Claude Code and Codex as a team on the machines you already own. A hub queues the work, runners carry out each task in its own git worktree, and nothing is pushed, merged or released until you say yes.',
    points: [
      'Decision cards for anything hard to undo: publish, merge, release',
      'One task, its own branch in every repository it touches',
      'Versioned memory that follows the work to any machine',
      'Peer-to-peer pairing over iroh, with no relay in between',
    ],
    tags: ['Rust', 'iroh', 'Git worktrees', 'macOS + Linux'],
    href: 'https://github.com/wheregmis/threadlane',
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/wheregmis/threadlane' },
      { label: 'Project site', href: 'https://wheregmis.github.io/threadlane/' },
    ],
  },
  {
    id: 'dioxus-motion',
    repo: 'dioxus-motion',
    crate: 'dioxus-motion',
    title: 'Dioxus Motion',
    kind: 'Open-source library · Animation',
    tagline: 'Typed, interruptible animation for Dioxus.',
    description: 'Animate a value, read it in your component, and let springs or tweens carry it to the next destination. One API across web, desktop and mobile, with animated router transitions when you want them.',
    points: [
      'Spring physics and tweens behind a hook-based API',
      'Animations can be interrupted and retargeted mid-flight',
      'Page transitions for the Dioxus router',
    ],
    tags: ['Rust', 'Dioxus', 'Spring physics', 'WASM'],
    href: 'https://github.com/wheregmis/dioxus-motion',
    links: [
      { label: 'Docs and playground', href: 'https://wheregmis.github.io/dioxus-motion/' },
      { label: 'crates.io', href: 'https://crates.io/crates/dioxus-motion' },
    ],
  },
  {
    id: 'doko',
    repo: 'doko',
    crate: 'doko-rs',
    title: 'doko',
    kind: 'Framework · Cloudflare Workers',
    tagline: 'Put everything in the basket. Carry it with one strap.',
    description: 'A batteries-included Rust framework for Cloudflare Workers, named after the woven bamboo basket carried across the hills of Nepal. Routing, storage, jobs, cron, Durable Objects, auth, email, Postgres and AI go in the basket. You keep one doko.toml and doko writes the wrangler config, typed bindings and glue code.',
    points: [
      'axum routing with typed KV, R2 and D1 bindings',
      'Queue-backed jobs, cron tasks and Durable Objects',
      'Generators and a deploy that checks secrets and migrates first',
    ],
    tags: ['Rust', 'Cloudflare Workers', 'axum', 'WASM'],
    href: 'https://github.com/wheregmis/doko',
    links: [
      { label: 'Documentation', href: 'https://wheregmis.github.io/doko/' },
      { label: 'Source on GitHub', href: 'https://github.com/wheregmis/doko' },
    ],
  },
  {
    id: 'sparsha',
    repo: 'sparsha',
    title: 'Sparsha',
    kind: 'UI framework · GPU rendering',
    tagline: 'GPU-first, cross-platform UI for Rust.',
    description: 'One widget tree that runs natively on macOS, Linux and Windows and as retained DOM on the web, with a hybrid DrawSurface path for GPU-heavy scenes. Sparsha ships a router, themes, signals, a task runtime and accessibility metadata.',
    points: [
      'Native on desktop, retained DOM on the web',
      'Virtualized lists, scrolling, text layout and theming built in',
      'Accessibility semantics as part of the widget tree',
    ],
    tags: ['Rust', 'GPU', 'Desktop', 'Web'],
    href: 'https://github.com/wheregmis/sparsha',
    links: [
      { label: 'Project site', href: 'https://wheregmis.github.io/sparsha/' },
      { label: 'Source on GitHub', href: 'https://github.com/wheregmis/sparsha' },
    ],
  },
];

export const library = [
  { repo: 'dioxus-provider', title: 'dioxus-provider', description: 'Data fetching and caching for Dioxus, inspired by Riverpod. Stale-while-revalidate, TTL expiry and composable providers behind one macro.', tags: ['Rust', 'Dioxus'], href: 'https://github.com/wheregmis/dioxus-provider' },
  { repo: 'makepad-components', title: 'makepad-components', description: 'A shadcn-inspired component library for Makepad: dialogs, popovers, calendars, charts, tables and theme tokens, with a gallery app.', tags: ['Rust', 'Makepad'], href: 'https://wheregmis.github.io/makepad-components/' },
  { repo: 'dioxus_html_rsx', title: 'HTML to RSX', description: 'A browser tool that turns HTML into Dioxus RSX in one click, for the repetitive part of building Dioxus interfaces.', tags: ['Rust', 'Dioxus', 'Tool'], href: 'https://wheregmis.github.io/dioxus_html_rsx/' },
  { repo: 'gpui_signals', title: 'gpui_signals', description: 'Reactive state for GPUI: copyable signals, memos and effects that notify views automatically.', tags: ['Rust', 'GPUI'], href: 'https://github.com/wheregmis/gpui_signals' },
  { repo: 'makepad_router', title: 'makepad_router', description: 'Routing for Makepad apps: path patterns, history, nested routers, guards, transitions and state persistence.', tags: ['Rust', 'Makepad'], href: 'https://github.com/wheregmis/makepad_router' },
  { repo: 'openpad', title: 'Openpad', description: 'A native desktop client for the OpenCode server, built with Makepad: streaming chat, sessions per project, diffs and an integrated terminal.', tags: ['Rust', 'Makepad', 'Agents'], href: 'https://github.com/wheregmis/openpad' },
  { repo: 'little_codex', title: 'little_codex', description: 'A local-first pipeline that turns redacted coding-session logs into a small LoRA fine-tune and serves it through Ollama.', tags: ['Rust', 'MLX', 'Local LLM'], href: 'https://github.com/wheregmis/little_codex' },
];

// Private work is described by area only. No repository names or details.
export const privateThemes = [
  { title: 'Market data and automation', description: 'Data platforms, research tooling and automated agents built around equity market data.', stack: 'Rust · Python · TypeScript' },
  { title: 'Industrial protocols', description: 'Tools for polling, bridging and benchmarking Modbus devices, the plumbing behind energy hardware.', stack: 'Rust' },
  { title: 'Embedded and telemetry', description: 'Firmware for microcontrollers and services that keep track of devices in the field.', stack: 'Rust · ESP32' },
  { title: 'Product experiments', description: 'Small web apps and AI pipelines taken from idea to something usable.', stack: 'TypeScript · Python' },
];

export const experience = [
  { company: 'TROES Corp', role: 'Software Engineer', date: 'May 2023 — Present', description: 'Building battery controllers in Rust and remote monitoring systems for renewable energy. Connecting real-time data with useful, reliable interfaces.', tags: ['Rust', 'Python', 'AWS', 'Grafana', 'InfluxDB'] },
  { company: 'Lambton College', role: 'Research Assistant', date: 'Aug 2022 — Apr 2023', description: 'Developed web and mobile monitoring applications for battery energy storage, bringing real-time system performance data to the people who need it.', tags: ['Flutter', 'Vue.js', 'Django', 'Docker'] },
  { company: 'Seva Development', role: 'Contract Software Engineer', date: 'Oct 2021 — Jan 2022', description: 'Built a data migration engine connecting MySQL, Oracle, PostgreSQL, and Salesforce, with a focus on reliable, accurate transfers.', tags: ['Python', 'AWS Lambda', 'PostgreSQL'] },
];

export const toolkit = [
  { area: 'Systems', items: ['Rust', 'Python', 'Modbus', 'MQTT', 'CAN bus'] },
  { area: 'Interfaces', items: ['Dioxus', 'GPUI', 'Makepad', 'React', 'Flutter'] },
  { area: 'Data and cloud', items: ['InfluxDB', 'Grafana', 'PostgreSQL', 'AWS', 'Cloudflare Workers'] },
];
