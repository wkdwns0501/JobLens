<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>JobLens - Compare Reports</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#196ee6",
                        "background-light": "#f6f7f8",
                        "background-dark": "#111821",
                        "surface-dark": "#1a222c",
                        "surface-dark-highlight": "#232b36",
                        "diff-highlight": "rgba(255, 193, 7, 0.15)",
                        "diff-border": "rgba(255, 193, 7, 0.3)",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        /* Custom scrollbar for webkit */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #111821; 
        }
        ::-webkit-scrollbar-thumb {
            background: #374151; 
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #4b5563; 
        }
        
        /* Subtle amber glow for diffs */
        .diff-glow {
            box-shadow: inset 0 0 0 1px rgba(255, 193, 7, 0.1);
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-200 font-display min-h-screen flex flex-col">
<!-- Navigation / Header -->
<header class="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
<div class="flex items-center justify-between">
<div>
<h1 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
<span class="material-icons text-primary text-2xl">compare_arrows</span>
                        Compare Reports
                    </h1>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Analyze differences between job descriptions and resume fit strategy.</p>
</div>
<div class="flex items-center gap-3">
<button class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-surface-dark rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
<span class="material-icons text-base">save_alt</span>
                        Export PDF
                    </button>
<button class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
<span class="material-icons text-base">share</span>
                        Share View
                    </button>
</div>
</div>
</div>
</header>
<!-- Selection Bar -->
<div class="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 py-4 shadow-sm">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
<!-- Dropdown A -->
<div class="relative group">
<label class="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Report A</label>
<button class="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg text-left hover:border-primary dark:hover:border-primary transition-colors">
<div class="flex items-center gap-3 overflow-hidden">
<div class="h-8 w-8 rounded bg-white dark:bg-slate-800 p-1 flex items-center justify-center border border-slate-100 dark:border-slate-700 flex-shrink-0">
<img class="w-full h-full object-contain" data-alt="Stripe logo" onerror="this.src='https://via.placeholder.com/32?text=S'" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5Aemwup6LW1P-KOjU3GIHtPg44y6uQ0fQ8BG20o1YcxNqL5Dh0Vhzo7iZZaHKRZk1oX1ZoDAOonc9FAr3tIvwQ3Y7slDiHaiZ0oTffylUUMq8KBDOEm0YowafJ-C_Uf7XjGu4eOnP32qgqS8h0Zq7KYktcd3KoMmZCx5AlwOxRWa5Rl5q-B5PotPbO6FDc3coxfo7--jFo3r2U5iVpxWsNZIlGeJ0chMyBVhJqF_RJqGO19tQzfeMgpTw6gM1WlY0L82W_IHnhz4"/>
</div>
<div class="truncate">
<p class="text-sm font-semibold text-slate-900 dark:text-white truncate">Senior Product Manager</p>
<p class="text-xs text-slate-500 truncate">Stripe • Created 2 days ago</p>
</div>
</div>
<span class="material-icons text-slate-400 group-hover:text-primary">expand_more</span>
</button>
</div>
<!-- Swap Button -->
<div class="pt-6">
<button class="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors border border-slate-200 dark:border-slate-700">
<span class="material-icons">swap_horiz</span>
</button>
</div>
<!-- Dropdown B -->
<div class="relative group">
<label class="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Report B</label>
<button class="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg text-left hover:border-primary dark:hover:border-primary transition-colors">
<div class="flex items-center gap-3 overflow-hidden">
<div class="h-8 w-8 rounded bg-white dark:bg-slate-800 p-1 flex items-center justify-center border border-slate-100 dark:border-slate-700 flex-shrink-0">
<img class="w-full h-full object-contain" data-alt="Airbnb logo" onerror="this.src='https://via.placeholder.com/32?text=A'" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoxoAtLEMpXnYJCHUeAle7xauhaD-h_ZjxHr38CgFg75xzwGfKRiJ3fgA0sWlK3pu4Jan-P7qw5syzNR9zdPN7VFETXf1-t1nCDN37w-hhFmWsmzIjVyn7wV_lCsbMjgMsHINdvfPh8bLpVvOvdgj77JNc5xiPqfK4fyVDZSuA1yILUc45dZRZmbaBqzPAJHr2Y9ycdXcuooxPNnx72jdqSOXrGSiofaZhPMjkCCnGdle_tZ8OXQIPm8R5cHg8EWeQ6Gpq-JkVzeo"/>
</div>
<div class="truncate">
<p class="text-sm font-semibold text-slate-900 dark:text-white truncate">Product Lead, Core Host</p>
<p class="text-xs text-slate-500 truncate">Airbnb • Created 5 days ago</p>
</div>
</div>
<span class="material-icons text-slate-400 group-hover:text-primary">expand_more</span>
</button>
</div>
</div>
</div>
</div>
<!-- Main Comparison Grid -->
<main class="flex-grow py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
<!-- COLUMN A: STRIPE -->
<div class="space-y-6">
<!-- Headline Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
<div class="absolute top-0 left-0 w-1 h-full bg-primary"></div>
<div class="flex justify-between items-start mb-4">
<div class="flex gap-4">
<div class="h-14 w-14 rounded-lg bg-white dark:bg-slate-800 p-2 flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
<img class="w-full h-full object-contain" data-alt="Stripe logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTPXPltMC34oDblF_Biy-JfoG0udBSSAKgV3WOgdbUa4XJCt0tq02cqVp69LqLwfhtNLbMDDBlIJz_EpMoeo3SbcXYXXS2ZYsnlSf_7tcyCgWy0ormdyIrL2tAdb966RRP9JtRrj1hmsZQKXhet65a6Ih0g8YRQYFVHzczVM1nSIspCZeHxU8d_SdBCbPpaYg82PWVmOvqLk_aP9ScfiGzTad3vlT8BisNfVOQsx-gvXBFS55H-Jr-1wtK4HEsinmoN_bkqzHyDx8"/>
</div>
<div>
<h2 class="text-lg font-bold text-slate-900 dark:text-white">Senior Product Manager</h2>
<p class="text-sm text-slate-500 dark:text-slate-400">Stripe</p>
<div class="flex items-center gap-2 mt-2">
<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                        Remote (US)
                                    </span>
<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400">
                                        Full-time
                                    </span>
</div>
</div>
</div>
<div class="text-center">
<div class="relative inline-flex items-center justify-center">
<svg class="w-16 h-16 transform -rotate-90" viewbox="0 0 36 36">
<path class="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3"></path>
<path class="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="85, 100" stroke-width="3"></path>
</svg>
<div class="absolute flex flex-col items-center">
<span class="text-sm font-bold text-slate-900 dark:text-white">85%</span>
<span class="text-[10px] text-slate-500 uppercase">Match</span>
</div>
</div>
</div>
</div>
</div>
<!-- Summary Card -->
<div class="bg-diff-highlight border border-diff-border rounded-lg p-6 shadow-sm relative diff-glow">
<div class="absolute top-3 right-3 text-amber-500 dark:text-amber-400 opacity-50">
<span class="material-icons text-lg" title="Significant Difference">difference</span>
</div>
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
<span class="material-icons text-base">analytics</span> Analysis Summary
                    </h3>
<p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        This role is heavily focused on <span class="font-medium text-slate-900 dark:text-white">API platform development</span> and developer experience (DX). Stripe is looking for someone who can bridge the gap between complex technical infrastructure and user-facing documentation. Requires strong technical writing skills.
                    </p>
</div>
<!-- Skills Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">psychology</span> Skills Profile
                    </h3>
<div class="mb-4">
<p class="text-xs text-slate-400 mb-2">Must-have</p>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">REST APIs</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">SQL</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">Product Strategy</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">Developer Relations</span>
</div>
</div>
<div>
<p class="text-xs text-slate-400 mb-2">Nice-to-have</p>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Python</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Fintech Exp.</span>
</div>
</div>
</div>
<!-- Resume Strategy Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">fact_check</span> Resume Strategy
                    </h3>
<ul class="space-y-3">
<li class="flex items-start gap-3">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs mt-0.5">1</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Highlight your experience building tools specifically for developers.</span>
</li>
<li class="flex items-start gap-3">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs mt-0.5">2</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Quantify API adoption metrics or uptime improvements in your summary.</span>
</li>
<li class="flex items-start gap-3 p-2 -mx-2 bg-diff-highlight rounded border border-dashed border-diff-border">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-xs mt-0.5">3</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Emphasize technical documentation contributions.</span>
</li>
</ul>
</div>
<!-- Interview Questions -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">question_answer</span> Key Interview Qs
                    </h3>
<div class="space-y-4">
<div class="p-3 bg-slate-50 dark:bg-background-dark rounded border border-slate-100 dark:border-slate-800">
<p class="text-sm font-medium text-slate-800 dark:text-slate-200">"How would you design an API for a ride-sharing service?"</p>
<p class="text-xs text-slate-500 mt-1">Tests: System Design, API Standards</p>
</div>
<div class="p-3 bg-slate-50 dark:bg-background-dark rounded border border-slate-100 dark:border-slate-800">
<p class="text-sm font-medium text-slate-800 dark:text-slate-200">"Tell me about a time you had to deprecate a popular feature."</p>
<p class="text-xs text-slate-500 mt-1">Tests: Stakeholder Management</p>
</div>
</div>
</div>
</div>
<!-- COLUMN B: AIRBNB -->
<div class="space-y-6">
<!-- Headline Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
<div class="absolute top-0 left-0 w-1 h-full bg-slate-400 dark:bg-slate-600"></div>
<div class="flex justify-between items-start mb-4">
<div class="flex gap-4">
<div class="h-14 w-14 rounded-lg bg-white dark:bg-slate-800 p-2 flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
<img class="w-full h-full object-contain" data-alt="Airbnb logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD703UPvm2Ym-E4yzRRtEi9NUo5Vkc3piukBhpDc3Blengpir-gpUwbyIg3ZcPc7ahCYZxGjTsMKcPqNJPE_KEhlEbUoLudovgUJ35gKTZbNt80SuIfzHjTXH9lSHg3j0Jty5Wuvynn-n1g5CdvlIrS_yQmMwDHucjyqVblBqxcEqlsjTtfHXPTt7slhuiI7TE7OIH96LXzV-KL6BLBuTCvZplnQKcUJYz_3cjTZ6hEQWmUWXxLKVB6KAVDP0tksW8gtpWZEf0YL04"/>
</div>
<div>
<h2 class="text-lg font-bold text-slate-900 dark:text-white">Product Lead, Core Host</h2>
<p class="text-sm text-slate-500 dark:text-slate-400">Airbnb</p>
<div class="flex items-center gap-2 mt-2">
<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400">
                                        San Francisco (Hybrid)
                                    </span>
<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400">
                                        Full-time
                                    </span>
</div>
</div>
</div>
<div class="text-center">
<div class="relative inline-flex items-center justify-center">
<svg class="w-16 h-16 transform -rotate-90" viewbox="0 0 36 36">
<path class="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3"></path>
<path class="text-amber-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="72, 100" stroke-width="3"></path>
</svg>
<div class="absolute flex flex-col items-center">
<span class="text-sm font-bold text-slate-900 dark:text-white">72%</span>
<span class="text-[10px] text-slate-500 uppercase">Match</span>
</div>
</div>
</div>
</div>
</div>
<!-- Summary Card -->
<div class="bg-diff-highlight border border-diff-border rounded-lg p-6 shadow-sm relative diff-glow">
<div class="absolute top-3 right-3 text-amber-500 dark:text-amber-400 opacity-50">
<span class="material-icons text-lg" title="Significant Difference">difference</span>
</div>
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
<span class="material-icons text-base">analytics</span> Analysis Summary
                    </h3>
<p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        This role prioritizes <span class="font-medium text-slate-900 dark:text-white">consumer-facing UX</span> and community growth. Unlike the Stripe role, this position requires significant cross-functional work with Design and Operations teams rather than Engineering alone.
                    </p>
</div>
<!-- Skills Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">psychology</span> Skills Profile
                    </h3>
<div class="mb-4">
<p class="text-xs text-slate-400 mb-2">Must-have</p>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">Mobile UX</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">Growth Hacking</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">Product Strategy</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">A/B Testing</span>
</div>
</div>
<div>
<p class="text-xs text-slate-400 mb-2">Nice-to-have</p>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Marketplace Exp.</span>
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">SQL</span>
</div>
</div>
</div>
<!-- Resume Strategy Card -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">fact_check</span> Resume Strategy
                    </h3>
<ul class="space-y-3">
<li class="flex items-start gap-3">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs mt-0.5">1</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Focus on user empathy and qualitative research outcomes.</span>
</li>
<li class="flex items-start gap-3">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs mt-0.5">2</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Showcase experiments that led to viral growth or retention.</span>
</li>
<li class="flex items-start gap-3 p-2 -mx-2 bg-diff-highlight rounded border border-dashed border-diff-border">
<span class="flex-shrink-0 h-5 w-5 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-xs mt-0.5">3</span>
<span class="text-sm text-slate-600 dark:text-slate-300">Mention collaboration with designers on UI polish.</span>
</li>
</ul>
</div>
<!-- Interview Questions -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/50 rounded-lg p-6 shadow-sm">
<h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="material-icons text-base">question_answer</span> Key Interview Qs
                    </h3>
<div class="space-y-4">
<div class="p-3 bg-slate-50 dark:bg-background-dark rounded border border-slate-100 dark:border-slate-800">
<p class="text-sm font-medium text-slate-800 dark:text-slate-200">"How do you balance the needs of hosts vs guests?"</p>
<p class="text-xs text-slate-500 mt-1">Tests: Product Sense, Marketplace Dynamics</p>
</div>
<div class="p-3 bg-slate-50 dark:bg-background-dark rounded border border-slate-100 dark:border-slate-800">
<p class="text-sm font-medium text-slate-800 dark:text-slate-200">"Critique our current mobile app onboarding flow."</p>
<p class="text-xs text-slate-500 mt-1">Tests: Product Execution, UX Eye</p>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- Footer for visual balance -->
<footer class="border-t border-slate-200 dark:border-slate-800 py-6 mt-auto">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs text-slate-500">
<p>JobLens Intelligence Engine v2.4</p>
<div class="flex gap-4">
<a class="hover:text-primary transition-colors" href="#">Help Center</a>
<a class="hover:text-primary transition-colors" href="#">Data Privacy</a>
</div>
</div>
</footer>
</body></html>