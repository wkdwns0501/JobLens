<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>JobLens - Report History</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#196ee6",
                        "primary-hover": "#1661c9",
                        "background-light": "#f6f7f8",
                        "background-dark": "#111821",
                        "surface-dark": "#1f2937",
                        "surface-border": "#374151",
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
        body {
            font-family: 'Inter', sans-serif;
        }
        /* Custom scrollbar for dark mode */
        ::-webkit-scrollbar {
            width: 8px;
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
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex flex-col">
<!-- Navbar Placeholder for context -->
<nav class="border-b border-gray-200 dark:border-surface-border bg-white dark:bg-[#161e2a] px-6 py-4 flex items-center justify-between sticky top-0 z-50">
<div class="flex items-center space-x-3">
<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white font-bold text-sm">JL</div>
<span class="font-bold text-lg tracking-tight">JobLens</span>
</div>
<div class="flex items-center space-x-4 text-sm font-medium text-gray-500 dark:text-gray-400">
<a class="hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="text-primary" href="#">Reports</a>
<a class="hover:text-primary transition-colors" href="#">Market Data</a>
<div class="w-8 h-8 rounded-full bg-surface-dark border border-surface-border overflow-hidden">
<img alt="User Profile" class="w-full h-full object-cover" data-alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzXCm4NE8t6ZIy5U-CHnM0gMoBy_pAxhAzpDw49mIkjCm_WoWbq2bSairiYvgQ7QaXN3OwmPf3QP6ZioQvGAxVyIzGLa15IOCRleytJSWU6W0NUYfCuEW_-NKMCNS9rfGpkK3VRqqxtJMSnOig81ToskAOFPSAJRS4LJBSWF0eXBwlz8XqzYKxvb5YLDW_fwzOXvcBIeVJThJz9sV-nmXxTB8M3w0j4WJ_y1YtnIl1L7Vc9LuiOyVS1k71JWssyUrSpS4cfNo4VsI"/>
</div>
</div>
</nav>
<!-- Main Content -->
<main class="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl">
<!-- Header Section -->
<header class="mb-8">
<h1 class="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Report History</h1>
<p class="text-gray-500 dark:text-gray-400 max-w-2xl">
                View, manage, and compare your generated analysis reports. Track market trends and salary insights over time.
            </p>
</header>
<!-- Toolbar Section -->
<div class="bg-white dark:bg-[#161e2a] rounded-xl border border-gray-200 dark:border-surface-border p-4 mb-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
<!-- Left Controls: Search & Sort -->
<div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
<div class="relative group">
<span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
<span class="material-icons-outlined text-[20px]">search</span>
</span>
<input class="pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-surface-border rounded-lg text-sm w-full sm:w-64 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder-gray-400 dark:text-white" placeholder="Search reports..." type="text"/>
</div>
<div class="relative">
<select class="appearance-none pl-4 pr-10 py-2.5 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-surface-border rounded-lg text-sm w-full sm:w-auto focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none cursor-pointer dark:text-white">
<option>Sort by: Date (Newest)</option>
<option>Sort by: Date (Oldest)</option>
<option>Sort by: Name (A-Z)</option>
</select>
<span class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
<span class="material-icons-outlined text-[20px]">expand_more</span>
</span>
</div>
</div>
<!-- Right Controls: Actions & Pagination -->
<div class="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
<div class="flex items-center gap-2">
<button class="px-4 py-2.5 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                        Clear All
                    </button>
<button class="px-4 py-2.5 bg-gray-200 dark:bg-surface-border text-gray-400 dark:text-gray-500 rounded-lg text-sm font-medium cursor-not-allowed flex items-center gap-2 transition-colors border border-transparent" disabled="">
<span class="material-icons-outlined text-[18px]">compare_arrows</span>
                        Compare <span class="hidden sm:inline">(0)</span>
</button>
</div>
<div class="h-6 w-px bg-gray-200 dark:bg-surface-border hidden sm:block"></div>
<div class="flex items-center gap-2 bg-gray-50 dark:bg-surface-dark p-1 rounded-lg border border-gray-200 dark:border-surface-border">
<button class="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-surface-border text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
<span class="material-icons-outlined text-[18px]">chevron_left</span>
</button>
<span class="text-xs font-medium px-2 text-gray-600 dark:text-gray-300">1 of 5</span>
<button class="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-surface-border text-gray-600 dark:text-gray-300 transition-colors">
<span class="material-icons-outlined text-[18px]">chevron_right</span>
</button>
</div>
</div>
</div>
<!-- List Content -->
<div class="space-y-4">
<!-- Card 1 -->
<div class="group bg-white dark:bg-[#161e2a] rounded-xl p-5 border border-gray-200 dark:border-surface-border shadow-sm hover:shadow-md hover:border-primary/30 dark:hover:border-primary/50 transition-all duration-200 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
<!-- Selection & Main Info -->
<div class="flex items-start gap-4 flex-grow w-full sm:w-auto">
<div class="pt-1">
<input class="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-surface-dark cursor-pointer" type="checkbox"/>
</div>
<div class="flex-grow">
<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Q3 Market Analysis - Engineering Roles</h3>
<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">calendar_today</span>
<span>Oct 24, 2023</span>
</div>
<div class="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">fingerprint</span>
<span>ID: #8823X</span>
</div>
</div>
<!-- Preview Bullets -->
<div class="flex flex-col sm:flex-row gap-3 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-surface-dark/50 p-3 rounded-lg border border-gray-100 dark:border-surface-border/50">
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
<span>Salary trends up 12% YoY</span>
</div>
<div class="hidden sm:block w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
<span>Top Skill: TypeScript</span>
</div>
</div>
</div>
</div>
<!-- Actions -->
<div class="flex items-center gap-3 w-full sm:w-auto justify-end border-t sm:border-t-0 border-gray-100 dark:border-surface-border pt-4 sm:pt-0">
<button class="px-4 py-2 rounded-lg border border-gray-200 dark:border-surface-border text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors text-sm font-medium bg-white dark:bg-transparent">
                        Open Report
                    </button>
<button class="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
<span class="material-icons-outlined">delete_outline</span>
</button>
</div>
</div>
<!-- Card 2 -->
<div class="group bg-white dark:bg-[#161e2a] rounded-xl p-5 border border-gray-200 dark:border-surface-border shadow-sm hover:shadow-md hover:border-primary/30 dark:hover:border-primary/50 transition-all duration-200 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
<div class="flex items-start gap-4 flex-grow w-full sm:w-auto">
<div class="pt-1">
<input class="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-surface-dark cursor-pointer" type="checkbox"/>
</div>
<div class="flex-grow">
<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">UX Design Salary Benchmark 2023</h3>
<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">calendar_today</span>
<span>Oct 22, 2023</span>
</div>
<div class="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">fingerprint</span>
<span>ID: #8819A</span>
</div>
</div>
<div class="flex flex-col sm:flex-row gap-3 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-surface-dark/50 p-3 rounded-lg border border-gray-100 dark:border-surface-border/50">
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
<span>Remote roles +15% demand</span>
</div>
<div class="hidden sm:block w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
<span>Senior level gap widening</span>
</div>
</div>
</div>
</div>
<div class="flex items-center gap-3 w-full sm:w-auto justify-end border-t sm:border-t-0 border-gray-100 dark:border-surface-border pt-4 sm:pt-0">
<button class="px-4 py-2 rounded-lg border border-gray-200 dark:border-surface-border text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors text-sm font-medium bg-white dark:bg-transparent">
                        Open Report
                    </button>
<button class="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
<span class="material-icons-outlined">delete_outline</span>
</button>
</div>
</div>
<!-- Card 3 -->
<div class="group bg-white dark:bg-[#161e2a] rounded-xl p-5 border border-gray-200 dark:border-surface-border shadow-sm hover:shadow-md hover:border-primary/30 dark:hover:border-primary/50 transition-all duration-200 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
<div class="flex items-start gap-4 flex-grow w-full sm:w-auto">
<div class="pt-1">
<input class="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-surface-dark cursor-pointer" type="checkbox"/>
</div>
<div class="flex-grow">
<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Product Management - EMEA Region</h3>
<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">calendar_today</span>
<span>Oct 18, 2023</span>
</div>
<div class="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">fingerprint</span>
<span>ID: #8755C</span>
</div>
</div>
<div class="flex flex-col sm:flex-row gap-3 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-surface-dark/50 p-3 rounded-lg border border-gray-100 dark:border-surface-border/50">
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
<span>Market sat. in London</span>
</div>
<div class="hidden sm:block w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
<span>Emerging Hub: Berlin</span>
</div>
</div>
</div>
</div>
<div class="flex items-center gap-3 w-full sm:w-auto justify-end border-t sm:border-t-0 border-gray-100 dark:border-surface-border pt-4 sm:pt-0">
<button class="px-4 py-2 rounded-lg border border-gray-200 dark:border-surface-border text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors text-sm font-medium bg-white dark:bg-transparent">
                        Open Report
                    </button>
<button class="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
<span class="material-icons-outlined">delete_outline</span>
</button>
</div>
</div>
<!-- Card 4 (Selected State Example) -->
<div class="group bg-primary/5 dark:bg-primary/5 rounded-xl p-5 border border-primary/40 dark:border-primary/40 shadow-sm flex flex-col sm:flex-row gap-5 items-start sm:items-center">
<div class="flex items-start gap-4 flex-grow w-full sm:w-auto">
<div class="pt-1">
<input checked="" class="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-surface-dark cursor-pointer" type="checkbox"/>
</div>
<div class="flex-grow">
<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Q2 Competitor Analysis - Fintech</h3>
<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">calendar_today</span>
<span>Sep 30, 2023</span>
</div>
<div class="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-1.5">
<span class="material-icons-outlined text-[16px]">fingerprint</span>
<span>ID: #8601F</span>
</div>
</div>
<div class="flex flex-col sm:flex-row gap-3 text-sm text-gray-600 dark:text-gray-300 bg-white/50 dark:bg-surface-dark/50 p-3 rounded-lg border border-primary/20 dark:border-primary/20">
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
<span>New entrant detected</span>
</div>
<div class="hidden sm:block w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
<div class="flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
<span>Pricing model shift</span>
</div>
</div>
</div>
</div>
<div class="flex items-center gap-3 w-full sm:w-auto justify-end border-t sm:border-t-0 border-gray-200 dark:border-primary/20 pt-4 sm:pt-0">
<button class="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-sm font-medium bg-white dark:bg-transparent">
                        Open Report
                    </button>
<button class="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
<span class="material-icons-outlined">delete_outline</span>
</button>
</div>
</div>
</div>
<!-- Bottom Pagination (Optional Secondary) -->
<div class="mt-8 flex justify-center">
<button class="text-sm text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                Load more reports
                <span class="material-icons-outlined text-[16px]">expand_more</span>
</button>
</div>
</main>
</body></html>