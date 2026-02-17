<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>JobLens Design System</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<!-- Material Icons -->
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet"/>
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
              "primary": "#196ee6",
              "primary-hover": "#1661cb",
              "background-light": "#f6f7f8",
              "background-dark": "#111821",
              "surface-dark": "#1a222c",
              "border-dark": "#2a3441",
            },
            fontFamily: {
              "display": ["Inter", "sans-serif"]
            },
            borderRadius: {"DEFAULT": "0.5rem", "lg": "0.75rem", "xl": "1rem", "2xl": "1.5rem", "full": "9999px"},
            boxShadow: {
                "subtle": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                "glow": "0 0 0 4px rgba(25, 110, 230, 0.15)",
                "card": "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.15)"
            }
          },
        },
      }
    </script>
<style>
        /* Custom scrollbar for Linear-like feel */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #111821; 
        }
        ::-webkit-scrollbar-thumb {
            background: #2a3441; 
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #3f4b5a; 
        }
        
        /* Smooth transitions */
        * {
            transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
            transition-duration: 150ms;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased min-h-screen p-6 md:p-12">
<!-- Header Section -->
<header class="mb-12 max-w-7xl mx-auto">
<nav class="flex items-center text-sm text-slate-500 mb-4 space-x-2">
<span class="hover:text-primary cursor-pointer transition-colors">JobLens</span>
<span class="material-icons-round text-[16px]">chevron_right</span>
<span class="hover:text-primary cursor-pointer transition-colors">Design System</span>
<span class="material-icons-round text-[16px]">chevron_right</span>
<span class="text-slate-300 font-medium">Core Components</span>
</nav>
<div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
<div>
<h1 class="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Component Library</h1>
<p class="text-slate-500 max-w-2xl">
                    The atomic building blocks for the JobLens interface. Designed for high information density, clarity, and speed.
                </p>
</div>
<div class="flex gap-3">
<button class="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-primary/10 text-primary rounded-lg border border-primary/20 hover:bg-primary/20 transition-all">
<span class="material-icons-round text-sm">download</span>
                    Export Tokens
                </button>
</div>
</div>
</header>
<!-- Main Grid Layout -->
<main class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
<!-- COLOR PALETTE CARD -->
<div class="col-span-1 lg:col-span-2 xl:col-span-3 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card">
<h2 class="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">palette</span>
                Core Palette
            </h2>
<div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-primary shadow-inner"></div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Primary</span>
<span class="font-mono opacity-70">#196ee6</span>
</div>
</div>
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-background-dark border border-border-dark shadow-inner"></div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Bg Dark</span>
<span class="font-mono opacity-70">#111821</span>
</div>
</div>
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-surface-dark border border-border-dark shadow-inner"></div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Surface</span>
<span class="font-mono opacity-70">#1a222c</span>
</div>
</div>
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-emerald-500/20 border border-emerald-500/30 shadow-inner flex items-center justify-center">
<span class="text-emerald-400 font-medium text-xs">Success</span>
</div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Success</span>
<span class="font-mono opacity-70">Emerald</span>
</div>
</div>
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-amber-500/20 border border-amber-500/30 shadow-inner flex items-center justify-center">
<span class="text-amber-400 font-medium text-xs">Warning</span>
</div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Warning</span>
<span class="font-mono opacity-70">Amber</span>
</div>
</div>
<div class="space-y-2">
<div class="h-16 w-full rounded-lg bg-rose-500/20 border border-rose-500/30 shadow-inner flex items-center justify-center">
<span class="text-rose-400 font-medium text-xs">Error</span>
</div>
<div class="flex justify-between items-center text-xs text-slate-500">
<span>Error</span>
<span class="font-mono opacity-70">Rose</span>
</div>
</div>
</div>
</div>
<!-- TYPOGRAPHY CARD -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card h-full flex flex-col">
<h2 class="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">text_fields</span>
                Typography
            </h2>
<div class="space-y-6 flex-grow">
<div class="border-b border-border-dark pb-4">
<h1 class="text-4xl font-bold text-white mb-2">Heading 1</h1>
<span class="text-xs text-slate-500 font-mono">Inter Bold / 36px / Tracking -0.02em</span>
</div>
<div class="border-b border-border-dark pb-4">
<h2 class="text-2xl font-semibold text-white mb-2">Heading 2</h2>
<span class="text-xs text-slate-500 font-mono">Inter Semibold / 24px / Tracking -0.01em</span>
</div>
<div class="border-b border-border-dark pb-4">
<h3 class="text-lg font-medium text-white mb-2">Heading 3</h3>
<span class="text-xs text-slate-500 font-mono">Inter Medium / 18px / Tracking Normal</span>
</div>
<div class="pb-4">
<p class="text-sm text-slate-400 leading-relaxed">
                        Body text is set in Inter, designed for high legibility on computer screens. 
                        It features a tall x-height to aid in readability of mixed-case and lower-case text.
                    </p>
<span class="text-xs text-slate-500 font-mono mt-2 block">Inter Regular / 14px / Leading 1.6</span>
</div>
</div>
</div>
<!-- BUTTONS CARD -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card h-full">
<h2 class="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">smart_button</span>
                Buttons
            </h2>
<div class="space-y-8">
<!-- Primary -->
<div class="flex flex-col gap-3">
<label class="text-xs font-semibold uppercase tracking-wider text-slate-500">Primary Actions</label>
<div class="flex flex-wrap gap-4 items-center">
<button class="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg shadow-subtle hover:shadow-glow transition-all active:scale-[0.98]">
                            Create Report
                        </button>
<button class="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg shadow-subtle flex items-center gap-2 hover:shadow-glow transition-all active:scale-[0.98]">
<span class="material-icons-round text-sm">add</span>
                            New Entry
                        </button>
<button class="p-2 bg-primary hover:bg-primary-hover text-white rounded-lg shadow-subtle hover:shadow-glow transition-all active:scale-[0.98]">
<span class="material-icons-round text-sm">search</span>
</button>
<!-- Disabled -->
<button class="px-4 py-2 bg-primary/50 text-white/50 cursor-not-allowed text-sm font-medium rounded-lg" disabled="">
                            Disabled
                        </button>
</div>
</div>
<!-- Secondary -->
<div class="flex flex-col gap-3">
<label class="text-xs font-semibold uppercase tracking-wider text-slate-500">Secondary Actions</label>
<div class="flex flex-wrap gap-4 items-center">
<button class="px-4 py-2 bg-surface-dark border border-border-dark hover:border-slate-500 text-slate-300 hover:text-white text-sm font-medium rounded-lg transition-colors active:scale-[0.98]">
                            Cancel
                        </button>
<button class="px-4 py-2 bg-surface-dark border border-border-dark hover:border-slate-500 text-slate-300 hover:text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors active:scale-[0.98]">
<span class="material-icons-outlined text-sm">file_upload</span>
                            Import
                        </button>
</div>
</div>
<!-- Ghost -->
<div class="flex flex-col gap-3">
<label class="text-xs font-semibold uppercase tracking-wider text-slate-500">Ghost / Text</label>
<div class="flex flex-wrap gap-4 items-center">
<button class="px-3 py-1.5 hover:bg-white/5 text-slate-400 hover:text-primary text-sm font-medium rounded-lg transition-colors">
                            View Details
                        </button>
<button class="flex items-center gap-1 text-slate-500 hover:text-rose-400 text-xs font-medium transition-colors px-2 py-1 hover:bg-rose-500/10 rounded">
<span class="material-icons-round text-sm">delete</span>
                            Delete
                        </button>
</div>
</div>
</div>
</div>
<!-- INPUTS & FORMS CARD -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card h-full">
<h2 class="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">input</span>
                Input Fields
            </h2>
<div class="space-y-5">
<!-- Standard Input -->
<div class="group">
<label class="block text-xs font-medium text-slate-400 mb-1.5 ml-1 group-focus-within:text-primary transition-colors">Job Title</label>
<div class="relative">
<input class="w-full bg-background-dark border border-border-dark rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm" placeholder="e.g. Senior Product Designer" type="text"/>
</div>
</div>
<!-- Input with Icon -->
<div class="group">
<label class="block text-xs font-medium text-slate-400 mb-1.5 ml-1 group-focus-within:text-primary transition-colors">Email Address</label>
<div class="relative">
<span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-icons-round text-slate-500 text-lg group-focus-within:text-primary transition-colors">mail</span>
</span>
<input class="w-full bg-background-dark border border-border-dark rounded-lg pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm" type="email" value="alex@joblens.io"/>
<span class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
<span class="material-icons-round text-emerald-500 text-lg">check_circle</span>
</span>
</div>
</div>
<!-- Text Area -->
<div class="group">
<label class="block text-xs font-medium text-slate-400 mb-1.5 ml-1 group-focus-within:text-primary transition-colors">Description</label>
<textarea class="w-full bg-background-dark border border-border-dark rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-y shadow-sm" placeholder="Describe the role requirements..." rows="3"></textarea>
</div>
<!-- Checkbox & Toggle -->
<div class="flex items-center justify-between pt-2">
<label class="flex items-center gap-3 cursor-pointer group">
<div class="relative flex items-center">
<input class="peer h-4 w-4 appearance-none rounded border border-slate-600 bg-background-dark checked:border-primary checked:bg-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" type="checkbox"/>
<span class="material-icons-round text-white text-xs absolute pointer-events-none opacity-0 peer-checked:opacity-100 left-0.5 transition-opacity">check</span>
</div>
<span class="text-sm text-slate-400 group-hover:text-slate-300 select-none">Remember settings</span>
</label>
<label class="flex items-center cursor-pointer relative">
<input checked="" class="sr-only peer" type="checkbox"/>
<div class="w-9 h-5 bg-background-dark border border-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary peer-checked:border-primary peer-checked:after:bg-white"></div>
</label>
</div>
</div>
</div>
<!-- BADGES & STATUS CARD -->
<div class="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card h-full">
<h2 class="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">sell</span>
                Status Badges
            </h2>
<div class="grid grid-cols-2 gap-y-6 gap-x-4">
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Success</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Active
                    </span>
</div>
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Warning</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
<span class="material-icons-round text-[10px]">warning</span>
                        Pending
                    </span>
</div>
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Error</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        Failed
                    </span>
</div>
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Neutral</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20">
                        Archived
                    </span>
</div>
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Primary</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                        New Feature
                    </span>
</div>
<div class="space-y-2">
<span class="text-xs text-slate-500 block mb-1">Outline</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-slate-600 text-slate-300">
                        Tag
                    </span>
</div>
</div>
<div class="mt-8 pt-6 border-t border-border-dark">
<h3 class="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-4">Contextual Usage</h3>
<div class="flex items-center justify-between bg-background-dark p-3 rounded-lg border border-border-dark">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
<span class="material-icons-round text-sm">description</span>
</div>
<div class="flex flex-col">
<span class="text-sm font-medium text-white">Q3 Report.pdf</span>
<span class="text-[10px] text-slate-500">2.4 MB</span>
</div>
</div>
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Processed
                    </span>
</div>
</div>
</div>
<!-- COMPONENT SHOWCASE CARD -->
<div class="col-span-1 lg:col-span-2 xl:col-span-1 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-card h-full flex flex-col">
<div class="flex items-center justify-between mb-6">
<h2 class="text-lg font-semibold flex items-center gap-2 text-slate-800 dark:text-slate-200">
<span class="material-icons-round text-primary">space_dashboard</span>
                    Card Component
                </h2>
<span class="text-xs text-slate-500 font-mono">w-full / rounded-xl</span>
</div>
<!-- Example Card Inside -->
<div class="flex-grow flex items-center justify-center bg-background-light dark:bg-background-dark p-4 rounded-lg border border-border-dark border-dashed">
<div class="w-full bg-surface-dark rounded-xl shadow-lg border border-border-dark overflow-hidden">
<div class="h-32 bg-gradient-to-br from-primary/20 via-background-dark to-background-dark relative p-4" data-alt="Abstract dark gradient background representing a card header area">
<div class="absolute top-4 right-4">
<span class="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-black/30 backdrop-blur-md text-white border border-white/10">
                                PREMIUM
                            </span>
</div>
</div>
<div class="p-5">
<div class="flex items-start justify-between mb-4">
<div>
<h3 class="text-base font-semibold text-white">Market Analysis</h3>
<p class="text-xs text-slate-400 mt-1">Daily overview of job trends.</p>
</div>
<div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
<span class="material-icons-round text-slate-400 text-sm">trending_up</span>
</div>
</div>
<div class="space-y-3 mb-6">
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500">Engineering</span>
<span class="text-emerald-400 font-mono">+12%</span>
</div>
<div class="w-full bg-slate-800 rounded-full h-1.5">
<div class="bg-emerald-500 h-1.5 rounded-full" style="width: 75%"></div>
</div>
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500">Design</span>
<span class="text-primary font-mono">+5%</span>
</div>
<div class="w-full bg-slate-800 rounded-full h-1.5">
<div class="bg-primary h-1.5 rounded-full" style="width: 45%"></div>
</div>
</div>
<button class="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg border border-slate-700 transition-colors">
                            View Full Report
                        </button>
</div>
</div>
</div>
<p class="mt-4 text-xs text-slate-500 text-center">
                This demonstrates the `shadow-lg`, `rounded-xl`, and internal padding consistency used in dashboard widgets.
            </p>
</div>
</main>
<!-- Footer -->
<footer class="max-w-7xl mx-auto mt-12 pt-8 border-t border-border-dark flex justify-between items-center text-slate-500 text-xs">
<div>
            © 2023 JobLens Inc. Design System v2.0
        </div>
<div class="flex gap-4">
<span class="hover:text-primary cursor-pointer transition-colors">Documentation</span>
<span class="hover:text-primary cursor-pointer transition-colors">Changelog</span>
<span class="hover:text-primary cursor-pointer transition-colors">Support</span>
</div>
</footer>
</body></html>