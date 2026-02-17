<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Analyze Job Posting Dashboard - JobLens</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#196ee6",
                        "background-light": "#f6f7f8",
                        "background-dark": "#111821",
                        "surface-dark": "#1a222c",
                        "surface-darker": "#151c24",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col">
<!-- Navigation Bar (Simplified for Context) -->
<nav class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-darker sticky top-0 z-50">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex justify-between h-16">
<div class="flex">
<div class="flex-shrink-0 flex items-center">
<div class="w-8 h-8 rounded bg-primary flex items-center justify-center mr-3">
<span class="text-white font-bold text-lg">J</span>
</div>
<span class="font-bold text-xl tracking-tight text-slate-900 dark:text-white">JobLens</span>
</div>
<div class="hidden sm:ml-10 sm:flex sm:space-x-8">
<a class="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium" href="#">Dashboard</a>
<a class="border-primary text-slate-900 dark:text-white inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium" href="#">Analyze</a>
<a class="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium" href="#">History</a>
</div>
</div>
<div class="flex items-center">
<button class="bg-surface-darker p-1 rounded-full text-slate-400 hover:text-white focus:outline-none">
<span class="material-icons">notifications</span>
</button>
<div class="ml-3 relative">
<div class="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
<span class="text-sm font-medium text-primary">JD</span>
</div>
</div>
</div>
</div>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-grow py-10 px-4 sm:px-6 lg:px-8">
<div class="max-w-4xl mx-auto space-y-8">
<!-- Header Section -->
<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
<div>
<h1 class="text-3xl font-bold leading-tight text-slate-900 dark:text-white">Analyze Job Posting</h1>
<p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Paste a job description below to generate AI-driven insights and match scores.</p>
</div>
<div class="flex items-center space-x-3">
<!-- Example of a past success badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
<span class="w-1.5 h-1.5 mr-1.5 bg-green-500 rounded-full"></span>
                        System Operational
                    </span>
</div>
</div>
<!-- Quick Presets Card -->
<div class="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800/50 p-6">
<div class="flex items-center justify-between mb-4">
<h3 class="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Quick Presets</h3>
<button class="text-xs text-primary hover:text-primary/80 font-medium transition-colors">View All Templates</button>
</div>
<div class="flex flex-wrap gap-3">
<button class="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20 transition-all">
<span class="material-icons text-base mr-2">code</span>
                        Software Engineer
                    </button>
<button class="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-surface-darker dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all">
<span class="material-icons text-base mr-2">brush</span>
                        Product Designer
                    </button>
<button class="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-surface-darker dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all">
<span class="material-icons text-base mr-2">analytics</span>
                        Data Analyst
                    </button>
<button class="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-surface-darker dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all">
<span class="material-icons text-base mr-2">campaign</span>
                        Marketing Manager
                    </button>
</div>
</div>
<!-- Main Input Area Card -->
<div class="bg-white dark:bg-surface-dark rounded-xl shadow-lg border border-slate-200 dark:border-slate-800/50 p-1">
<div class="p-6 md:p-8 space-y-6">
<!-- Alert Box (Subtle Error State) -->
<!-- Hidden by default, shown for demo purposes -->
<div class="hidden flex items-start gap-3 p-4 rounded-[12px] bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30">
<span class="material-icons text-red-600 dark:text-red-400 text-xl">error_outline</span>
<div class="flex-1">
<h4 class="text-sm font-medium text-red-800 dark:text-red-300">Analysis Failed</h4>
<p class="mt-1 text-sm text-red-700 dark:text-red-400/80">Unable to parse the text. Please ensure the job description contains valid characters and try again.</p>
</div>
<button class="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-200">
<span class="material-icons text-sm">close</span>
</button>
</div>
<!-- Input Area Wrapper -->
<div class="relative group">
<div class="absolute top-0 right-0 -mt-8 mb-2">
<span class="text-xs font-mono text-slate-400 dark:text-slate-500">0/5000 chars</span>
</div>
<label class="sr-only" for="job-description">Job Description</label>
<div class="relative">
<textarea class="block w-full rounded-lg border-0 py-4 px-5 text-slate-900 dark:text-slate-100 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-slate-50 dark:bg-surface-darker resize-none transition-shadow" id="job-description" name="job-description" placeholder="Paste the job description here... (e.g. Responsibilities, Qualifications, Benefits)" rows="12"></textarea>
<!-- Formatting Toolbar (Bottom of Textarea) -->
<div class="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2 py-1 bg-transparent opacity-50 group-hover:opacity-100 transition-opacity">
<div class="flex space-x-1">
<button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400" title="Clear">
<span class="material-icons text-sm">delete_outline</span>
</button>
<button class="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400" title="Paste from Clipboard">
<span class="material-icons text-sm">content_paste</span>
</button>
</div>
</div>
</div>
</div>
<!-- Action Area -->
<div class="flex items-center justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
<div class="flex items-center gap-4">
<span class="text-sm text-slate-500 dark:text-slate-400">Estimated time: ~10s</span>
<!-- Active Button State -->
<button class="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all active:scale-95" type="button">
<span class="material-icons text-lg mr-2">auto_awesome</span>
                                Analyze Job
                            </button>
<!-- Loading State Button (Commented out, shown for alternative structure) -->
<!-- 
                            <button type="button" disabled class="inline-flex items-center justify-center rounded-lg bg-primary/70 px-8 py-3 text-sm font-semibold text-white/80 shadow-sm cursor-not-allowed">
                                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing...
                            </button> 
                            -->
</div>
</div>
</div>
</div>
<!-- Recent Analysis Grid (Bonus Section for Context) -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<div class="col-span-1 md:col-span-3">
<h3 class="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-4">Recent Analyses</h3>
</div>
<!-- Card 1 -->
<div class="group relative bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800/50 hover:border-primary/50 transition-colors p-5 cursor-pointer">
<div class="flex justify-between items-start mb-2">
<div class="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
<span class="material-icons">developer_mode</span>
</div>
<span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-500/10 text-green-500">
                            95% Match
                        </span>
</div>
<h4 class="text-base font-semibold text-slate-900 dark:text-white mb-1">Senior Frontend Dev</h4>
<p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Analyzed 2 hours ago</p>
<div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
<div class="bg-primary h-1.5 rounded-full" style="width: 95%"></div>
</div>
</div>
<!-- Card 2 -->
<div class="group relative bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800/50 hover:border-primary/50 transition-colors p-5 cursor-pointer">
<div class="flex justify-between items-start mb-2">
<div class="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
<span class="material-icons">design_services</span>
</div>
<span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-yellow-500/10 text-yellow-500">
                            64% Match
                        </span>
</div>
<h4 class="text-base font-semibold text-slate-900 dark:text-white mb-1">UX/UI Lead</h4>
<p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Analyzed yesterday</p>
<div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
<div class="bg-yellow-500 h-1.5 rounded-full" style="width: 64%"></div>
</div>
</div>
<!-- Card 3 -->
<div class="group relative bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800/50 hover:border-primary/50 transition-colors p-5 cursor-pointer">
<div class="flex justify-between items-start mb-2">
<div class="h-10 w-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-500">
<span class="material-icons">campaign</span>
</div>
<span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-500/10 text-green-500">
                            88% Match
                        </span>
</div>
<h4 class="text-base font-semibold text-slate-900 dark:text-white mb-1">Growth Manager</h4>
<p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Analyzed 3 days ago</p>
<div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
<div class="bg-primary h-1.5 rounded-full" style="width: 88%"></div>
</div>
</div>
</div>
</div>
</main>
</body></html>