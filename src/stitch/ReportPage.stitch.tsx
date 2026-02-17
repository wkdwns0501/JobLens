<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Job Analysis Report View</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#196ee6",
                        "background-light": "#f6f7f8",
                        "background-dark": "#111821",
                        "surface-dark": "#1a222c", // Slightly lighter than background-dark for cards
                        "surface-hover": "#242e3b",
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
        /* Custom scrollbar for dark mode aesthetic */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #111821; 
        }
        ::-webkit-scrollbar-thumb {
            background: #2c3b4e; 
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #374a62; 
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display min-h-screen selection:bg-primary selection:text-white pb-12">
<!-- Top Navigation Placeholder (Simulated for context) -->
<nav class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark sticky top-0 z-50">
<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex justify-between h-16">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-lg">J</div>
<span class="font-semibold text-lg tracking-tight dark:text-white">JobLens</span>
</div>
<div class="flex items-center gap-4">
<div class="hidden md:flex items-center text-sm text-slate-500 dark:text-slate-400">
<span class="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">Dashboard</span>
<span class="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors font-medium text-primary">Analysis</span>
<span class="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">History</span>
</div>
<img alt="User profile avatar" class="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700" data-alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1Q-zMoL-gBGPBy87883hZHgpqsJEvA_hglwzr5YN9jWs38R_3Gj4hgi9S7L5ySo2YonwEWESef-35VfZMPU9lcml8PK2ayJrIkek_AIPK6o2GbdAicP4n9rnYH3PzAMjsZ9tBdUCYa_fFvdtIpRv2VB6ZWsTQF8YaVpCXZ9MyQcd6c_kyxleqRl9UMrx3FwfszAuFj5hXyTNVuDRSzyZjfW0pUQNgT6SKpqxbQbwU7F_N-CAmKcmhGpAHBIU_wgiMn28ezlNMtjA"/>
</div>
</div>
</div>
</nav>
<!-- Main Content Container -->
<main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
<!-- Header Card -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm p-6 lg:p-8">
<div class="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
<div class="space-y-3">
<div class="flex items-center gap-2 mb-1">
<span class="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
                            Completed
                        </span>
<span class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
<span class="material-icons text-[14px]">calendar_today</span> Oct 24, 2023
                        </span>
</div>
<h1 class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                        Senior Frontend Engineer
                        <span class="block text-lg font-normal text-slate-500 dark:text-slate-400 mt-1">Acme Corp • Remote</span>
</h1>
<div class="flex items-center gap-2 text-xs font-mono text-slate-400 dark:text-slate-500">
                        ID: <span class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">#JL-8842</span>
</div>
</div>
<div class="flex flex-wrap items-center gap-3">
<button class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all">
<span class="material-icons text-lg">arrow_back</span>
                        Back
                    </button>
<button class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all">
<span class="material-icons text-lg">print</span>
                        Print
                    </button>
<button class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-lg shadow-primary/20 transition-all">
<span class="material-icons text-lg">content_copy</span>
                        Copy MD
                    </button>
</div>
</div>
</div>
<!-- Headline Card -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm overflow-hidden">
<div class="p-6 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-3">
<div class="p-2 bg-primary/10 rounded-lg text-primary">
<span class="material-icons">tips_and_updates</span>
</div>
<h2 class="text-lg font-semibold text-slate-900 dark:text-white">Executive Headline</h2>
</div>
<div class="p-6 md:p-8 bg-gradient-to-r from-white to-slate-50 dark:from-surface-dark dark:to-[#161d26]">
<p class="text-xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                    This role seeks a <span class="text-primary font-semibold">product-minded frontend specialist</span> who can architect scalable React systems while collaborating closely with design teams to refine the user experience for a high-traffic SaaS platform.
                </p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<!-- Summary Card -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm h-full">
<div class="p-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-3">
<div class="p-1.5 bg-purple-500/10 rounded text-purple-500 dark:text-purple-400">
<span class="material-icons text-xl">short_text</span>
</div>
<h2 class="font-semibold text-slate-900 dark:text-white">Role Summary</h2>
</div>
<div class="p-6">
<ul class="space-y-4">
<li class="flex items-start gap-3">
<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">Lead the migration of legacy components to a modern Next.js 14 architecture.</span>
</li>
<li class="flex items-start gap-3">
<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">Mentor 2 junior engineers and conduct rigorous code reviews.</span>
</li>
<li class="flex items-start gap-3">
<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">Optimize core web vitals, specifically LCP and CLS, for the main dashboard.</span>
</li>
<li class="flex items-start gap-3">
<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">Collaborate with Product on A/B testing implementation strategies.</span>
</li>
</ul>
</div>
</div>
<!-- Resume Strategy Card -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm h-full">
<div class="p-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-3">
<div class="p-1.5 bg-emerald-500/10 rounded text-emerald-600 dark:text-emerald-400">
<span class="material-icons text-xl">fact_check</span>
</div>
<h2 class="font-semibold text-slate-900 dark:text-white">Resume Strategy</h2>
</div>
<div class="p-6">
<ul class="space-y-4">
<li class="flex items-start gap-3">
<span class="material-icons text-emerald-500 text-lg shrink-0">check_circle</span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
<strong class="text-slate-800 dark:text-slate-200 font-medium">Highlight performance wins:</strong> Specifically mention percentage improvements in load times.
                            </span>
</li>
<li class="flex items-start gap-3">
<span class="material-icons text-emerald-500 text-lg shrink-0">check_circle</span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
<strong class="text-slate-800 dark:text-slate-200 font-medium">Show leadership:</strong> Add a bullet point about code review processes or mentorship.
                            </span>
</li>
<li class="flex items-start gap-3">
<span class="material-icons text-emerald-500 text-lg shrink-0">check_circle</span>
<span class="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
<strong class="text-slate-800 dark:text-slate-200 font-medium">Keywords:</strong> Ensure "TypeScript", "Next.js", and "CI/CD" appear in your skills section.
                            </span>
</li>
</ul>
</div>
</div>
</div>
<!-- Skills Analysis Card -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm">
<div class="p-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="p-1.5 bg-primary/10 rounded text-primary">
<span class="material-icons text-xl">psychology</span>
</div>
<h2 class="font-semibold text-slate-900 dark:text-white">Skills Analysis</h2>
</div>
<span class="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">24 Keywords Found</span>
</div>
<div class="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
<!-- Must Haves -->
<div class="p-6">
<h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-red-500"></span>
                        Must Haves
                    </h3>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            React.js
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            TypeScript
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            HTML5/CSS3
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            State Management
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            REST APIs
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            Git
                        </span>
</div>
</div>
<!-- Nice to Haves -->
<div class="p-6">
<h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-slate-400"></span>
                        Nice to Have
                    </h3>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            GraphQL
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            AWS
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            Jest/Cypress
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            Figma
                        </span>
<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            Tailwind CSS
                        </span>
</div>
</div>
</div>
</div>
<!-- Interview Questions -->
<div class="bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm">
<div class="p-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-3">
<div class="p-1.5 bg-orange-500/10 rounded text-orange-600 dark:text-orange-400">
<span class="material-icons text-xl">forum</span>
</div>
<h2 class="font-semibold text-slate-900 dark:text-white">Generated Interview Questions</h2>
</div>
<div class="p-6 space-y-4">
<div class="group relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 hover:border-primary transition-colors">
<p class="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">Q: Can you describe a time you had to optimize a React application for performance?</p>
<p class="text-sm text-slate-500 dark:text-slate-400">Focus on specific metrics (LCP, TTI) and the tools you used (Profiler, Lighthouse).</p>
</div>
<div class="group relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 hover:border-primary transition-colors">
<p class="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">Q: How do you approach state management in complex applications?</p>
<p class="text-sm text-slate-500 dark:text-slate-400">Discuss trade-offs between Context API, Redux, and Zustand/Jotai.</p>
</div>
<div class="group relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 hover:border-primary transition-colors">
<p class="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">Q: Describe your experience collaborating with designers.</p>
<p class="text-sm text-slate-500 dark:text-slate-400">Mention tools like Figma and how you handle design system constraints.</p>
</div>
</div>
</div>
<!-- Confidence Note -->
<div class="bg-gradient-to-r from-slate-100 to-white dark:from-[#1e252e] dark:to-surface-dark rounded-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
<div class="flex items-center gap-4">
<div class="flex items-center justify-center w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
<span class="material-icons">analytics</span>
</div>
<div>
<h3 class="font-semibold text-slate-900 dark:text-white">Analysis Confidence: High (92%)</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 max-w-lg">
                        This report was generated based on the latest JD and industry trends. Resume matching logic was updated 2 hours ago.
                    </p>
</div>
</div>
<button class="text-xs text-primary hover:text-blue-400 font-medium underline underline-offset-2">
                Learn how this is calculated
            </button>
</div>
</main>
</body></html>