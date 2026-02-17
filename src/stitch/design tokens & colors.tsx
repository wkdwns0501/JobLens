<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>JobLens Design System - Tokens</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind Config -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
            extend: {
                colors: {
                    "primary": {
                        50: "#eef6ff",
                        100: "#d9eaff",
                        200: "#bcdaff",
                        300: "#8ec3ff",
                        400: "#59a1ff",
                        500: "#196ee6", // Base Primary
                        600: "#155acb",
                        700: "#1248a6",
                        800: "#143d85",
                        900: "#16356a",
                        950: "#112240",
                    },
                    "background-light": "#f6f7f8",
                    "background-dark": "#111821",
                    "surface-dark": "#1a2332",
                    "surface-dark-hover": "#243042",
                    "border-dark": "#2e3b52",
                },
                fontFamily: {
                    "display": ["Inter", "sans-serif"]
                },
                borderRadius: {
                    "DEFAULT": "0.5rem", 
                    "lg": "1rem", 
                    "xl": "1.5rem", 
                    "full": "9999px"
                },
            },
            },
        }
    </script>
<style>
        body {
            font-family: 'Inter', sans-serif;
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex overflow-hidden">
<!-- Sidebar Navigation -->
<aside class="w-64 border-r border-slate-200 dark:border-border-dark flex-shrink-0 hidden lg:flex flex-col bg-white dark:bg-surface-dark/30 backdrop-blur-md h-screen fixed left-0 top-0 z-20">
<div class="p-6 flex items-center gap-3">
<div class="w-8 h-8 rounded bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">J</div>
<span class="font-bold text-lg tracking-tight">JobLens UI</span>
<span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 ml-auto">v2.1</span>
</div>
<nav class="flex-1 overflow-y-auto px-4 py-4 space-y-8 scrollbar-hide">
<div>
<h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Foundation</h3>
<ul class="space-y-1">
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg bg-primary-500/10 text-primary-500 font-medium group" href="#">
<span class="material-icons-round text-sm group-hover:text-primary-400">palette</span>
                            Colors &amp; Tokens
                        </a>
</li>
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">text_fields</span>
                            Typography
                        </a>
</li>
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">layers</span>
                            Elevation &amp; Radius
                        </a>
</li>
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">grid_view</span>
                            Grid System
                        </a>
</li>
</ul>
</div>
<div>
<h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Components</h3>
<ul class="space-y-1">
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">smart_button</span>
                            Buttons
                        </a>
</li>
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">input</span>
                            Inputs
                        </a>
</li>
<li>
<a class="flex items-center gap-3 px-2 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark-hover transition-colors" href="#">
<span class="material-icons-round text-sm">space_dashboard</span>
                            Cards
                        </a>
</li>
</ul>
</div>
</nav>
<div class="p-4 border-t border-slate-200 dark:border-border-dark">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
<span class="material-icons-round text-slate-500 dark:text-slate-400 text-sm">person</span>
</div>
<div class="flex-1">
<p class="text-sm font-medium">Design Team</p>
<p class="text-xs text-slate-500">design@joblens.io</p>
</div>
</div>
</div>
</aside>
<!-- Main Content -->
<main class="flex-1 lg:ml-64 h-screen overflow-y-auto scroll-smooth">
<!-- Top Bar -->
<header class="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-lg border-b border-slate-200 dark:border-border-dark px-8 py-4 flex justify-between items-center">
<div>
<h1 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Design Tokens</h1>
<p class="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">Core visual foundation for the JobLens platform.</p>
</div>
<div class="flex items-center gap-4">
<button class="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300 rounded hover:bg-slate-300 dark:hover:bg-surface-dark-hover transition-colors">
<span class="material-icons-round text-xs">download</span>
                    Export JSON
                </button>
<div class="h-6 w-px bg-slate-300 dark:bg-border-dark"></div>
<span class="text-xs text-slate-400">Last updated: 2 days ago</span>
</div>
</header>
<div class="p-8 max-w-7xl mx-auto space-y-16 pb-20">
<!-- COLOR PALETTE SECTION -->
<section id="colors">
<div class="flex items-baseline justify-between mb-8 border-b border-slate-200 dark:border-border-dark pb-4">
<div>
<h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">Color Palette</h2>
<p class="text-slate-500 dark:text-slate-400 max-w-2xl">
                            Our palette is built on a custom primary blue that evokes trust and technology, supported by a comprehensive slate scale for dark mode depth.
                        </p>
</div>
</div>
<!-- Primary Colors -->
<div class="mb-12">
<h3 class="text-lg font-semibold mb-4 flex items-center gap-2">
                        Primary Colors
                        <span class="text-xs font-normal text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">Brand</span>
</h3>
<div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-4">
<!-- Swatch Loop -->
<!-- 50 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-50 mb-2 border border-slate-200 dark:border-transparent relative cursor-pointer shadow-sm hover:scale-105 transition-transform">
<span class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 rounded-lg transition-opacity">
<span class="material-icons-round text-slate-800 text-sm">content_copy</span>
</span>
</div>
<div class="text-xs font-medium text-slate-900 dark:text-white">50</div>
<div class="text-[10px] text-slate-500 font-mono">#eef6ff</div>
</div>
<!-- 100 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-100 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">100</div>
<div class="text-[10px] text-slate-500 font-mono">#d9eaff</div>
</div>
<!-- 200 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-200 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">200</div>
<div class="text-[10px] text-slate-500 font-mono">#bcdaff</div>
</div>
<!-- 300 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-300 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">300</div>
<div class="text-[10px] text-slate-500 font-mono">#8ec3ff</div>
</div>
<!-- 400 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-400 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">400</div>
<div class="text-[10px] text-slate-500 font-mono">#59a1ff</div>
</div>
<!-- 500 MAIN -->
<div class="group relative">
<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-primary-500 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10 text-slate-900 dark:text-white">Base</div>
<div class="h-20 -mt-2 w-full rounded-lg bg-primary-500 mb-2 relative cursor-pointer shadow-lg shadow-primary-500/30 hover:scale-105 transition-transform ring-2 ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark ring-primary-500 flex items-center justify-center">
<span class="text-white text-xs font-bold opacity-80">AA</span>
</div>
<div class="text-xs font-bold text-primary-500">500</div>
<div class="text-[10px] text-slate-500 font-mono">#196ee6</div>
</div>
<!-- 600 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-600 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">600</div>
<div class="text-[10px] text-slate-500 font-mono">#155acb</div>
</div>
<!-- 700 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-700 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">700</div>
<div class="text-[10px] text-slate-500 font-mono">#1248a6</div>
</div>
<!-- 800 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-800 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">800</div>
<div class="text-[10px] text-slate-500 font-mono">#143d85</div>
</div>
<!-- 900 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-900 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">900</div>
<div class="text-[10px] text-slate-500 font-mono">#16356a</div>
</div>
<!-- 950 -->
<div class="group">
<div class="h-16 w-full rounded-lg bg-primary-950 mb-2 relative cursor-pointer shadow-sm hover:scale-105 transition-transform"></div>
<div class="text-xs font-medium text-slate-900 dark:text-white">950</div>
<div class="text-[10px] text-slate-500 font-mono">#112240</div>
</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-12">
<!-- Neutral / Dark Mode Scale -->
<div>
<h3 class="text-lg font-semibold mb-4 flex items-center gap-2">
                            Neutral Scale
                            <span class="text-xs font-normal text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">Backgrounds</span>
</h3>
<div class="space-y-3">
<div class="flex items-center gap-4 group">
<div class="w-16 h-12 rounded-lg bg-background-dark border border-slate-700 shadow-sm"></div>
<div class="flex-1">
<div class="flex justify-between items-center mb-1">
<span class="text-sm font-medium">Background Dark</span>
<code class="text-xs text-slate-400 font-mono bg-surface-dark px-1.5 py-0.5 rounded">bg-background-dark</code>
</div>
<p class="text-xs text-slate-500">Main application background.</p>
</div>
</div>
<div class="flex items-center gap-4 group">
<div class="w-16 h-12 rounded-lg bg-surface-dark border border-slate-700 shadow-sm"></div>
<div class="flex-1">
<div class="flex justify-between items-center mb-1">
<span class="text-sm font-medium">Surface Dark</span>
<code class="text-xs text-slate-400 font-mono bg-surface-dark px-1.5 py-0.5 rounded">bg-surface-dark</code>
</div>
<p class="text-xs text-slate-500">Card and panel background.</p>
</div>
</div>
<div class="flex items-center gap-4 group">
<div class="w-16 h-12 rounded-lg bg-border-dark border border-slate-600 shadow-sm"></div>
<div class="flex-1">
<div class="flex justify-between items-center mb-1">
<span class="text-sm font-medium">Border Dark</span>
<code class="text-xs text-slate-400 font-mono bg-surface-dark px-1.5 py-0.5 rounded">border-dark</code>
</div>
<p class="text-xs text-slate-500">Dividers and inputs.</p>
</div>
</div>
</div>
</div>
<!-- Functional Colors -->
<div>
<h3 class="text-lg font-semibold mb-4 flex items-center gap-2">
                            Semantic Colors
                            <span class="text-xs font-normal text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">Status</span>
</h3>
<div class="grid grid-cols-1 gap-3">
<div class="flex items-center gap-4 p-2 rounded-lg hover:bg-surface-dark transition-colors">
<div class="w-12 h-12 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
<span class="material-icons-round">check_circle</span>
</div>
<div>
<p class="text-sm font-bold text-emerald-500">Success</p>
<p class="text-xs text-slate-500">text-emerald-500 • bg-emerald-500/20</p>
</div>
</div>
<div class="flex items-center gap-4 p-2 rounded-lg hover:bg-surface-dark transition-colors">
<div class="w-12 h-12 rounded-lg bg-amber-500/20 text-amber-500 flex items-center justify-center border border-amber-500/20">
<span class="material-icons-round">warning</span>
</div>
<div>
<p class="text-sm font-bold text-amber-500">Warning</p>
<p class="text-xs text-slate-500">text-amber-500 • bg-amber-500/20</p>
</div>
</div>
<div class="flex items-center gap-4 p-2 rounded-lg hover:bg-surface-dark transition-colors">
<div class="w-12 h-12 rounded-lg bg-rose-500/20 text-rose-500 flex items-center justify-center border border-rose-500/20">
<span class="material-icons-round">error</span>
</div>
<div>
<p class="text-sm font-bold text-rose-500">Error</p>
<p class="text-xs text-slate-500">text-rose-500 • bg-rose-500/20</p>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- TYPOGRAPHY SECTION -->
<section id="typography">
<div class="flex items-baseline justify-between mb-8 border-b border-slate-200 dark:border-border-dark pb-4">
<div>
<h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">Typography</h2>
<p class="text-slate-500 dark:text-slate-400 max-w-2xl">
                            Inter is our primary typeface. It's clean, scalable, and optimized for UI interfaces with excellent legibility.
                        </p>
</div>
</div>
<div class="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden">
<div class="p-6 overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-border-dark">
<th class="pb-3 font-semibold w-1/4">Name</th>
<th class="pb-3 font-semibold w-1/4">Specs</th>
<th class="pb-3 font-semibold">Example</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-border-dark">
<!-- H1 -->
<tr class="group hover:bg-slate-50 dark:hover:bg-surface-dark-hover transition-colors">
<td class="py-6 align-middle">
<span class="text-sm font-semibold text-primary-500">Display 2xl</span>
</td>
<td class="py-6 align-middle">
<div class="flex flex-col text-xs text-slate-500 font-mono gap-1">
<span>size: 4.5rem (72px)</span>
<span>weight: 800</span>
<span>tracking: -0.025em</span>
</div>
</td>
<td class="py-6 align-middle">
<span class="text-7xl font-extrabold tracking-tight">JobLens</span>
</td>
</tr>
<!-- H2 -->
<tr class="group hover:bg-slate-50 dark:hover:bg-surface-dark-hover transition-colors">
<td class="py-6 align-middle">
<span class="text-sm font-semibold text-primary-500">Heading lg</span>
</td>
<td class="py-6 align-middle">
<div class="flex flex-col text-xs text-slate-500 font-mono gap-1">
<span>size: 2.25rem (36px)</span>
<span>weight: 700</span>
<span>tracking: -0.025em</span>
</div>
</td>
<td class="py-6 align-middle">
<span class="text-4xl font-bold tracking-tight">Market Analytics</span>
</td>
</tr>
<!-- H3 -->
<tr class="group hover:bg-slate-50 dark:hover:bg-surface-dark-hover transition-colors">
<td class="py-6 align-middle">
<span class="text-sm font-semibold text-primary-500">Heading md</span>
</td>
<td class="py-6 align-middle">
<div class="flex flex-col text-xs text-slate-500 font-mono gap-1">
<span>size: 1.5rem (24px)</span>
<span>weight: 600</span>
<span>tracking: -0.025em</span>
</div>
</td>
<td class="py-6 align-middle">
<span class="text-2xl font-semibold tracking-tight">Candidate Profile</span>
</td>
</tr>
<!-- Body -->
<tr class="group hover:bg-slate-50 dark:hover:bg-surface-dark-hover transition-colors">
<td class="py-6 align-middle">
<span class="text-sm font-semibold text-slate-500">Body Regular</span>
</td>
<td class="py-6 align-middle">
<div class="flex flex-col text-xs text-slate-500 font-mono gap-1">
<span>size: 1rem (16px)</span>
<span>weight: 400</span>
<span>height: 1.5</span>
</div>
</td>
<td class="py-6 align-middle">
<span class="text-base text-slate-400">The quick brown fox jumps over the lazy dog. Leveraging AI to analyze job markets efficiently.</span>
</td>
</tr>
<!-- Caption -->
<tr class="group hover:bg-slate-50 dark:hover:bg-surface-dark-hover transition-colors">
<td class="py-6 align-middle">
<span class="text-sm font-semibold text-slate-500">Caption</span>
</td>
<td class="py-6 align-middle">
<div class="flex flex-col text-xs text-slate-500 font-mono gap-1">
<span>size: 0.75rem (12px)</span>
<span>weight: 500</span>
<span>height: 1.5</span>
</div>
</td>
<td class="py-6 align-middle">
<span class="text-xs font-medium text-slate-500 uppercase tracking-wide">Last updated 5 mins ago</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>
<!-- ELEVATION & SHAPE -->
<section id="elevation">
<div class="flex items-baseline justify-between mb-8 border-b border-slate-200 dark:border-border-dark pb-4">
<div>
<h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">Elevation &amp; Radius</h2>
<p class="text-slate-500 dark:text-slate-400 max-w-2xl">
                            Using shadow depth and corner radius to create hierarchy and approachability.
                        </p>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
<!-- Radius -->
<div>
<h3 class="text-lg font-semibold mb-6">Border Radius</h3>
<div class="grid grid-cols-3 gap-6">
<div class="flex flex-col items-center gap-3">
<div class="w-24 h-24 bg-surface-dark border border-primary-500/30 rounded flex items-center justify-center">
<span class="text-xs text-primary-500">sm</span>
</div>
<code class="text-xs text-slate-500 font-mono">rounded</code>
</div>
<div class="flex flex-col items-center gap-3">
<div class="w-24 h-24 bg-surface-dark border border-primary-500/30 rounded-lg flex items-center justify-center relative">
<div class="absolute -top-2 -right-2 bg-primary-500 text-white text-[10px] px-2 py-0.5 rounded-full">Default</div>
<span class="text-xs text-primary-500">lg</span>
</div>
<code class="text-xs text-slate-500 font-mono">rounded-lg</code>
</div>
<div class="flex flex-col items-center gap-3">
<div class="w-24 h-24 bg-surface-dark border border-primary-500/30 rounded-xl flex items-center justify-center">
<span class="text-xs text-primary-500">xl</span>
</div>
<code class="text-xs text-slate-500 font-mono">rounded-xl</code>
</div>
</div>
</div>
<!-- Shadows -->
<div>
<h3 class="text-lg font-semibold mb-6">Shadow Depth (Dark Mode)</h3>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
<!-- Card Flat -->
<div class="p-6 bg-surface-dark rounded-lg border border-border-dark">
<span class="text-sm font-medium text-slate-300">Flat / Border</span>
<p class="text-xs text-slate-500 mt-1">Used for secondary panels.</p>
</div>
<!-- Card Elevated -->
<div class="p-6 bg-surface-dark rounded-lg border border-transparent shadow-xl shadow-black/40">
<span class="text-sm font-medium text-white">Elevated</span>
<p class="text-xs text-slate-400 mt-1">Used for dropdowns, modals, and floating cards.</p>
</div>
</div>
</div>
</div>
</section>
<!-- EXAMPLE COMPONENT -->
<section class="pb-10" id="component-preview">
<div class="flex items-baseline justify-between mb-8 border-b border-slate-200 dark:border-border-dark pb-4">
<div>
<h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">Theme Application</h2>
<p class="text-slate-500 dark:text-slate-400 max-w-2xl">
                            How tokens come together in a real component.
                        </p>
</div>
</div>
<div class="bg-gradient-to-br from-surface-dark to-background-dark p-10 rounded-2xl border border-border-dark flex justify-center items-center">
<!-- Example Card: Job Analysis -->
<div class="w-full max-w-md bg-surface-dark rounded-lg shadow-xl shadow-black/20 border border-border-dark overflow-hidden">
<!-- Card Header -->
<div class="p-5 border-b border-border-dark flex justify-between items-center">
<div>
<h4 class="font-semibold text-white">Senior Product Designer</h4>
<p class="text-xs text-slate-400 mt-0.5">San Francisco • Remote Friendly</p>
</div>
<span class="bg-primary-500/10 text-primary-400 text-xs font-medium px-2.5 py-1 rounded-full border border-primary-500/20">Active</span>
</div>
<!-- Card Body -->
<div class="p-5">
<div class="flex items-center gap-4 mb-6">
<div class="h-12 w-12 rounded-lg bg-background-dark flex items-center justify-center border border-border-dark">
<span class="material-icons-round text-primary-500">analytics</span>
</div>
<div class="flex-1">
<div class="flex justify-between mb-1">
<span class="text-xs font-medium text-slate-400">Match Score</span>
<span class="text-xs font-bold text-white">92%</span>
</div>
<div class="h-1.5 w-full bg-background-dark rounded-full overflow-hidden">
<div class="h-full bg-primary-500 w-[92%] rounded-full"></div>
</div>
</div>
</div>
<div class="grid grid-cols-2 gap-3 mb-6">
<div class="p-3 bg-background-dark rounded border border-border-dark">
<p class="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Salary Range</p>
<p class="text-sm font-semibold text-slate-200">$140k - $180k</p>
</div>
<div class="p-3 bg-background-dark rounded border border-border-dark">
<p class="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Applicants</p>
<p class="text-sm font-semibold text-slate-200">45 Candidates</p>
</div>
</div>
<div class="flex gap-3">
<button class="flex-1 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium py-2 rounded-lg transition-colors shadow-lg shadow-primary-500/20">
                                    View Report
                                </button>
<button class="px-3 py-2 border border-border-dark hover:bg-surface-dark-hover rounded-lg text-slate-400 transition-colors">
<span class="material-icons-round text-sm">bookmark_border</span>
</button>
</div>
</div>
</div>
</div>
</section>
</div>
</main>
</body></html>