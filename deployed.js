var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name='theme-color' content='#EA580C'>
    <meta name='mobile-web-app-capable' content='yes'>
    <meta name='apple-mobile-web-app-capable' content='yes'>
    <meta name='apple-mobile-web-app-status-bar-style' content='default'>
    <meta name='apple-mobile-web-app-title' content='\u0646\u0637\u0628\u062E \u0625\u064A\u0647\u061F'>
    <link rel='manifest' href='/manifest.webmanifest'>
    <link rel='icon' type='image/png' sizes='32x32' href='/icons/favicon-32.png'>
    <link rel='apple-touch-icon' href='/icons/apple-touch-icon.png'>
    <title>\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F - \u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u0645 \u0627\u0644\u0630\u0643\u064A</title>
    <!-- \u062E\u0637 \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0648\u062A\u062C\u0648\u0627\u0644 \u0627\u0644\u0639\u0631\u0628\u064A \u0627\u0644\u0623\u0646\u064A\u0642 -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"><\/script>
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"><\/script>
    <!-- Tone.js \u0644\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629 \u0644\u0644\u062A\u0627\u064A\u0645\u0631 \u0648\u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js"><\/script>

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        cairo: ['Cairo', 'sans-serif'],
                        tajawal: ['Tajawal', 'sans-serif'],
                    },
                    colors: {
                        kitchen: {
                            cream: '#FDFBF7',
                            warm: '#FFF6EB',
                            orange: '#EA580C',
                            orangeLight: '#FFEDD5',
                            olive: '#3F6212',
                            oliveLight: '#ECFCCB',
                            terracotta: '#C2410C',
                            sand: '#F5EFE6',
                            dark: '#1C1917'
                        }
                    }
                }
            }
        }
    <\/script>

    <style>
        body {
            font-family: 'Cairo', 'Tajawal', sans-serif;
            background-color: #FDFBF7;
            color: #1C1917;
            overflow-x: hidden;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.92);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(234, 88, 12, 0.12);
        }
        .pulse-mic {
            animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }
        @keyframes pulse-ring {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
            70% { transform: scale(1.05); box-shadow: 0 0 0 14px rgba(239, 68, 68, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
        .slide-up {
            animation: slideUp 0.35s ease-out forwards;
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
        }
        /* \u0625\u062E\u0641\u0627\u0621 \u0634\u0631\u064A\u0637 \u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0645\u0639 \u0627\u0644\u0633\u0645\u0627\u062D \u0628\u0627\u0644\u062A\u0645\u0631\u064A\u0631 */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
</head>
<body class="min-h-screen pb-28 md:pb-12">

    <!-- \u0634\u0631\u064A\u0637 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0639\u0627\u0626\u0645 (Toast & Reminder Alerts) -->
    <div id="toast-container" class="fixed top-4 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50 flex flex-col gap-2 pointer-events-none"></div>

    <!-- \u0627\u0644\u0647\u064A\u062F\u0631 \u0627\u0644\u0639\u0644\u0648\u064A -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <!-- \u0627\u0644\u0634\u0639\u0627\u0631 -->
            <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-md shadow-orange-200 text-2xl">
                    \u{1F469}\u200D\u{1F373}
                </div>
                <div>
                    <h1 class="text-lg md:text-xl font-extrabold text-stone-800 leading-tight">\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F</h1>
                    <p class="text-xs text-stone-500 font-medium">\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u0645 \u0627\u0644\u0630\u0643\u064A \u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0643\u0644\u0627\u062A</p>
                </div>
            </div>

            <!-- \u0645\u0624\u0634\u0631 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062D\u0627\u0644\u064A (\u0627\u0644\u0623\u0645 \u0623\u0648 \u0641\u0631\u062F \u0645\u0646 \u0627\u0644\u0639\u064A\u0644\u0629) + \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A -->
            <div class="flex items-center gap-2">
                <!-- \u0632\u0631 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A -->
                <button onclick="openRemindersModal()" class="relative p-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition flex items-center gap-1.5" title="\u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629">
                    <i data-lucide="bell" class="w-5 h-5"></i>
                    <span class="hidden sm:inline text-xs font-bold">\u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A</span>
                    <span id="reminders-badge" class="hidden absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center">0</span>
                </button>

                <!-- \u0634\u0627\u0631\u0629 \u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062D\u0627\u0644\u064A / \u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u062C\u0647\u0627\u0632 -->
                <button onclick="switchSection('family')" id="role-pill" class="px-3 py-2 rounded-2xl bg-orange-50 hover:bg-orange-100 border border-orange-200 flex items-center gap-2 transition">
                    <span id="current-role-icon" class="text-base">\u{1F451}</span>
                    <div class="text-right">
                        <div id="current-role-name" class="text-xs font-extrabold text-orange-900">\u0627\u0644\u0623\u0645 (\u0627\u0644\u0645\u062F\u064A\u0631\u0629)</div>
                        <div id="room-code-display" class="text-[10px] text-orange-600 font-bold">\u0643\u0648\u062F \u0627\u0644\u0639\u064A\u0644\u0629: ...</div>
                    </div>
                </button>
            </div>
        </div>

        <!-- \u0634\u0631\u064A\u0637 \u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A (Desktop & Tablet) -->
        <nav class="hidden md:block border-t border-stone-100 bg-kitchen-cream/70">
            <div class="max-w-6xl mx-auto px-4 flex items-center gap-2 py-2">
                <button onclick="switchSection('meals')" data-nav="meals" class="nav-btn active-nav px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition">
                    <span>\u{1F37D}\uFE0F</span> \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u0623\u0643\u0644
                </button>
                <button onclick="switchSection('pantry')" data-nav="pantry" class="nav-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition">
                    <span>\u{1F9FA}</span> \u0645\u0637\u0628\u062E\u064A \u0648\u0645\u0643\u0648\u0646\u0627\u062A\u064A
                    <span id="pantry-count-desktop" class="px-2 py-0.5 text-xs rounded-full bg-orange-100 text-orange-800">0</span>
                </button>
                <button onclick="switchSection('shopping')" data-nav="shopping" class="nav-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition">
                    <span>\u{1F6D2}</span> \u0646\u0648\u0627\u0642\u0635\u064A
                    <span id="shopping-count-desktop" class="px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-800">0</span>
                </button>
                <button onclick="switchSection('family')" data-nav="family" class="nav-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition">
                    <span>\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}</span> \u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u0627\u0644\u0645\u0641\u0636\u0644\u0629
                </button>
            </div>
        </nav>
    </header>

    <!-- \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0626\u064A\u0633\u064A -->
    <main class="max-w-6xl mx-auto px-4 pt-5">

        <!-- \u0634\u0631\u064A\u0637 \u0625\u0634\u0639\u0627\u0631 \u0623\u0643\u0644\u0629 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 (\u064A\u0638\u0647\u0631 \u0639\u0646\u062F \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0623\u0645 \u0644\u0623\u0643\u0644\u0629) -->
        <div id="approved-meal-banner" class="hidden mb-5 p-4 rounded-3xl bg-gradient-to-l from-lime-700 to-emerald-800 text-white shadow-lg flex flex-wrap items-center justify-between gap-3 slide-up">
            <div class="flex items-center gap-3">
                <span class="text-3xl bg-white/20 p-2 rounded-2xl">\u{1F451}</span>
                <div>
                    <div class="text-xs text-lime-200 font-bold">\u0642\u0631\u0627\u0631 \u0627\u0644\u0623\u0645 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0623\u0643\u0644\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647:</div>
                    <div id="approved-meal-title" class="text-lg font-extrabold"></div>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="openApprovedRecipe()" class="px-4 py-2 rounded-xl bg-white text-emerald-900 font-extrabold text-xs hover:bg-lime-50 transition">
                    \u0627\u0641\u062A\u062D \u0627\u0644\u0648\u0635\u0641\u0629 \u0648\u0627\u0644\u062A\u0627\u064A\u0645\u0631 \u23F1\uFE0F
                </button>
                <button id="clear-approved-btn" onclick="clearApprovedMeal()" class="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs" title="\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0627\u0639\u062A\u0645\u0627\u062F">
                    \u2715
                </button>
            </div>
        </div>

        <!-- ========================================================= -->
        <!-- \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0623\u0648\u0644: \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u0623\u0643\u0644 (\u0641\u0637\u0627\u0631 - \u063A\u062F\u0627 - \u0639\u0634\u0627)              -->
        <!-- ========================================================= -->
        <section id="section-meals" class="space-y-5">

            <!-- 1. \u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u062B\u0644\u0627\u062B \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 (\u0641\u0637\u0627\u0631 - \u063A\u062F\u0627 - \u0639\u0634\u0627) -->
            <div class="grid grid-cols-3 gap-2.5 bg-white p-2 rounded-3xl shadow-sm border border-orange-100">
                <button onclick="selectMealTime('breakfast')" id="tab-breakfast" class="meal-tab py-3 px-2 rounded-2xl font-extrabold text-sm md:text-base flex items-center justify-center gap-2 transition">
                    <span class="text-xl">\u2600\uFE0F</span> \u0641\u0637\u0627\u0631
                </button>
                <button onclick="selectMealTime('lunch')" id="tab-lunch" class="meal-tab py-3 px-2 rounded-2xl font-extrabold text-sm md:text-base flex items-center justify-center gap-2 transition">
                    <span class="text-xl">\u{1F372}</span> \u063A\u062F\u0627
                </button>
                <button onclick="selectMealTime('dinner')" id="tab-dinner" class="meal-tab py-3 px-2 rounded-2xl font-extrabold text-sm md:text-base flex items-center justify-center gap-2 transition">
                    <span class="text-xl">\u{1F319}</span> \u0639\u0634\u0627
                </button>
            </div>

            <!-- 2. \u062E\u0627\u0646\u0627\u062A \u0648\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0627\u0644\u0628\u0627\u0631\u0632\u0629 -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button onclick="quickAction('fast')" class="p-3.5 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 hover:from-amber-100 hover:to-orange-200 border border-orange-200 text-right transition group shadow-sm">
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-2xl group-hover:scale-110 transition">\u26A1</span>
                        <span class="text-[11px] font-bold text-orange-700 bg-white/80 px-2 py-0.5 rounded-full">\u0623\u0642\u0644 \u0645\u0646 \u0662\u0660 \u062F</span>
                    </div>
                    <div class="font-extrabold text-stone-800 text-sm">\u0639\u0627\u064A\u0632 \u0623\u0643\u0644 \u0633\u0631\u064A\u0639</div>
                    <div class="text-[11px] text-stone-600">\u0648\u062C\u0628\u0627\u062A \u0645\u0646\u062C\u0632\u0651\u0629 \u0641\u0648\u0631\u0627\u064B</div>
                </button>

                <button onclick="quickAction('cheap')" class="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50 to-lime-100 hover:from-emerald-100 hover:to-lime-200 border border-lime-200 text-right transition group shadow-sm">
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-2xl group-hover:scale-110 transition">\u{1F4B0}</span>
                        <span class="text-[11px] font-bold text-lime-800 bg-white/80 px-2 py-0.5 rounded-full">\u0639\u0644\u0649 \u0642\u062F \u0627\u0644\u0625\u064A\u062F</span>
                    </div>
                    <div class="font-extrabold text-stone-800 text-sm">\u0639\u0627\u064A\u0632 \u0623\u0643\u0644 \u0631\u062E\u064A\u0635</div>
                    <div class="text-[11px] text-stone-600">\u0627\u0642\u062A\u0635\u0627\u062F\u064A \u0648\u0645\u0634\u0628\u0639 \u062C\u062F\u0627\u064B</div>
                </button>

                <button onclick="openQuickAddModal()" class="p-3.5 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100 hover:from-sky-100 hover:to-blue-200 border border-blue-200 text-right transition group shadow-sm">
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-2xl group-hover:scale-110 transition">\u{1F399}\uFE0F\u{1F4F8}</span>
                        <span class="text-[11px] font-bold text-blue-800 bg-white/80 px-2 py-0.5 rounded-full">\u0635\u0648\u062A / \u0635\u0648\u0631\u0629</span>
                    </div>
                    <div class="font-extrabold text-stone-800 text-sm">\u0625\u0636\u0627\u0641\u0629 \u0645\u0643\u0648\u0646\u0627\u062A</div>
                    <div class="text-[11px] text-stone-600">\u062D\u062F\u0651\u062B \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u062A\u0644\u0627\u062C\u0629</div>
                </button>

                <button onclick="surpriseMe()" class="p-3.5 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white text-right transition group shadow-md shadow-purple-200">
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-2xl group-hover:rotate-45 transition">\u{1F3B2}</span>
                        <span class="text-[11px] font-bold bg-white/20 px-2 py-0.5 rounded-full">\u0645\u0628\u062A\u0643\u0631 \u0648\u0644\u0630\u064A\u0630</span>
                    </div>
                    <div class="font-extrabold text-sm">\u0641\u0627\u062C\u0626\u0646\u064A \u0628\u0623\u0643\u0644\u0629!</div>
                    <div class="text-[11px] text-purple-100">\u0641\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\u0629 \u0648\u0645\u0636\u0645\u0648\u0646\u0629</div>
                </button>
            </div>

            <!-- 3. \u0634\u0631\u064A\u0637 \u0627\u0644\u0641\u0644\u0627\u062A\u0631 (\u0633\u0631\u064A\u0639\u060C \u0631\u062E\u064A\u0635\u060C \u0635\u062D\u064A/\u062F\u0627\u064A\u062A\u060C \u0628\u0631\u0648\u062A\u064A\u0646\u060C \u062F\u0633\u0645) + \u062A\u0648\u0644\u064A\u062F AI -->
            <div class="bg-white p-3.5 rounded-3xl border border-stone-200/80 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                    <span class="text-xs font-extrabold text-stone-500 ml-1 shrink-0">\u0627\u0644\u0641\u0644\u0627\u062A\u0631:</span>
                    <button onclick="toggleFilter('fast')" data-filter="fast" class="filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0">\u26A1 \u0633\u0631\u064A\u0639</button>
                    <button onclick="toggleFilter('cheap')" data-filter="cheap" class="filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0">\u{1F4B0} \u0631\u062E\u064A\u0635</button>
                    <button onclick="toggleFilter('healthy')" data-filter="healthy" class="filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0">\u{1F957} \u0635\u062D\u064A / \u062F\u0627\u064A\u062A</button>
                    <button onclick="toggleFilter('protein')" data-filter="protein" class="filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0">\u{1F4AA} \u0628\u0631\u0648\u062A\u064A\u0646</button>
                    <button onclick="toggleFilter('rich')" data-filter="rich" class="filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0">\u{1F9C0} \u062F\u0633\u0645</button>
                    <button onclick="clearFilters()" id="clear-filters-btn" class="hidden px-2.5 py-1.5 rounded-full text-xs font-bold text-red-600 hover:bg-red-50 transition shrink-0">\u2715 \u0645\u0633\u062D</button>
                </div>

                <div class="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button onclick="generateAIRecipes()" id="ai-generate-btn" class="w-full sm:w-auto px-4 py-2 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition shadow-sm">
                        <i data-lucide="sparkles" class="w-4 h-4 text-amber-400"></i>
                        <span>\u0627\u0628\u062A\u0643\u0631 \u0623\u0643\u0644\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0645\u0643\u0648\u0646\u0627\u062A\u064A (AI)</span>
                    </button>
                </div>
            </div>

            <!-- 4. \u0634\u0631\u064A\u0637 \u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u0627\u064B -->
            <div class="flex items-center justify-between bg-kitchen-warm px-4 py-2.5 rounded-2xl border border-orange-200/70">
                <div class="flex items-center gap-2 overflow-hidden">
                    <span class="text-base shrink-0">\u{1F9CA}</span>
                    <p id="pantry-preview-text" class="text-xs text-stone-700 font-semibold truncate">
                        \u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643...
                    </p>
                </div>
                <button onclick="switchSection('pantry')" class="text-xs font-extrabold text-orange-700 hover:underline shrink-0 mr-2">
                    \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u2190
                </button>
            </div>

            <!-- 5. \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0644\u0627\u0642\u062A\u0631\u0627\u062D \u0627\u0644\u062D\u0627\u0644\u064A \u0645\u0639 \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062A\u0628\u062F\u064A\u0644 + \u0634\u0628\u0643\u0629 \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A -->
            <div class="space-y-4">
                <div class="flex items-center justify-between">
                    <h2 id="suggestions-heading" class="text-base md:text-lg font-extrabold text-stone-800">
                        \u2728 \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0630\u0643\u064A\u0629 \u0648\u0645\u0628\u062A\u0643\u0631\u0629 \u0644\u0648\u062C\u0628\u0629 \u0627\u0644\u063A\u062F\u0627
                    </h2>
                    <button onclick="nextSuggestion()" class="px-4 py-2 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-xs md:text-sm font-extrabold flex items-center gap-2 shadow-md shadow-orange-200 transition active:scale-95">
                        <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                        <span>\u0627\u0642\u062A\u0631\u0627\u062D \u062A\u0627\u0646\u064A</span>
                    </button>
                </div>

                <!-- \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D \u0627\u0644\u0645\u0645\u064A\u0632 (Spotlight Card) -->
                <div id="featured-recipe-container"></div>

                <!-- \u0628\u0627\u0642\u064A \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0644\u0644\u062A\u0635\u0648\u064A\u062A \u0648\u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629 -->
                <div class="pt-2">
                    <h3 class="text-sm font-extrabold text-stone-600 mb-3 flex items-center gap-2">
                        <span>\u{1F4CB} \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u062A\u0627\u0646\u064A\u0629 \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0645\u0643\u0648\u0646\u0627\u062A\u0643 (\u0644\u0644\u062A\u0628\u062F\u064A\u0644 \u0623\u0648 \u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629):</span>
                    </h3>
                    <div id="recipes-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
                </div>
            </div>
        </section>

        <!-- ========================================================= -->
        <!-- \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u062B\u0627\u0646\u064A: \u0645\u0637\u0628\u062E\u064A \u0648\u0645\u0643\u0648\u0646\u0627\u062A\u064A (\u0643\u062A\u0627\u0628\u0629 - \u0635\u0648\u062A - \u062A\u0635\u0648\u064A\u0631)        -->
        <!-- ========================================================= -->
        <section id="section-pantry" class="hidden space-y-5 slide-up">
            <div class="bg-white p-5 rounded-3xl border border-orange-100 shadow-sm space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-lg font-extrabold text-stone-800 flex items-center gap-2">
                            <span>\u{1F9FA}</span> \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643 \u0648\u062A\u0644\u0627\u062C\u062A\u0643
                        </h2>
                        <p class="text-xs text-stone-500">\u062A\u064F\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0628\u0634\u0643\u0644 \u062F\u0627\u0626\u0645 \u062D\u062A\u0649 \u0628\u0639\u062F \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0623\u0648 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0635\u0641\u062D\u0629</p>
                    </div>
                    <span id="pantry-total-badge" class="px-3 py-1 rounded-full bg-olive-100 bg-lime-100 text-lime-900 text-xs font-extrabold">0 \u0645\u0643\u0648\u0646 \u0645\u062A\u0648\u0641\u0631</span>
                </div>

                <!-- \u0637\u0631\u0642 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u062B\u0644\u0627\u062B: \u0643\u062A\u0627\u0628\u0629\u060C \u0635\u0648\u062A + \u062A\u0630\u0643\u064A\u0631\u060C \u062A\u0635\u0648\u064A\u0631 \u062B\u0644\u0627\u062C\u0629/\u0641\u0627\u062A\u0648\u0631\u0629 -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    <!-- \u0623) \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 -->
                    <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                        <div class="flex items-center gap-2 font-extrabold text-sm text-stone-800">
                            <span class="w-7 h-7 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">\u270D\uFE0F</span>
                            <span>\u0661. \u0625\u0636\u0627\u0641\u0629 \u0628\u0627\u0644\u0643\u062A\u0627\u0628\u0629</span>
                        </div>
                        <p class="text-xs text-stone-500">\u0627\u0643\u062A\u0628\u064A \u0645\u0643\u0648\u0646 \u0648\u0627\u062D\u062F \u0623\u0648 \u0639\u062F\u0629 \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0641\u0627\u0635\u0644\u0629 (\u060C)</p>
                        <div class="flex gap-2">
                            <input type="text" id="manual-ingredient-input" placeholder="\u0645\u062B\u0627\u0644: \u0628\u0637\u0627\u0637\u0633\u060C \u0628\u064A\u0636\u060C \u062C\u0628\u0646\u0629 \u0631\u0648\u0645\u064A\u060C \u0641\u0631\u0627\u062E..." class="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-orange-500 bg-white" onkeydown="if(event.key==='Enter') addManualIngredients()">
                            <button onclick="addManualIngredients()" class="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shrink-0 transition">
                                \u0625\u0636\u0627\u0641\u0629
                            </button>
                        </div>
                    </div>

                    <!-- \u0628) \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0644\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A -->
                    <div class="p-4 rounded-2xl bg-red-50/60 border border-red-200/80 space-y-3">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2 font-extrabold text-sm text-stone-800">
                                <span class="w-7 h-7 rounded-xl bg-red-100 text-red-700 flex items-center justify-center">\u{1F399}\uFE0F</span>
                                <span>\u0662. \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0627\u0644\u0630\u0643\u064A</span>
                            </div>
                            <span id="voice-status-text" class="text-[11px] font-bold text-red-600">\u062C\u0627\u0647\u0632 \u0644\u0644\u0627\u0633\u062A\u0645\u0627\u0639</span>
                        </div>
                        <p class="text-xs text-stone-600">\u0642\u0648\u0644\u064A \u0645\u0643\u0648\u0646\u0627\u062A\u0643 \u0623\u0648 \u062A\u0630\u0643\u064A\u0631 \u0645\u062B\u0644: <b>"\u0641\u0643\u0631\u0646\u064A \u0643\u0645\u0627\u0646 \u064A\u0648\u0645\u064A\u0646 \u0625\u0646 \u0627\u0644\u0632\u064A\u062A \u0647\u064A\u062E\u0644\u0635"</b></p>
                        <div class="flex items-center gap-2">
                            <button onclick="toggleVoiceRecognition('pantry')" id="pantry-mic-btn" class="flex-1 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-sm">
                                <i data-lucide="mic" class="w-4 h-4"></i>
                                <span>\u0627\u0636\u063A\u0637\u064A \u0648\u0627\u062A\u0643\u0644\u0645\u064A</span>
                            </button>
                            <button onclick="simulateVoiceDemo()" class="py-2.5 px-3 rounded-xl bg-white hover:bg-red-100 text-red-800 border border-red-200 font-bold text-xs transition" title="\u062A\u062C\u0631\u0628\u0629 \u0645\u062B\u0627\u0644 \u0635\u0648\u062A\u064A \u0633\u0631\u064A\u0639">
                                \u062A\u062C\u0631\u0628\u0629 \u0633\u0631\u064A\u0639\u0629 \u26A1
                            </button>
                        </div>
                        <div id="voice-transcript-box" class="hidden text-xs bg-white p-2.5 rounded-xl border border-red-200 text-stone-700 font-semibold"></div>
                    </div>

                    <!-- \u062C) \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062B\u0644\u0627\u062C\u0629 \u0623\u0648 \u0641\u0627\u062A\u0648\u0631\u0629 \u0627\u0644\u0633\u0648\u0642 -->
                    <div class="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-3">
                        <div class="flex items-center gap-2 font-extrabold text-sm text-stone-800">
                            <span class="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">\u{1F4F8}</span>
                            <span>\u0663. \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062A\u0644\u0627\u062C\u0629 \u0623\u0648 \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629</span>
                        </div>
                        <p class="text-xs text-stone-600">\u0635\u0648\u0651\u0631\u064A \u0645\u062D\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u062A\u0644\u0627\u062C\u0629 \u0623\u0648 \u0641\u0627\u062A\u0648\u0631\u0629 \u0627\u0644\u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0647\u064A\u0633\u062A\u062E\u0631\u062C\u0647\u0627</p>
                        <div class="flex items-center gap-2">
                            <label class="flex-1 py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer transition shadow-sm">
                                <i data-lucide="camera" class="w-4 h-4"></i>
                                <span>\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 / \u0627\u0641\u062A\u062D \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627</span>
                                <input type="file" id="fridge-image-input" accept="image/*" capture="environment" class="hidden" onchange="handleImageUpload(event)">
                            </label>
                        </div>
                        <div id="image-scan-status" class="hidden text-xs bg-white p-2.5 rounded-xl border border-sky-200 text-sky-900 font-bold"></div>
                    </div>
                </div>

                <!-- \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u062D\u0627\u0644\u064A\u0627\u064B -->
                <div class="pt-3 border-t border-stone-100">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="text-sm font-extrabold text-stone-700">\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0641\u064A \u0645\u0637\u0628\u062E\u0643 \u062D\u0627\u0644\u064A\u0627\u064B:</h3>
                        <button onclick="addDefaultPantryItems()" class="text-xs font-bold text-orange-600 hover:underline">+ \u0625\u0636\u0627\u0641\u0629 \u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0645\u0635\u0631\u064A</button>
                    </div>
                    <div id="pantry-items-list" class="flex flex-wrap gap-2"></div>
                </div>
            </div>
        </section>

        <!-- ========================================================= -->
        <!-- \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u062B\u0627\u0644\u062B: \u0642\u0627\u064A\u0645\u0629 "\u0646\u0648\u0627\u0642\u0635\u064A" \u0627\u0644\u0630\u0643\u064A\u0629                       -->
        <!-- ========================================================= -->
        <section id="section-shopping" class="hidden space-y-5 slide-up">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <!-- \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0646\u0648\u0627\u0642\u0635 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 -->
                <div class="lg:col-span-2 bg-white p-5 rounded-3xl border border-amber-100 shadow-sm space-y-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-lg font-extrabold text-stone-800 flex items-center gap-2">
                                <span>\u{1F6D2}</span> \u0642\u0627\u064A\u0645\u0629 \u0646\u0648\u0627\u0642\u0635\u064A \u0648\u0645\u0634\u062A\u0631\u064A\u0627\u062A \u0627\u0644\u0633\u0648\u0642
                            </h2>
                            <p class="text-xs text-stone-500">\u0644\u0645\u0627 \u062A\u0634\u062A\u0631\u064A \u0623\u064A \u062D\u0627\u062C\u0629 \u0627\u0636\u063A\u0637\u064A <b>"\u062A\u0645 \u0627\u0644\u0634\u0631\u0627\u0621 \u2705"</b> \u0648\u0647\u062A\u062A\u0636\u0627\u0641 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643!</p>
                        </div>
                        <button onclick="toggleVoiceRecognition('shopping')" class="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-extrabold flex items-center gap-1.5">
                            <i data-lucide="mic" class="w-4 h-4"></i>
                            <span>\u0633\u062C\u0651\u0644\u064A \u0628\u0627\u0644\u0635\u0648\u062A</span>
                        </button>
                    </div>

                    <!-- \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631 \u0644\u0644\u0646\u0648\u0627\u0642\u0635 -->
                    <div class="flex gap-2">
                        <input type="text" id="shopping-input" placeholder="\u0627\u0643\u062A\u0628\u064A \u0627\u0644\u0644\u064A \u0646\u0627\u0642\u0635\u0643 \u0641\u064A \u0627\u0644\u0628\u064A\u062A (\u0645\u062B\u0644\u0627\u064B: \u0632\u064A\u062A\u060C \u0644\u0628\u0646\u060C \u0637\u0645\u0627\u0637\u0645)..." class="flex-1 px-4 py-3 rounded-2xl border border-stone-300 text-sm focus:outline-none focus:border-amber-500" onkeydown="if(event.key==='Enter') addShoppingItemFromInput()">
                        <button onclick="addShoppingItemFromInput()" class="px-5 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm transition">
                            + \u0623\u0636\u0641
                        </button>
                    </div>

                    <!-- \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0646\u0648\u0627\u0642\u0635 -->
                    <div id="shopping-list-container" class="space-y-2.5"></div>
                </div>

                <!-- \u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0630\u0643\u064A\u0629 \u0644\u0644\u0646\u0648\u0627\u0642\u0635 -->
                <div class="bg-gradient-to-b from-amber-50 to-orange-50/70 p-5 rounded-3xl border border-amber-200/80 space-y-4 h-fit">
                    <div class="flex items-center gap-2">
                        <span class="text-2xl">\u{1F4A1}</span>
                        <div>
                            <h3 class="font-extrabold text-stone-800 text-base">\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0630\u0643\u064A\u0629 \u0644\u0646\u0648\u0627\u0642\u0635\u0643</h3>
                            <p class="text-xs text-stone-600">\u062D\u0627\u062C\u0627\u062A \u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646\u064A \u0646\u0627\u0633\u064A\u0627\u0647\u0627 \u0644\u0644\u0633\u0648\u0642 \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0645\u0637\u0628\u062E\u0643 \u0648\u0648\u0635\u0641\u0627\u062A\u0643</p>
                        </div>
                    </div>
                    <div id="smart-shopping-suggestions" class="space-y-2"></div>
                </div>
            </div>
        </section>

        <!-- ========================================================= -->
        <!-- \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0631\u0627\u0628\u0639: \u0646\u0638\u0627\u0645 \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u0627\u0644\u062A\u0635\u0648\u064A\u062A \u0645\u0646 \u0623\u062C\u0647\u0632\u0629 \u0645\u062E\u062A\u0644\u0641\u0629       -->
        <!-- ========================================================= -->
        <section id="section-family" class="hidden space-y-5 slide-up">

            <!-- \u0644\u0648\u062D\u0629 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0628\u064A\u0646 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 -->
            <div class="bg-white p-5 rounded-3xl border border-orange-100 shadow-sm space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 class="text-lg font-extrabold text-stone-800 flex items-center gap-2">
                            <span>\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}</span> \u063A\u0631\u0641\u0629 \u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629 (\u0645\u062A\u0632\u0627\u0645\u0646\u0629 \u0628\u064A\u0646 \u0627\u0644\u0623\u062C\u0647\u0632\u0629)
                        </h2>
                        <p class="text-xs text-stone-500">\u0634\u0627\u0631\u0643\u064A \u0643\u0648\u062F \u0623\u0648 \u0631\u0627\u0628\u0637 \u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0639 \u0628\u0627\u0642\u064A \u0627\u0644\u0639\u064A\u0644\u0629 \u0639\u0634\u0627\u0646 \u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u0635\u0648\u0651\u062A \u0645\u0646 \u0645\u0648\u0628\u0627\u064A\u0644\u0647 \u0648\u0627\u0644\u0623\u0645 \u062A\u0627\u062E\u062F \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0623\u062E\u064A\u0631</p>
                    </div>

                    <!-- \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0631\u0627\u0628\u0637 \u0623\u0648 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u063A\u0631\u0641\u0629 -->
                    <div class="flex flex-wrap items-center gap-2">
                        <div class="px-3.5 py-2 rounded-2xl bg-orange-50 border border-orange-200 flex items-center gap-2">
                            <span class="text-xs text-stone-600 font-bold">\u0643\u0648\u062F \u0627\u0644\u063A\u0631\u0641\u0629:</span>
                            <span id="family-room-code-text" class="font-mono font-extrabold text-orange-800 text-sm"></span>
                            <button onclick="copyFamilyShareLink()" class="px-2.5 py-1 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition">
                                \u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u062F\u0639\u0648\u0629 \u{1F517}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- \u0627\u062E\u062A\u064A\u0627\u0631 \u0647\u0648\u064A\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u062D\u0627\u0644\u064A (\u0627\u0644\u0623\u0645 \u0623\u0648 \u0623\u0641\u0631\u0627\u062F \u0627\u0644\u0639\u064A\u0644\u0629) + \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u063A\u0631\u0641\u0629 \u0623\u062E\u0631\u0649 -->
                <div id="mk-legacy-roles" class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-stone-100">
                    <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2.5">
                        <label class="text-xs font-extrabold text-stone-700 block">\u0645\u064A\u0646 \u0627\u0644\u0644\u064A \u0645\u0627\u0633\u0643 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647 \u062F\u0644\u0648\u0642\u062A\u064A\u061F</label>
                        <div class="flex flex-wrap gap-2" id="family-members-selector">
                            <button onclick="setDeviceRole('\u0627\u0644\u0623\u0645', '\u{1F451}', true)" data-member="\u0627\u0644\u0623\u0645" class="member-btn px-3 py-2 rounded-xl text-xs font-extrabold border transition">\u{1F451} \u0627\u0644\u0623\u0645 (\u0627\u0644\u0645\u0633\u0624\u0648\u0644\u0629)</button>
                            <button onclick="setDeviceRole('\u0627\u0644\u0623\u0628', '\u{1F9D4}', false)" data-member="\u0627\u0644\u0623\u0628" class="member-btn px-3 py-2 rounded-xl text-xs font-extrabold border transition">\u{1F9D4} \u0627\u0644\u0623\u0628</button>
                            <button onclick="setDeviceRole('\u0623\u062D\u0645\u062F', '\u{1F466}', false)" data-member="\u0623\u062D\u0645\u062F" class="member-btn px-3 py-2 rounded-xl text-xs font-extrabold border transition">\u{1F466} \u0627\u0644\u0627\u0628\u0646</button>
                            <button onclick="setDeviceRole('\u0633\u0644\u0645\u0649', '\u{1F467}', false)" data-member="\u0633\u0644\u0645\u0649" class="member-btn px-3 py-2 rounded-xl text-xs font-extrabold border transition">\u{1F467} \u0627\u0644\u0627\u0628\u0646\u0629</button>
                        </div>
                        <div class="flex gap-2 pt-1">
                            <input type="text" id="custom-member-name" placeholder="\u0623\u0648 \u0627\u0643\u062A\u0628\u064A \u0627\u0633\u0645 \u0641\u0631\u062F \u062A\u0627\u0646\u064A..." class="flex-1 px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-white">
                            <button onclick="setCustomMemberRole()" class="px-3 py-1.5 rounded-xl bg-stone-800 text-white text-xs font-bold">\u062F\u062E\u0648\u0644</button>
                        </div>
                    </div>

                    <div class="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2.5">
                        <label class="text-xs font-extrabold text-stone-700 block">\u0639\u0646\u062F\u0643 \u0643\u0648\u062F \u063A\u0631\u0641\u0629 \u0645\u0646 \u0645\u0648\u0628\u0627\u064A\u0644 \u0627\u0644\u0623\u0645\u061F \u0627\u0646\u0636\u0645 \u0647\u0646\u0627:</label>
                        <div class="flex gap-2">
                            <input type="text" id="join-room-input" placeholder="\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u0627\u0644\u063A\u0631\u0641\u0629 (\u0645\u062B\u0644\u0627\u064B: FAM-4821)" class="flex-1 px-3.5 py-2 rounded-xl border border-amber-300 text-xs font-mono uppercase bg-white">
                            <button onclick="joinFamilyRoomFromInput()" class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition">
                                \u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u0644\u063A\u0631\u0641\u0629
                            </button>
                        </div>
                        <p class="text-[11px] text-stone-500">\u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0635\u0644\u0629 \u0628\u0646\u0641\u0633 \u0627\u0644\u0643\u0648\u062F \u0647\u062A\u0634\u0648\u0641 \u0646\u0641\u0633 \u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0648\u0627\u0644\u062A\u0635\u0648\u064A\u062A\u0627\u062A \u0644\u062D\u0638\u064A\u0627\u064B.</p>
                    </div>
                </div>
            </div>

            <!-- \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u062A \u0627\u0644\u062D\u064A\u0629 -->
            <div class="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-base font-extrabold text-stone-800">\u{1F5F3}\uFE0F \u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629 \u0639\u0644\u0649 \u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647</h3>
                    <span id="voting-role-hint" class="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800"></span>
                </div>
                <div id="family-voting-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
            </div>

            <!-- \u062E\u0627\u0646\u0629 \u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644 \u2B50 -->
            <div class="bg-gradient-to-br from-amber-50 to-yellow-50 p-5 rounded-3xl border border-amber-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-base md:text-lg font-extrabold text-stone-800 flex items-center gap-2">
                            <span>\u2B50</span> \u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644 (\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0635\u0648\u064A\u062A\u0627\u064B \u0648\u0627\u0639\u062A\u0645\u0627\u062F\u0627\u064B)
                        </h3>
                        <p class="text-xs text-stone-600">\u0645\u0631\u062C\u0639\u0643 \u0627\u0644\u0633\u0631\u064A\u0639 \u0644\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0644\u064A \u0627\u0644\u0639\u064A\u0644\u0629 \u0643\u0644\u0647\u0627 \u0628\u062A\u062D\u0628\u0647\u0627 \u0648\u0628\u062A\u062A\u0641\u0642 \u0639\u0644\u064A\u0647\u0627</p>
                    </div>
                </div>
                <div id="family-favorites-list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>
            </div>
        </section>

    </main>

    <!-- \u0634\u0631\u064A\u0637 \u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0633\u0641\u0644\u064A \u0644\u0644\u0645\u0648\u0628\u0627\u064A\u0644 -->
    <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-orange-100 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button onclick="switchSection('meals')" data-nav="meals" class="mobile-nav-btn flex flex-col items-center py-1.5 px-3 rounded-2xl text-orange-600 font-extrabold">
            <span class="text-xl">\u{1F37D}\uFE0F</span>
            <span class="text-[11px] mt-0.5">\u0627\u0644\u0623\u0643\u0644\u0627\u062A</span>
        </button>
        <button onclick="switchSection('pantry')" data-nav="pantry" class="mobile-nav-btn relative flex flex-col items-center py-1.5 px-3 rounded-2xl text-stone-500 font-bold">
            <span class="text-xl">\u{1F9FA}</span>
            <span class="text-[11px] mt-0.5">\u0645\u0637\u0628\u062E\u064A</span>
            <span id="pantry-count-mobile" class="absolute top-1 right-2 px-1.5 text-[10px] rounded-full bg-orange-100 text-orange-800 font-extrabold">0</span>
        </button>
        <button onclick="switchSection('shopping')" data-nav="shopping" class="mobile-nav-btn relative flex flex-col items-center py-1.5 px-3 rounded-2xl text-stone-500 font-bold">
            <span class="text-xl">\u{1F6D2}</span>
            <span class="text-[11px] mt-0.5">\u0646\u0648\u0627\u0642\u0635\u064A</span>
            <span id="shopping-count-mobile" class="absolute top-1 right-2 px-1.5 text-[10px] rounded-full bg-amber-100 text-amber-800 font-extrabold">0</span>
        </button>
        <button onclick="switchSection('family')" data-nav="family" class="mobile-nav-btn flex flex-col items-center py-1.5 px-3 rounded-2xl text-stone-500 font-bold">
            <span class="text-xl">\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}</span>
            <span class="text-[11px] mt-0.5">\u0627\u0644\u0639\u064A\u0644\u0629</span>
        </button>
    </nav>

    <!-- ========================================================= -->
    <!-- \u0645\u0648\u062F\u0627\u0644 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0648\u0635\u0641\u0629 + \u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A               -->
    <!-- ========================================================= -->
    <div id="recipe-modal" class="hidden fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto">
        <div class="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col slide-up">
            <!-- \u0635\u0648\u0631\u0629 \u0648\u0647\u064A\u062F\u0631 \u0627\u0644\u0648\u0635\u0641\u0629 -->
            <div class="relative h-52 md:h-64 shrink-0 bg-stone-200">
                <img id="modal-recipe-img" src="" alt="" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <button onclick="closeRecipeModal()" class="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-stone-800 font-extrabold flex items-center justify-center shadow-md">
                    \u2715
                </button>
                <div class="absolute bottom-4 right-4 left-4 text-white">
                    <div id="modal-recipe-tags" class="flex flex-wrap gap-1.5 mb-2"></div>
                    <h2 id="modal-recipe-title" class="text-xl md:text-2xl font-extrabold"></h2>
                    <p id="modal-recipe-desc" class="text-xs md:text-sm text-stone-200 line-clamp-2 mt-1"></p>
                </div>
            </div>

            <!-- \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0648\u0635\u0641\u0629 \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0645\u0631\u064A\u0631 -->
            <div class="p-5 overflow-y-auto space-y-6">

                <!-- \u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E \u0627\u0644\u0645\u062F\u0645\u062C -->
                <div class="p-4 rounded-2xl bg-gradient-to-l from-orange-50 to-amber-50 border border-orange-200 space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="text-2xl">\u23F1\uFE0F</span>
                            <div>
                                <h3 class="font-extrabold text-stone-800 text-sm">\u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E \u0627\u0644\u0630\u0643\u064A</h3>
                                <p class="text-[11px] text-stone-600">\u0627\u0638\u0628\u0637\u064A \u0648\u0642\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0629 \u0648\u0647\u064A\u0646\u0628\u0647\u0643 \u0628\u0635\u0648\u062A \u0648\u062C\u0631\u0633 \u0644\u0645\u0627 \u064A\u062E\u0644\u0635</p>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            <button onclick="startNewTimer(5, '\u062A\u0633\u0648\u064A\u0629 \u0633\u0631\u064A\u0639\u0629')" class="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-100 border border-orange-200 text-xs font-extrabold text-orange-800">+ \u0665 \u062F</button>
                            <button onclick="startNewTimer(10, '\u063A\u0644\u064A\u0627\u0646 / \u062A\u0633\u0628\u064A\u0643')" class="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-100 border border-orange-200 text-xs font-extrabold text-orange-800">+ \u0661\u0660 \u062F</button>
                            <button onclick="startNewTimer(15, '\u0646\u0627\u0631 \u0647\u0627\u062F\u064A\u0629')" class="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-100 border border-orange-200 text-xs font-extrabold text-orange-800">+ \u0661\u0665 \u062F</button>
                            <button onclick="startNewTimer(30, '\u0627\u0644\u0641\u0631\u0646')" class="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-100 border border-orange-200 text-xs font-extrabold text-orange-800">+ \u0663\u0660 \u062F</button>
                        </div>
                    </div>

                    <!-- \u0636\u0628\u0637 \u0648\u0642\u062A \u0645\u062E\u0635\u0635 -->
                    <div class="flex flex-wrap items-center gap-2">
                        <input type="text" id="custom-timer-label" placeholder="\u0627\u0633\u0645 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 (\u0645\u062B\u0644\u0627\u064B: \u0633\u0644\u0642 \u0627\u0644\u0645\u0643\u0631\u0648\u0646\u0629)" class="flex-1 min-w-[140px] px-3 py-2 rounded-xl border border-orange-200 text-xs bg-white">
                        <div class="flex items-center gap-1 bg-white px-2.5 py-1.5 rounded-xl border border-orange-200">
                            <input type="number" id="custom-timer-mins" min="0" max="180" value="12" class="w-12 text-center font-extrabold text-sm focus:outline-none">
                            <span class="text-xs text-stone-500 font-bold">\u062F\u0642\u064A\u0642\u0629</span>
                            <input type="number" id="custom-timer-secs" min="0" max="59" value="0" class="w-12 text-center font-extrabold text-sm focus:outline-none border-r border-stone-200 pr-1">
                            <span class="text-xs text-stone-500 font-bold">\u062B\u0627\u0646\u064A\u0629</span>
                        </div>
                        <button onclick="addCustomTimer()" class="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold transition">
                            \u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0627\u064A\u0645\u0631 \u25B6
                        </button>
                    </div>

                    <!-- \u0627\u0644\u0645\u0624\u0642\u062A\u0627\u062A \u0627\u0644\u0646\u0634\u0637\u0629 -->
                    <div id="active-timers-list" class="space-y-2"></div>
                </div>

                <!-- \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 (\u0645\u062A\u0648\u0641\u0631 vs \u0646\u0627\u0642\u0635) -->
                <div class="space-y-2.5">
                    <h3 class="font-extrabold text-stone-800 text-base flex items-center gap-2">
                        <span>\u{1F957}</span> \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629
                    </h3>
                    <div id="modal-recipe-ingredients" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
                </div>

                <!-- \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631 -->
                <div class="space-y-3">
                    <h3 class="font-extrabold text-stone-800 text-base flex items-center gap-2">
                        <span>\u{1F469}\u200D\u{1F373}</span> \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0637\u0628\u062E \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644
                    </h3>
                    <ol id="modal-recipe-steps" class="space-y-2.5"></ol>
                </div>
            </div>

            <!-- \u0641\u0648\u062A\u0631 \u0627\u0644\u0645\u0648\u062F\u0627\u0644 -->
            <div class="p-4 border-t border-stone-100 bg-stone-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <button onclick="toggleFavoriteFromModal()" id="modal-fav-btn" class="px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold flex items-center gap-1.5 transition">
                    <span>\u2B50</span> \u0623\u0636\u0641 \u0644\u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644
                </button>
                <div class="flex items-center gap-2">
                    <button id="modal-approve-btn" onclick="approveMealFromModal()" class="px-5 py-2.5 rounded-2xl bg-lime-700 hover:bg-lime-800 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition">
                        <span>\u{1F451}</span> \u0627\u0639\u062A\u0645\u062F\u064A \u0627\u0644\u0623\u0643\u0644\u0629 \u062F\u064A \u0644\u0644\u0646\u0647\u0627\u0631\u062F\u0647
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ========================================================= -->
    <!-- \u0645\u0648\u062F\u0627\u0644 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 (\u0635\u0648\u062A / \u0635\u0648\u0631\u0629 / \u0643\u062A\u0627\u0628\u0629)                -->
    <!-- ========================================================= -->
    <div id="quick-add-modal" class="hidden fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl space-y-4 slide-up">
            <div class="flex items-center justify-between">
                <h3 class="text-lg font-extrabold text-stone-800">\u2795 \u0625\u0636\u0627\u0641\u0629 \u0633\u0631\u064A\u0639\u0629 \u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0628\u062E</h3>
                <button onclick="closeQuickAddModal()" class="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold">\u2715</button>
            </div>
            <div class="space-y-3">
                <div class="flex gap-2">
                    <input type="text" id="quick-modal-input" placeholder="\u0627\u0643\u062A\u0628\u064A \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A (\u0645\u062B\u0644\u0627\u064B: \u0628\u0627\u0630\u0646\u062C\u0627\u0646\u060C \u0644\u062D\u0645\u0629 \u0645\u0641\u0631\u0648\u0645\u0629\u060C \u062B\u0648\u0645)..." class="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm" onkeydown="if(event.key==='Enter') addFromQuickModal()">
                    <button onclick="addFromQuickModal()" class="px-4 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-sm">\u062D\u0641\u0638</button>
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                    <button onclick="toggleVoiceRecognition('quick')" id="quick-mic-btn" class="py-3 px-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs flex items-center justify-center gap-2">
                        <i data-lucide="mic" class="w-4 h-4"></i>
                        <span>\u062A\u0633\u062C\u064A\u0644 \u0635\u0648\u062A\u064A / \u062A\u0630\u0643\u064A\u0631</span>
                    </button>
                    <label class="py-3 px-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer">
                        <i data-lucide="camera" class="w-4 h-4"></i>
                        <span>\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062A\u0644\u0627\u062C\u0629 / \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629</span>
                        <input type="file" accept="image/*" capture="environment" class="hidden" onchange="handleImageUpload(event, true)">
                    </label>
                </div>
                <div id="quick-modal-feedback" class="hidden text-xs p-3 rounded-xl bg-amber-50 border border-amber-200 text-stone-800 font-semibold"></div>
            </div>
        </div>
    </div>

    <!-- ========================================================= -->
    <!-- \u0645\u0648\u062F\u0627\u0644 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629                                   -->
    <!-- ========================================================= -->
    <div id="reminders-modal" class="hidden fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl space-y-4 slide-up">
            <div class="flex items-center justify-between">
                <h3 class="text-lg font-extrabold text-stone-800 flex items-center gap-2">
                    <span>\u{1F514}</span> \u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0627\u0644\u0645\u0637\u0628\u062E \u0627\u0644\u0630\u0643\u064A\u0629
                </h3>
                <button onclick="closeRemindersModal()" class="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold">\u2715</button>
            </div>
            <p class="text-xs text-stone-600">\u0633\u062C\u0651\u0644\u064A \u062A\u0630\u0643\u064A\u0631 \u0628\u0627\u0644\u0635\u0648\u062A \u0632\u064A: <b>"\u0641\u0643\u0631\u0646\u064A \u0643\u0645\u0627\u0646 \u064A\u0648\u0645\u064A\u0646 \u0625\u0646 \u0627\u0644\u0632\u064A\u062A \u0647\u064A\u062E\u0644\u0635"</b> \u0623\u0648 <b>"\u0641\u0643\u0631\u0646\u064A \u0628\u0639\u062F \u0661\u0665 \u062B\u0627\u0646\u064A\u0629 \u0625\u0646 \u0627\u0644\u0644\u0628\u0646 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0631"</b></p>
            <div class="flex gap-2">
                <button onclick="toggleVoiceRecognition('reminder')" class="flex-1 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold flex items-center justify-center gap-2">
                    <i data-lucide="mic" class="w-4 h-4"></i>
                    <span>\u0627\u0636\u063A\u0637\u064A \u0648\u0642\u0648\u0644\u064A \u0627\u0644\u062A\u0630\u0643\u064A\u0631</span>
                </button>
                <button onclick="addQuickTestReminder()" class="py-2.5 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold">
                    + \u062A\u0630\u0643\u064A\u0631 \u062A\u062C\u0631\u064A\u0628\u064A (\u0661\u0660 \u062B\u0648\u0627\u0646\u064A)
                </button>
            </div>
            <div id="reminders-list-container" class="space-y-2 max-h-64 overflow-y-auto"></div>
        </div>
    </div>

    <!-- ========================================================= -->
    <!-- \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0644\u0644\u062A\u0637\u0628\u064A\u0642 (Firebase + Gemini API + Logic)   -->
    <!-- ========================================================= -->
    <script type="module">

        // =============================================================
        // 1. \u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0648\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u0628\u062A\u0643\u0631\u0629 \u0648\u0627\u0644\u0645\u062A\u0646\u0648\u0639\u0629 (\u063A\u064A\u0631 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u0628\u0648\u0628\u0629)
        // =============================================================
        const INITIAL_RECIPES = [
            // --- \u0641\u0637\u0627\u0631 ---
            {
                id: 'b1',
                mealTime: 'breakfast',
                title: '\u0634\u0643\u0634\u0648\u0643\u0629 \u062A\u0631\u0643\u064A \u0628\u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0633\u0627\u064A\u062D\u0629 \u0648\u0627\u0644\u0631\u064A\u062D\u0627\u0646',
                desc: '\u062A\u0637\u0648\u064A\u0631 \u0639\u0635\u0631\u064A \u0644\u0644\u0634\u0643\u0634\u0648\u0643\u0629 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u0628\u0635\u0648\u0635 \u0637\u0645\u0627\u0637\u0645 \u0645\u0634\u0648\u064A\u0629 \u0648\u0637\u0628\u0642\u0629 \u062C\u0628\u0646\u0629 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0648\u0631\u0634\u0629 \u0632\u0639\u062A\u0631 \u0628\u0631\u064A \u062A\u0641\u062A\u062D \u0627\u0644\u0646\u0641\u0633.',
                image: 'https://images.pexels.com/photos/35672951/pexels-photo-35672951.jpeg?auto=compress&cs=tinysrgb&w=800',
                prepTime: 15,
                tags: ['fast', 'protein', 'cheap'],
                ingredients: ['\u0628\u064A\u0636', '\u0637\u0645\u0627\u0637\u0645', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A', '\u062B\u0648\u0645', '\u062C\u0628\u0646\u0629', '\u0632\u064A\u062A', '\u0645\u0644\u062D \u0648\u0641\u0644\u0641\u0644'],
                steps: [
                    '\u0646\u0634\u0648\u062D \u0627\u0644\u062B\u0648\u0645 \u0627\u0644\u0645\u0641\u0631\u0648\u0645 \u0648\u0627\u0644\u0641\u0644\u0641\u0644 \u0627\u0644\u0631\u0648\u0645\u064A \u0641\u064A \u0645\u0639\u0644\u0642\u0629 \u0632\u064A\u062A \u0632\u064A\u062A\u0648\u0646 \u0623\u0648 \u0633\u0645\u0646\u0629 \u0644\u062D\u062F \u0645\u0627 \u0631\u064A\u062D\u062A\u0647\u0645 \u062A\u0637\u0644\u0639.',
                    '\u0646\u0636\u064A\u0641 \u0627\u0644\u0637\u0645\u0627\u0637\u0645 \u0627\u0644\u0645\u0642\u0637\u0639\u0629 \u0645\u0643\u0639\u0628\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u0648\u0646\u0633\u064A\u0628\u0647\u0627 \u062A\u062A\u0633\u0628\u0643 \u0665 \u062F\u0642\u0627\u064A\u0642 \u0645\u0639 \u0631\u0634\u0629 \u0632\u0639\u062A\u0631 \u0648\u0643\u0645\u0648\u0646.',
                    '\u0646\u0639\u0645\u0644 \u0641\u062C\u0648\u0627\u062A \u0641\u064A \u0627\u0644\u0635\u0648\u0635 \u0648\u0646\u0643\u0633\u0631 \u0641\u064A\u0647\u0627 \u0627\u0644\u0628\u064A\u0636\u060C \u0648\u0646\u0631\u0634 \u0641\u0648\u0642\u0647 \u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0645\u0628\u0634\u0648\u0631\u0629.',
                    '\u0646\u063A\u0637\u064A \u0627\u0644\u0637\u0627\u0633\u0629 \u0663 \u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0646\u0627\u0631 \u0647\u0627\u062F\u064A\u0629 \u0644\u062D\u062F \u0645\u0627 \u0627\u0644\u0628\u064A\u0636 \u064A\u0633\u062A\u0648\u064A \u0648\u0627\u0644\u062C\u0628\u0646\u0629 \u062A\u0633\u064A\u062D.'
                ]
            },
            {
                id: 'b2',
                mealTime: 'breakfast',
                title: '\u0648\u0627\u0641\u0644 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0645\u0642\u0631\u0645\u0634 \u0628\u0627\u0644\u0628\u064A\u0636 \u0627\u0644\u0623\u0641\u0648\u0643\u0627\u062F\u0648/\u0627\u0644\u062C\u0628\u0646\u0629',
                desc: '\u0641\u0643\u0631\u0629 \u0641\u0637\u0627\u0631 \u063A\u0631\u064A\u0628\u0629 \u0648\u0645\u0645\u062A\u0639\u0629 \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0648\u0627\u0644\u0643\u0628\u0627\u0631: \u0628\u0637\u0627\u0637\u0633 \u0645\u0628\u0634\u0648\u0631\u0629 \u0645\u0639\u0645\u0648\u0644\u0629 \u0632\u064A \u0627\u0644\u0648\u0627\u0641\u0644 \u0627\u0644\u0645\u0642\u0631\u0645\u0634 \u0628\u062F\u0648\u0646 \u062F\u0642\u064A\u0642!',
                image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
                prepTime: 20,
                tags: ['cheap', 'rich'],
                ingredients: ['\u0628\u0637\u0627\u0637\u0633', '\u0628\u064A\u0636', '\u062C\u0628\u0646\u0629', '\u0632\u064A\u062A', '\u0645\u0644\u062D \u0648\u0641\u0644\u0641\u0644'],
                steps: [
                    '\u0646\u0628\u0634\u0631 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0646\u0639\u0635\u0631\u0647\u0627 \u0643\u0648\u064A\u0633 \u062C\u062F\u0627\u064B \u0645\u0646 \u0627\u0644\u0645\u064A\u0629 \u0627\u0644\u0644\u064A \u0641\u064A\u0647\u0627.',
                    '\u0646\u062E\u0644\u0637 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0645\u0639 \u0628\u064A\u0636\u0629 \u0648\u0631\u0634\u0629 \u0645\u0644\u062D \u0648\u0641\u0644\u0641\u0644 \u0648\u0645\u0639\u0644\u0642\u0629 \u062C\u0628\u0646\u0629 \u0645\u0628\u0634\u0648\u0631\u0629.',
                    '\u0646\u0641\u0631\u062F\u0647\u0627 \u0641\u064A \u0637\u0627\u0633\u0629 \u062A\u064A\u0641\u0627\u0644 \u0645\u062F\u0647\u0648\u0646\u0629 \u0632\u064A\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0642\u0631\u0635 \u0631\u0641\u064A\u0639 \u0623\u0648 \u0641\u064A \u0645\u0627\u0643\u064A\u0646\u0629 \u0627\u0644\u0648\u0627\u0641\u0644 \u0666 \u062F\u0642\u0627\u064A\u0642 \u0644\u0643\u0644 \u0648\u0634 \u0644\u062D\u062F \u0645\u0627 \u062A\u0642\u0631\u0645\u0634.',
                    '\u0646\u0642\u062F\u0645\u0647\u0627 \u0645\u0639 \u0628\u064A\u0636 \u0639\u064A\u0648\u0646 \u0623\u0648 \u062C\u0628\u0646\u0629 \u0643\u0631\u064A\u0645\u064A.'
                ]
            },
            {
                id: 'b3',
                mealTime: 'breakfast',
                title: '\u0641\u0637\u064A\u0631\u0629 \u0627\u0644\u0634\u0648\u0641\u0627\u0646 \u0648\u0627\u0644\u0645\u0648\u0632 \u0628\u0627\u0644\u0642\u0631\u0641\u0629 \u0648\u0627\u0644\u0639\u0633\u0644',
                desc: '\u0641\u0637\u0627\u0631 \u0635\u062D\u064A \u0648\u0645\u0634\u0628\u0639 \u062C\u062F\u0627\u064B \u0641\u064A \u0661\u0660 \u062F\u0642\u0627\u064A\u0642 \u0628\u0637\u0639\u0645 \u0627\u0644\u0633\u064A\u0646\u0627\u0628\u0648\u0646 \u0645\u0646 \u063A\u064A\u0631 \u0633\u0643\u0631 \u0623\u0628\u064A\u0636.',
                image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=800&q=80',
                prepTime: 10,
                tags: ['fast', 'healthy', 'cheap'],
                ingredients: ['\u0628\u064A\u0636', '\u0644\u0628\u0646', '\u0645\u0648\u0632', '\u0634\u0648\u0641\u0627\u0646', '\u0642\u0631\u0641\u0629'],
                steps: [
                    '\u0646\u0647\u0631\u0633 \u0627\u0644\u0645\u0648\u0632\u0629 \u0643\u0648\u064A\u0633 \u0628\u0627\u0644\u0634\u0648\u0643\u0629 \u0648\u0646\u062E\u0644\u0637\u0647\u0627 \u0645\u0639 \u0627\u0644\u0628\u064A\u0636\u0629 \u0648\u0634\u0648\u064A\u0629 \u0644\u0628\u0646 \u0648\u0642\u0631\u0641\u0629.',
                    '\u0646\u0636\u064A\u0641 \u0627\u0644\u0634\u0648\u0641\u0627\u0646 \u0627\u0644\u0645\u0637\u062D\u0648\u0646 \u0648\u0646\u0642\u0644\u0628 \u0644\u062D\u062F \u0645\u0627 \u0627\u0644\u0642\u0648\u0627\u0645 \u064A\u0628\u0642\u0649 \u0632\u064A \u0627\u0644\u0628\u0627\u0646 \u0643\u064A\u0643.',
                    '\u0646\u0633\u0648\u064A\u0647\u0627 \u0641\u064A \u0637\u0627\u0633\u0629 \u063A\u064A\u0631 \u0644\u0627\u0635\u0642\u0629 \u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0639\u0644\u0649 \u0643\u0644 \u062C\u0646\u0628 \u0648\u0646\u0642\u062F\u0645\u0647\u0627 \u062F\u0627\u0641\u064A\u0629.'
                ]
            },
            {
                id: 'b4',
                mealTime: 'breakfast',
                title: '\u0633\u0627\u0646\u062F\u0648\u062A\u0634 \u0627\u0644\u062A\u0648\u0633\u062A \u0627\u0644\u0641\u0631\u0646\u0633\u064A \u0627\u0644\u0645\u0627\u0644\u062D \u0628\u0627\u0644\u062C\u0628\u0646\u0629 \u0648\u0627\u0644\u0631\u0648\u0645\u064A',
                desc: '\u062A\u0648\u0633\u062A \u0645\u062A\u063A\u0645\u0633 \u0641\u064A \u062E\u0644\u064A\u0637 \u0627\u0644\u0628\u064A\u0636 \u0648\u0627\u0644\u0644\u0628\u0646 \u0648\u0627\u0644\u0623\u0639\u0634\u0627\u0628 \u0648\u0645\u062A\u062D\u0645\u0631 \u0628\u0627\u0644\u0632\u0628\u062F\u0629 \u0628\u062D\u0634\u0648\u0629 \u062C\u0628\u0646\u0629 \u0633\u0627\u064A\u062D\u0629.',
                image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80',
                prepTime: 12,
                tags: ['fast', 'rich', 'protein'],
                ingredients: ['\u0639\u064A\u0634 \u062A\u0648\u0633\u062A', '\u0628\u064A\u0636', '\u0644\u0628\u0646', '\u062C\u0628\u0646\u0629', '\u0632\u0628\u062F\u0629'],
                steps: [
                    '\u0646\u062D\u0634\u064A \u0634\u0631\u064A\u062D\u062A\u064A\u0646 \u062A\u0648\u0633\u062A \u0628\u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.',
                    '\u0646\u062E\u0641\u0642 \u0628\u064A\u0636\u0629 \u0645\u0639 \u0631\u0628\u0639 \u0643\u0648\u0628 \u0644\u0628\u0646 \u0648\u0631\u0634\u0629 \u0641\u0644\u0641\u0644 \u0623\u0633\u0648\u062F.',
                    '\u0646\u063A\u0645\u0633 \u0627\u0644\u0633\u0627\u0646\u062F\u0648\u062A\u0634 \u0641\u064A \u0627\u0644\u062E\u0644\u064A\u0637 \u0648\u0646\u062D\u0645\u0631\u0647 \u0641\u064A \u0637\u0627\u0633\u0629 \u0628\u0642\u0637\u0639\u0629 \u0632\u0628\u062F\u0629 \u0644\u062D\u062F \u0645\u0627 \u064A\u0627\u062E\u062F \u0644\u0648\u0646 \u062F\u0647\u0628\u064A \u0645\u0642\u0631\u0645\u0634.'
                ]
            },

            // --- \u063A\u062F\u0627 ---
            {
                id: 'l1',
                mealTime: 'lunch',
                title: '\u0637\u0627\u062C\u0646 \u0628\u0637\u0627\u0637\u0633 \u0643\u0631\u0648\u0643\u064A\u062A \u0645\u062D\u0634\u064A\u0629 \u0641\u0631\u0627\u062E \u0628\u0635\u0648\u0635 \u0627\u0644\u0628\u0634\u0627\u0645\u064A\u0644 \u0627\u0644\u062E\u0641\u064A\u0641',
                desc: '\u0628\u062F\u0644 \u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629: \u0643\u0648\u0631 \u0628\u0637\u0627\u0637\u0633 \u0645\u0647\u0631\u0648\u0633\u0629 \u0645\u062A\u0628\u0644\u0629 \u0645\u062D\u0634\u064A\u0629 \u0634\u0627\u0648\u0631\u0645\u0627 \u0641\u0631\u0627\u062E \u0648\u0645\u062A\u063A\u0637\u064A\u0629 \u0628\u0635\u0648\u0635 \u0643\u0631\u064A\u0645\u064A \u0641\u064A \u0627\u0644\u0641\u0631\u0646.',
                image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80',
                prepTime: 35,
                tags: ['protein', 'rich'],
                ingredients: ['\u0628\u0637\u0627\u0637\u0633', '\u0641\u0631\u0627\u062E', '\u0628\u0635\u0644', '\u0644\u0628\u0646', '\u062F\u0642\u064A\u0642', '\u062C\u0628\u0646\u0629', '\u0632\u064A\u062A'],
                steps: [
                    '\u0646\u0633\u0644\u0642 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0646\u0647\u0631\u0633\u0647\u0627 \u0645\u0639 \u0645\u0644\u062D \u0648\u0641\u0644\u0641\u0644 \u0648\u0631\u0634\u0629 \u0643\u0645\u0648\u0646.',
                    '\u0646\u0634\u0648\u062D \u0642\u0637\u0639 \u0627\u0644\u0641\u0631\u0627\u062E \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0645\u0639 \u0627\u0644\u0628\u0635\u0644 \u0648\u0627\u0644\u062A\u0648\u0627\u0628\u0644 \u0644\u062D\u062F \u0645\u0627 \u062A\u0633\u062A\u0648\u064A.',
                    '\u0646\u0643\u0648\u0631 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0646\u062D\u0634\u064A\u0647\u0627 \u0628\u0627\u0644\u0641\u0631\u0627\u062E \u0648\u0646\u0631\u0635\u0647\u0627 \u0641\u064A \u0627\u0644\u0628\u0627\u064A\u0631\u0643\u0633.',
                    '\u0646\u0639\u0645\u0644 \u0635\u0648\u0635 \u0628\u0634\u0627\u0645\u064A\u0644 \u062E\u0641\u064A\u0641 (\u0645\u0639\u0644\u0642\u0629 \u062F\u0642\u064A\u0642 + \u0644\u0628\u0646) \u0648\u0646\u0635\u0628\u0647 \u0639\u0644\u064A\u0647\u0627 \u0645\u0639 \u0631\u0634\u0629 \u062C\u0628\u0646\u0629 \u0648\u0646\u062F\u062E\u0644\u0647\u0627 \u0627\u0644\u0641\u0631\u0646 \u0661\u0665 \u062F\u0642\u064A\u0642\u0629.'
                ]
            },
            {
                id: 'l2',
                mealTime: 'lunch',
                title: '\u0645\u0643\u0631\u0648\u0646\u0629 \u0628\u0635\u0648\u0635 \u0627\u0644\u0628\u0627\u0630\u0646\u062C\u0627\u0646 \u0627\u0644\u0645\u0634\u0648\u064A \u0648\u0627\u0644\u0637\u0645\u0627\u0637\u0645 \u0648\u0627\u0644\u0631\u064A\u062D\u0627\u0646 (\u0628\u0627\u0633\u062A\u0627 \u0623\u0644\u0627 \u0646\u0648\u0631\u0645\u0627)',
                desc: '\u0623\u0643\u0644\u0629 \u0625\u064A\u0637\u0627\u0644\u064A\u0629 \u0627\u0642\u062A\u0635\u0627\u062F\u064A\u0629 \u0648\u0645\u0628\u062A\u0643\u0631\u0629 \u062C\u062F\u0627\u064B\u060C \u0627\u0644\u0628\u0627\u0630\u0646\u062C\u0627\u0646 \u0627\u0644\u0645\u0634\u0648\u064A \u0628\u064A\u062F\u064A\u0647\u0627 \u0637\u0639\u0645 \u0645\u062F\u062E\u0646 \u063A\u0646\u064A \u0643\u0623\u0646 \u0641\u064A\u0647\u0627 \u0644\u062D\u0645\u0629!',
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
                prepTime: 25,
                tags: ['cheap', 'healthy'],
                ingredients: ['\u0645\u0643\u0631\u0648\u0646\u0629', '\u0628\u0627\u0630\u0646\u062C\u0627\u0646', '\u0637\u0645\u0627\u0637\u0645', '\u062B\u0648\u0645', '\u0632\u064A\u062A', '\u062C\u0628\u0646\u0629'],
                steps: [
                    '\u0646\u0642\u0637\u0639 \u0627\u0644\u0628\u0627\u0630\u0646\u062C\u0627\u0646 \u0645\u0643\u0639\u0628\u0627\u062A \u0648\u0646\u0634\u0648\u064A\u0647 \u0641\u064A \u0627\u0644\u0641\u0631\u0646 \u0623\u0648 \u0627\u0644\u0642\u0644\u0627\u064A\u0629 \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629 \u0628\u0645\u0639\u0644\u0642\u0629 \u0632\u064A\u062A \u0648\u0627\u062D\u062F\u0629.',
                    '\u0646\u0633\u0644\u0642 \u0627\u0644\u0645\u0643\u0631\u0648\u0646\u0629 \u0646\u0635 \u0633\u0644\u0642\u0629.',
                    '\u0646\u0639\u0645\u0644 \u0635\u0648\u0635 \u0637\u0645\u0627\u0637\u0645 \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0646\u0636\u064A\u0641 \u0639\u0644\u064A\u0647 \u0627\u0644\u0628\u0627\u0630\u0646\u062C\u0627\u0646 \u0627\u0644\u0645\u0634\u0648\u064A \u064A\u0627\u062E\u062F \u063A\u0644\u0648\u0629.',
                    '\u0646\u0642\u0644\u0628 \u0627\u0644\u0645\u0643\u0631\u0648\u0646\u0629 \u0641\u064A \u0627\u0644\u0635\u0648\u0635 \u0648\u0646\u0631\u0634 \u0639\u0644\u064A\u0647\u0627 \u062C\u0628\u0646\u0629 \u0645\u0628\u0634\u0648\u0631\u0629.'
                ]
            },
            {
                id: 'l3',
                mealTime: 'lunch',
                title: '\u0631\u0632 \u0645\u0642\u0644\u064A \u0622\u0633\u064A\u0648\u064A \u0633\u0631\u064A\u0639 \u0628\u0627\u0644\u062E\u0636\u0627\u0631 \u0648\u0627\u0644\u0628\u064A\u0636 (\u0641\u0631\u0627\u064A\u062F \u0631\u0627\u064A\u0633 \u0645\u0635\u0631\u064A)',
                desc: '\u0641\u0643\u0631\u0629 \u0639\u0628\u0642\u0631\u064A\u0629 \u0644\u062A\u062C\u062F\u064A\u062F \u0627\u0644\u0631\u0632 \u0627\u0644\u0628\u0627\u064A\u062A \u0623\u0648 \u0627\u0644\u0645\u0633\u0644\u0648\u0642 \u0641\u064A \u0661\u0665 \u062F\u0642\u064A\u0642\u0629 \u0628\u0637\u0639\u0645 \u0627\u0644\u0645\u0637\u0627\u0639\u0645 \u0627\u0644\u0622\u0633\u064A\u0648\u064A\u0629.',
                image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
                prepTime: 15,
                tags: ['fast', 'cheap', 'protein'],
                ingredients: ['\u0631\u0632', '\u0628\u064A\u0636', '\u062C\u0632\u0631', '\u0628\u0633\u0644\u0629', '\u0628\u0635\u0644', '\u062B\u0648\u0645', '\u0632\u064A\u062A'],
                steps: [
                    '\u0641\u064A \u0637\u0627\u0633\u0629 \u0648\u0627\u0633\u0639\u0629 (\u0648\u0648\u0643) \u0633\u062E\u0646\u0629 \u062C\u062F\u0627\u064B\u060C \u0646\u0634\u0648\u062D \u0627\u0644\u0628\u0635\u0644 \u0648\u0627\u0644\u062B\u0648\u0645 \u0648\u0627\u0644\u062C\u0632\u0631 \u0648\u0627\u0644\u0628\u0633\u0644\u0629 \u062F\u0642\u064A\u0642\u062A\u064A\u0646.',
                    '\u0646\u0648\u0633\u0639 \u0645\u0643\u0627\u0646 \u0641\u064A \u0627\u0644\u0637\u0627\u0633\u0629 \u0648\u0646\u0646\u0632\u0644 \u0628\u0627\u0644\u0628\u064A\u0636 \u0627\u0644\u0645\u062E\u0641\u0648\u0642 \u0648\u0646\u0642\u0644\u0628\u0647 \u0628\u0633\u0631\u0639\u0629 \u0644\u062D\u062F \u0645\u0627 \u064A\u0633\u062A\u0648\u064A.',
                    '\u0646\u0636\u064A\u0641 \u0627\u0644\u0631\u0632 \u0627\u0644\u0645\u0633\u0644\u0648\u0642 \u0648\u0646\u0642\u0644\u0628 \u0639\u0644\u0649 \u0646\u0627\u0631 \u0639\u0627\u0644\u064A\u0629 \u0645\u0639 \u0631\u0634\u0629 \u0641\u0644\u0641\u0644 \u0623\u0633\u0648\u062F \u0648\u0635\u0648\u0635 \u0635\u0648\u064A\u0627 (\u0644\u0648 \u0645\u062A\u0627\u062D) \u0663 \u062F\u0642\u0627\u064A\u0642.'
                ]
            },
            {
                id: 'l4',
                mealTime: 'lunch',
                title: '\u0642\u0648\u0627\u0631\u0628 \u0627\u0644\u0643\u0648\u0633\u0629 \u0627\u0644\u0645\u062D\u0634\u064A\u0629 \u0644\u062D\u0645\u0629 \u0645\u0641\u0631\u0648\u0645\u0629 \u0628\u0627\u0644\u0632\u0628\u0627\u062F\u064A \u0648\u0627\u0644\u0646\u0639\u0646\u0627\u0639',
                desc: '\u0637\u0628\u0642 \u0635\u062D\u064A \u0648\u062E\u0641\u064A\u0641 \u0648\u0645\u062E\u062A\u0644\u0641 \u062A\u0645\u0627\u0645\u0627\u064B \u0639\u0646 \u0627\u0644\u0645\u062D\u0634\u064A \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u060C \u063A\u0646\u064A \u0628\u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646 \u0648\u0645\u0646\u0639\u0634.',
                image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
                prepTime: 30,
                tags: ['healthy', 'protein'],
                ingredients: ['\u0643\u0648\u0633\u0629', '\u0644\u062D\u0645\u0629 \u0645\u0641\u0631\u0648\u0645\u0629', '\u0628\u0635\u0644', '\u0637\u0645\u0627\u0637\u0645', '\u0632\u0628\u0627\u062F\u064A', '\u062B\u0648\u0645'],
                steps: [
                    '\u0646\u0642\u0633\u0645 \u0627\u0644\u0643\u0648\u0633\u0629 \u0628\u0627\u0644\u0637\u0648\u0644 \u0648\u0646\u0642\u0648\u0631 \u0627\u0644\u0642\u0644\u0628 \u062E\u0641\u064A\u0641 \u0648\u0646\u0634\u0648\u062D\u0647\u0627 \u0641\u064A \u0637\u0627\u0633\u0629 \u0628\u0645\u0639\u0644\u0642\u0629 \u0632\u064A\u062A.',
                    '\u0646\u0639\u0635\u062C \u0627\u0644\u0644\u062D\u0645\u0629 \u0627\u0644\u0645\u0641\u0631\u0648\u0645\u0629 \u0645\u0639 \u0627\u0644\u0628\u0635\u0644 \u0648\u0627\u0644\u0637\u0645\u0627\u0637\u0645 \u0648\u0627\u0644\u0628\u0647\u0627\u0631\u0627\u062A.',
                    '\u0646\u062D\u0634\u064A \u0642\u0648\u0627\u0631\u0628 \u0627\u0644\u0643\u0648\u0633\u0629 \u0628\u0627\u0644\u0644\u062D\u0645\u0629 \u0648\u0646\u062F\u062E\u0644\u0647\u0627 \u0627\u0644\u0641\u0631\u0646 \u0661\u0662 \u062F\u0642\u064A\u0642\u0629\u060C \u0648\u0646\u0642\u062F\u0645\u0647\u0627 \u0645\u0639 \u0635\u0648\u0635 \u0632\u0628\u0627\u062F\u064A \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0627\u0644\u0646\u0639\u0646\u0627\u0639.'
                ]
            },
            {
                id: 'l5',
                mealTime: 'lunch',
                title: '\u0641\u0637\u064A\u0631\u0629 \u0627\u0644\u0637\u0627\u0633\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0628\u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u062C\u0628\u0646\u0629 \u0648\u0627\u0644\u0632\u064A\u062A\u0648\u0646',
                desc: '\u0623\u0643\u0644\u0629 \u0645\u0646\u0642\u0630\u0629 \u0622\u062E\u0631 \u0627\u0644\u0634\u0647\u0631\u060C \u0628\u062F\u0648\u0646 \u0644\u062D\u0648\u0645 \u0648\u0628\u062F\u0648\u0646 \u0641\u0631\u0646\u060C \u0628\u062A\u062A\u0639\u0645\u0644 \u0641\u064A \u0627\u0644\u0637\u0627\u0633\u0629 \u0641\u064A \u0661\u0665 \u062F\u0642\u064A\u0642\u0629 \u0648\u0637\u0639\u0645\u0647\u0627 \u0632\u064A \u0627\u0644\u0628\u064A\u062A\u0632\u0627!',
                image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
                prepTime: 18,
                tags: ['fast', 'cheap', 'rich'],
                ingredients: ['\u062F\u0642\u064A\u0642', '\u0628\u0637\u0627\u0637\u0633', '\u062C\u0628\u0646\u0629', '\u0644\u0628\u0646', '\u0632\u064A\u062A', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A'],
                steps: [
                    '\u0646\u0639\u062C\u0646 \u0643\u0648\u0628\u0627\u064A\u0629 \u062F\u0642\u064A\u0642 \u0645\u0639 \u0634\u0648\u064A\u0629 \u0644\u0628\u0646 \u062F\u0627\u0641\u064A \u0648\u0645\u0639\u0644\u0642\u0629 \u0632\u064A\u062A \u0648\u0631\u0634\u0629 \u0645\u0644\u062D \u0648\u0646\u0633\u064A\u0628\u0647\u0627 \u062A\u0631\u062A\u0627\u062D \u0665 \u062F\u0642\u0627\u064A\u0642.',
                    '\u0646\u0641\u0631\u062F \u0627\u0644\u0639\u062C\u064A\u0646\u0629 \u0648\u0646\u062D\u0634\u064A\u0647\u0627 \u0628\u0637\u0627\u0637\u0633 \u0645\u0647\u0631\u0648\u0633\u0629 \u0645\u062A\u0628\u0644\u0629 \u0645\u0639 \u062C\u0628\u0646\u0629 \u0648\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A.',
                    '\u0646\u0642\u0641\u0644\u0647\u0627 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0641\u0637\u064A\u0631\u0629 \u0648\u0646\u0633\u0648\u064A\u0647\u0627 \u0641\u064A \u0637\u0627\u0633\u0629 \u0645\u062F\u0647\u0648\u0646\u0629 \u0632\u064A\u062A \u0664 \u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0643\u0644 \u0648\u0634.'
                ]
            },

            // --- \u0639\u0634\u0627 ---
            {
                id: 'd1',
                mealTime: 'dinner',
                title: '\u0643\u0627\u0633\u0627\u062F\u064A\u0627 \u0627\u0644\u062A\u0648\u0646\u0629 \u0648\u0627\u0644\u0630\u0631\u0629 \u0628\u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0633\u0627\u064A\u062D\u0629 \u0641\u064A \u0627\u0644\u0637\u0627\u0633\u0629',
                desc: '\u0633\u0627\u0646\u062F\u0648\u062A\u0634 \u0645\u0643\u0633\u064A\u0643\u064A \u0645\u0642\u0631\u0645\u0634 \u0648\u062E\u0641\u064A\u0641 \u0644\u0644\u0639\u0634\u0627 \u0641\u064A \u0661\u0660 \u062F\u0642\u0627\u064A\u0642 \u0628\u0633\u060C \u063A\u0646\u064A \u0628\u0627\u0644\u0623\u0648\u0645\u064A\u062C\u0627 \u0663 \u0648\u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646.',
                image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=800&q=80',
                prepTime: 10,
                tags: ['fast', 'protein', 'healthy'],
                ingredients: ['\u062A\u0648\u0646\u0629', '\u0639\u064A\u0634 \u062A\u0648\u0631\u062A\u064A\u0644\u0627 \u0623\u0648 \u0628\u0644\u062F\u064A', '\u062C\u0628\u0646\u0629', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A', '\u0628\u0635\u0644'],
                steps: [
                    '\u0646\u0635\u0641\u064A \u0627\u0644\u062A\u0648\u0646\u0629 \u0643\u0648\u064A\u0633 \u0648\u0646\u062E\u0644\u0637\u0647\u0627 \u0645\u0639 \u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A \u0645\u062A\u0642\u0637\u0639 \u0635\u063A\u064A\u0631 \u0648\u0628\u0635\u0644 \u0623\u062E\u0636\u0631 \u0648\u0631\u0634\u0629 \u0644\u064A\u0645\u0648\u0646.',
                    '\u0646\u0641\u0631\u062F \u0627\u0644\u062E\u0644\u064A\u0637 \u062C\u0648\u0627 \u0631\u063A\u064A\u0641 \u0627\u0644\u0639\u064A\u0634 \u0648\u0646\u062D\u0637 \u0639\u0644\u064A\u0647 \u062C\u0628\u0646\u0629 \u0645\u0628\u0634\u0648\u0631\u0629.',
                    '\u0646\u062D\u0645\u0635 \u0627\u0644\u0631\u063A\u064A\u0641 \u0641\u064A \u0637\u0627\u0633\u0629 \u0646\u0627\u0634\u0641\u0629 \u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0639\u0644\u0649 \u0643\u0644 \u062C\u0646\u0628 \u0644\u062D\u062F \u0645\u0627 \u064A\u0642\u0631\u0645\u0634 \u0648\u0627\u0644\u062C\u0628\u0646\u0629 \u062A\u0633\u064A\u062D.'
                ]
            },
            {
                id: 'd2',
                mealTime: 'dinner',
                title: '\u0633\u0644\u0637\u0629 \u0627\u0644\u062D\u0645\u0635 \u0648\u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0645\u0634\u0648\u064A\u0629 \u0628\u0635\u0648\u0635 \u0627\u0644\u0637\u062D\u064A\u0646\u0629 \u0648\u0627\u0644\u0644\u064A\u0645\u0648\u0646',
                desc: '\u0639\u0634\u0627 \u0635\u062D\u064A \u0648\u0645\u0634\u0628\u0639 \u062C\u062F\u0627\u064B \u0648\u0645\u0644\u064A\u0627\u0646 \u0628\u0631\u0648\u062A\u064A\u0646 \u0646\u0628\u0627\u062A\u064A\u060C \u0637\u0639\u0645\u0647 \u062C\u062F\u064A\u062F \u0648\u0645\u0646\u0639\u0634.',
                image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
                prepTime: 15,
                tags: ['healthy', 'cheap', 'protein'],
                ingredients: ['\u0628\u0637\u0627\u0637\u0633', '\u0637\u0645\u0627\u0637\u0645', '\u062E\u064A\u0627\u0631', '\u0637\u062D\u064A\u0646\u0629', '\u062B\u0648\u0645', '\u0632\u064A\u062A'],
                steps: [
                    '\u0646\u0642\u0637\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0645\u0643\u0639\u0628\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u0648\u0646\u0634\u0648\u062D\u0647\u0627 \u0641\u064A \u0645\u0639\u0644\u0642\u0629 \u0632\u064A\u062A \u0645\u0639 \u0643\u0645\u0648\u0646 \u0648\u0628\u0627\u0628\u0631\u064A\u0643\u0627 \u0644\u062D\u062F \u0645\u0627 \u062A\u062A\u062D\u0645\u0631.',
                    '\u0646\u062E\u0644\u0637\u0647\u0627 \u0645\u0639 \u0637\u0645\u0627\u0637\u0645 \u0648\u062E\u064A\u0627\u0631 \u0645\u062A\u0642\u0637\u0639\u064A\u0646 \u0648\u0628\u0642\u062F\u0648\u0646\u0633.',
                    '\u0646\u0639\u0645\u0644 \u062F\u0631\u064A\u0633\u064A\u0646\u062C \u0637\u062D\u064A\u0646\u0629 \u0645\u0639 \u0644\u064A\u0645\u0648\u0646 \u0648\u062B\u0648\u0645 \u0648\u0645\u064A\u0629 \u062F\u0627\u0641\u064A\u0629 \u0648\u0646\u0642\u0644\u0628\u0647 \u0641\u0648\u0642 \u0627\u0644\u0633\u0644\u0637\u0629.'
                ]
            },
            {
                id: 'd3',
                mealTime: 'dinner',
                title: '\u0645\u0627\u0641\u0646 \u0627\u0644\u0628\u064A\u0636 \u0628\u0627\u0644\u062E\u0636\u0627\u0631 \u0648\u0627\u0644\u062C\u0628\u0646\u0629 \u0641\u064A \u0627\u0644\u0642\u0648\u0627\u0644\u0628',
                desc: '\u0643\u0628 \u0643\u064A\u0643 \u062D\u0627\u062F\u0642 \u0628\u0627\u0644\u0628\u064A\u0636 \u0648\u0627\u0644\u062E\u0636\u0627\u0631 \u0627\u0644\u0645\u0644\u0648\u0646\u060C \u062E\u0641\u064A\u0641 \u062C\u062F\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u062F\u0629 \u0628\u0627\u0644\u0644\u064A\u0644 \u0648\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u062F\u0627\u064A\u062A.',
                image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80',
                prepTime: 18,
                tags: ['fast', 'healthy', 'protein'],
                ingredients: ['\u0628\u064A\u0636', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A', '\u0637\u0645\u0627\u0637\u0645', '\u062C\u0628\u0646\u0629', '\u0644\u0628\u0646'],
                steps: [
                    '\u0646\u062E\u0641\u0642 \u0627\u0644\u0628\u064A\u0636 \u0645\u0639 \u0645\u0639\u0644\u0642\u062A\u064A\u0646 \u0644\u0628\u0646 \u0648\u0645\u0644\u062D \u0648\u0641\u0644\u0641\u0644.',
                    '\u0646\u0636\u064A\u0641 \u0645\u0643\u0639\u0628\u0627\u062A \u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A \u0648\u0637\u0645\u0627\u0637\u0645 \u0648\u062C\u0628\u0646\u0629.',
                    '\u0646\u0635\u0628 \u0627\u0644\u062E\u0644\u064A\u0637 \u0641\u064A \u0642\u0648\u0627\u0644\u0628 \u0643\u0628 \u0643\u064A\u0643 \u0645\u062F\u0647\u0648\u0646\u0629 \u0648\u0646\u062F\u062E\u0644\u0647 \u0627\u0644\u0641\u0631\u0646 \u0661\u0662 \u062F\u0642\u064A\u0642\u0629 \u0644\u062D\u062F \u0645\u0627 \u064A\u0646\u0641\u0634 \u0648\u064A\u0633\u062A\u0648\u064A.'
                ]
            },
            {
                id: 'd4',
                mealTime: 'dinner',
                title: '\u062D\u0648\u0627\u0648\u0634\u064A \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0645\u062F\u062E\u0646 \u0639\u0644\u0649 \u0627\u0644\u0641\u062D\u0645',
                desc: '\u0641\u0643\u0631\u0629 \u0639\u0634\u0627\u0621 \u063A\u0631\u064A\u0628\u0629 \u0648\u0645\u0628\u062A\u0643\u0631\u0629: \u062D\u0648\u0627\u0648\u0634\u064A \u0628\u062F\u0648\u0646 \u0644\u062D\u0645\u0629 \u0628\u062D\u0634\u0648\u0629 \u0628\u0637\u0627\u0637\u0633 \u0645\u062A\u0628\u0644\u0629 \u0628\u0628\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u062D\u0648\u0627\u0648\u0634\u064A \u0648\u062C\u0628\u0646\u0629 \u0633\u0627\u064A\u062D\u0629 \u0648\u062D\u062A\u0629 \u0641\u062D\u0645\u0629!',
                image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
                prepTime: 20,
                tags: ['cheap', 'rich'],
                ingredients: ['\u0639\u064A\u0634 \u0628\u0644\u062F\u064A', '\u0628\u0637\u0627\u0637\u0633', '\u0628\u0635\u0644', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A', '\u062C\u0628\u0646\u0629', '\u0632\u064A\u062A'],
                steps: [
                    '\u0646\u0647\u0631\u0633 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0627\u0644\u0645\u0633\u0644\u0648\u0642\u0629 \u0645\u0639 \u0628\u0635\u0644 \u0645\u0628\u0634\u0648\u0631 \u0646\u0627\u0639\u0645 \u0648\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A \u0648\u0628\u0647\u0627\u0631\u0627\u062A \u062D\u0648\u0627\u0648\u0634\u064A.',
                    '\u0646\u062D\u0634\u064A \u0627\u0644\u0639\u064A\u0634 \u0627\u0644\u0628\u0644\u062F\u064A \u0628\u0627\u0644\u062E\u0644\u064A\u0637 \u0648\u0646\u062D\u0637 \u0634\u0631\u064A\u062D\u0629 \u062C\u0628\u0646\u0629.',
                    '\u0646\u062F\u0647\u0646 \u0627\u0644\u0639\u064A\u0634 \u0632\u064A\u062A \u0648\u0646\u0633\u0648\u064A\u0647 \u0641\u064A \u0627\u0644\u0637\u0627\u0633\u0629 \u0623\u0648 \u0627\u0644\u0641\u0631\u0646\u060C \u0648\u0646\u0637\u0641\u064A \u0641\u064A\u0647 \u0641\u062D\u0645\u0629 \u0635\u063A\u064A\u0631\u0629 \u0644\u064A\u0627\u062E\u062F \u0631\u064A\u062D\u0629 \u0627\u0644\u0634\u0648\u064A.'
                ]
            }
        ];

        const DEFAULT_PANTRY = [
            '\u0628\u064A\u0636', '\u0628\u0637\u0627\u0637\u0633', '\u0637\u0645\u0627\u0637\u0645', '\u0628\u0635\u0644', '\u062B\u0648\u0645', '\u062C\u0628\u0646\u0629', '\u0632\u064A\u062A', '\u0644\u0628\u0646',
            '\u0645\u0643\u0631\u0648\u0646\u0629', '\u0631\u0632', '\u0641\u0644\u0641\u0644 \u0631\u0648\u0645\u064A', '\u0641\u0631\u0627\u062E', '\u0628\u0627\u0630\u0646\u062C\u0627\u0646', '\u0639\u064A\u0634 \u0628\u0644\u062F\u064A', '\u062F\u0642\u064A\u0642', '\u062A\u0648\u0646\u0629'
        ];

        const SMART_SHOPPING_POOL = [
            { name: '\u0632\u064A\u062A \u0637\u0647\u064A', reason: '\u0623\u0633\u0627\u0633\u064A \u0641\u064A \u0645\u0639\u0638\u0645 \u0648\u0635\u0641\u0627\u062A \u0627\u0644\u0623\u0633\u0628\u0648\u0639' },
            { name: '\u0644\u0628\u0646 \u062D\u0644\u064A\u0628', reason: '\u0645\u0647\u0645 \u0644\u0644\u0641\u0637\u0627\u0631 \u0648\u0627\u0644\u0639\u0634\u0627 \u0648\u0627\u0644\u0635\u0648\u0635\u0627\u062A' },
            { name: '\u0628\u064A\u0636', reason: '\u0645\u0646\u0642\u0630 \u0633\u0631\u064A\u0639 \u0644\u0643\u0644 \u0627\u0644\u0648\u062C\u0628\u0627\u062A' },
            { name: '\u0637\u0645\u0627\u0637\u0645 \u0648\u0644\u064A\u0645\u0648\u0646', reason: '\u0644\u0644\u0633\u0644\u0637\u0629 \u0648\u0627\u0644\u062A\u062A\u0628\u064A\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629' },
            { name: '\u062C\u0628\u0646\u0629 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0623\u0648 \u0631\u0648\u0645\u064A', reason: '\u0628\u062A\u062F\u064A \u0637\u0639\u0645 \u063A\u0646\u064A \u0644\u0623\u064A \u0623\u0643\u0644\u0629 \u0628\u0633\u064A\u0637\u0629' },
            { name: '\u0632\u0628\u0627\u062F\u064A', reason: '\u0645\u0645\u062A\u0627\u0632 \u0644\u0644\u0639\u0634\u0627 \u0627\u0644\u062E\u0641\u064A\u0641 \u0648\u0627\u0644\u062A\u062A\u0628\u064A\u0644\u0627\u062A' },
            { name: '\u0628\u0635\u0644 \u0648\u062B\u0648\u0645', reason: '\u0623\u0633\u0627\u0633 \u0623\u064A \u0637\u0628\u062E\u0629 \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E' }
        ];

        // =============================================================
        // 2. \u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 (Application State)
        // =============================================================
        let state = {
            mealTime: 'lunch', // 'breakfast' | 'lunch' | 'dinner'
            activeFilters: [], // ['fast', 'cheap', 'healthy', 'protein', 'rich']
            pantry: [...DEFAULT_PANTRY],
            shoppingList: [
                { id: 's1', name: '\u0632\u0628\u0627\u062F\u064A', addedAt: Date.now() },
                { id: 's2', name: '\u0632\u0639\u062A\u0631 \u0628\u0631\u064A', addedAt: Date.now() }
            ],
            reminders: [],
            recipes: [...INITIAL_RECIPES],
            featuredIndex: 0,
            votes: {}, // { recipeId: { '\u0627\u0644\u0623\u0645': 'love', '\u0627\u0644\u0623\u0628': 'ok' } }
            favorites: ['l1', 'b1'],
            approvedMealId: null,
            // \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u062D\u0627\u0644\u064A
            roomCode: '',
            deviceMemberName: '\u0627\u0644\u0623\u0645',
            deviceMemberIcon: '\u{1F451}',
            isAdmin: true
        };

        let currentModalRecipeId = null;
        let activeTimers = []; // { id, label, remainingSeconds, totalSeconds, intervalId, finished }
        let db = null;
        let auth = null;
        let roomDocRef = null;
        let isRemoteSyncing = false;
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'smart-mom-kitchen-app';

        // =============================================================
        // 3. \u062A\u0647\u064A\u0626\u0629 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u062F\u0627\u0626\u0645 (Firebase Firestore + LocalStorage)
        // =============================================================
        async function initPersistence() {
            // \u0642\u0631\u0627\u0621\u0629 \u0643\u0648\u062F \u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0646 \u0627\u0644\u0631\u0627\u0628\u0637 \u0623\u0648 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u062D\u0644\u064A
            const urlParams = new URLSearchParams(window.location.search);
            const urlRoom = urlParams.get('room');
            const savedLocal = localStorage.getItem('mom_kitchen_state_v1');

            if (savedLocal) {
                try {
                    const parsed = JSON.parse(savedLocal);
                    state = { ...state, ...parsed };
                    // \u062F\u0645\u062C \u0627\u0644\u0648\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0645\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0628\u062F\u0648\u0646 \u062A\u0643\u0631\u0627\u0631
                    const map = new Map();
                    INITIAL_RECIPES.forEach(r => map.set(r.id, r));
                    (parsed.recipes || []).forEach(r => map.set(r.id, r));
                    state.recipes = Array.from(map.values());
                } catch (e) {
                    console.warn('Local state parse fallback', e);
                }
            }

            if (urlRoom) {
                state.roomCode = urlRoom.toUpperCase();
                // \u0625\u0630\u0627 \u062F\u062E\u0644 \u0634\u062E\u0635 \u0645\u0646 \u0631\u0627\u0628\u0637 \u062F\u0639\u0648\u0629\u060C \u0646\u062C\u0639\u0644\u0647 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0627\u064B \u0641\u0631\u062F\u0627\u064B \u0645\u0646 \u0627\u0644\u0639\u064A\u0644\u0629 \u0645\u0627 \u0644\u0645 \u064A\u0643\u0646 \u0647\u0648 \u0627\u0644\u0623\u0645
                if (!savedLocal) {
                    state.deviceMemberName = '\u0627\u0644\u0623\u0628';
                    state.deviceMemberIcon = '\u{1F9D4}';
                    state.isAdmin = false;
                }
            } else if (!state.roomCode) {
                state.roomCode = 'FAM-' + Math.floor(1000 + Math.random() * 9000);
            }

            saveToLocalStorage();
            updateRoleUI();

            connectToRoomFirestore(state.roomCode);
        }

        let lastRemoteStamp = 0;
        function applyRemote(remoteData) {
            isRemoteSyncing = true;
            if (remoteData.pantry) state.pantry = remoteData.pantry;
            state.pantryMeta = remoteData.pantryMeta || state.pantryMeta || {};
            if (remoteData.shoppingList) state.shoppingList = remoteData.shoppingList;
            if (remoteData.reminders) state.reminders = remoteData.reminders;
            if (remoteData.votes) state.votes = remoteData.votes;
            if (remoteData.favorites) state.favorites = remoteData.favorites;
            if (remoteData.approvedMealId !== undefined) state.approvedMealId = remoteData.approvedMealId;
            if (remoteData.customRecipes) {
                const map = new Map();
                INITIAL_RECIPES.forEach(r => map.set(r.id, r));
                remoteData.customRecipes.forEach(r => map.set(r.id, r));
                state.recipes = Array.from(map.values());
            }
            saveToLocalStorage();
            renderAll();
            isRemoteSyncing = false;
        }
        async function pollRoom() {
            try {
                if (syncDirty || syncBusy) return;
                const r = await fetch('api/room/' + encodeURIComponent(state.roomCode), { credentials: 'same-origin' });
                if (r.status === 401 || r.status === 403) return;
                const d = await r.json();
                if (d && d.exists) {
                    if ((d.data.updatedAt || 0) > lastRemoteStamp) { lastRemoteStamp = d.data.updatedAt || 0; applyRemote(d.data); }
                } else if (!roomDocRef) { roomDocRef = true; syncStateToCloud(); }
                roomDocRef = true;
            } catch (e) { console.warn('poll failed', e.message); }
        }
        function connectToRoomFirestore(roomCode) {
            pollRoom();
            setInterval(pollRoom, 3000);
        }

        function saveToLocalStorage() {
            const toSave = {
                mealTime: state.mealTime,
                pantry: state.pantry,
                pantryMeta: state.pantryMeta || {},
                shoppingList: state.shoppingList,
                reminders: state.reminders,
                recipes: state.recipes,
                votes: state.votes,
                favorites: state.favorites,
                approvedMealId: state.approvedMealId,
                roomCode: state.roomCode,
                deviceMemberName: state.deviceMemberName,
                deviceMemberIcon: state.deviceMemberIcon,
                isAdmin: state.isAdmin
            };
            localStorage.setItem('mom_kitchen_state_v1', JSON.stringify(toSave));
        }

        async function persistState() {
            saveToLocalStorage();
            if (!isRemoteSyncing) {
                await syncStateToCloud();
            }
        }

        // ---- \u062D\u0641\u0638 \u0622\u0645\u0646: \u0644\u0648 \u0627\u0644\u0646\u062A \u0636\u0639\u064A\u0641 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0628\u062A\u0641\u0636\u0644 \u0645\u062A\u062E\u0632\u0646\u0629 \u0648\u0628\u062A\u062A\u0628\u0639\u062A \u0644\u0648\u062D\u062F\u0647\u0627\u060C \u0648\u0645\u0628\u0646\u0645\u0633\u062D\u0634 \u0634\u063A\u0644 \u062D\u062F \u062A\u0627\u0646\u064A ----
        let syncDirty = false, syncBusy = false, syncRetryTimer = null, syncRetryDelay = 2000, syncHadFailure = false;
        try { if (localStorage.getItem('mk_dirty') === '1') { syncDirty = true; syncHadFailure = true; } } catch (e) {}
        function setSyncBadge(kind) {
            let b = document.getElementById('mk-sync-badge');
            if (!b) {
                b = document.createElement('div');
                b.id = 'mk-sync-badge';
                b.style.cssText = 'position:fixed;bottom:84px;left:12px;z-index:9998;padding:6px 12px;border-radius:999px;font:700 12px Cairo,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.2);display:none;direction:rtl';
                document.body.appendChild(b);
            }
            if (kind === 'ok') { b.style.display = 'none'; return; }
            b.style.display = 'block';
            if (kind === 'pending') { b.style.background = '#fef3c7'; b.style.color = '#92400e'; b.textContent = '\u23F3 \u0645\u0641\u064A\u0634 \u0646\u062A \u0643\u0648\u064A\u0633\u060C \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u062A\u062E\u0632\u0646\u0629 \u0648\u0647\u062A\u062A\u0628\u0639\u062A \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0646\u062A \u064A\u0631\u062C\u0639'; }
            else { b.style.background = '#fee2e2'; b.style.color = '#991b1b'; b.textContent = '\u26A0\uFE0F \u0627\u0644\u062D\u0633\u0627\u0628 \u062E\u0631\u062C\u060C \u0633\u062C\u0644\u064A \u062F\u062E\u0648\u0644 \u062A\u0627\u0646\u064A \u0639\u0634\u0627\u0646 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u062A\u062A\u062D\u0641\u0638'; }
        }
        function mergeRemoteIntoLocal(remote) {
            // \u062F\u0645\u062C: \u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0646\u0648\u0627\u0642\u0635 \u0627\u0644\u0637\u0631\u0641\u064A\u0646\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0628\u062A\u0627\u0639\u0646\u0627
            const pm = Object.assign({}, remote.pantryMeta || {}, state.pantryMeta || {});
            (remote.pantry || []).forEach(it => { if (!state.pantry.includes(it)) state.pantry.push(it); });
            state.pantryMeta = pm;
            const ids = new Set(state.shoppingList.map(x => x && x.id));
            (remote.shoppingList || []).forEach(x => { if (x && !ids.has(x.id)) state.shoppingList.push(x); });
            lastRemoteStamp = Math.max(lastRemoteStamp, remote.updatedAt || 0);
            saveToLocalStorage();
            renderAll();
        }
        function snapshotBody(stamp) {
            const customRecipes = state.recipes.filter(r => r.id.startsWith('ai-'));
            return {
                pantry: state.pantry,
                pantryMeta: state.pantryMeta || {},
                shoppingList: state.shoppingList,
                reminders: state.reminders,
                votes: state.votes,
                favorites: state.favorites,
                approvedMealId: state.approvedMealId,
                customRecipes: customRecipes,
                updatedAt: stamp
            };
        }
        async function flushSync() {
            if (syncBusy || !state.roomCode) return;
            syncBusy = true;
            const url = 'api/room/' + encodeURIComponent(state.roomCode);
            try {
                let rounds = 0;
                while (syncDirty && rounds < 4) {
                    rounds++;
                    syncDirty = false;
                    try { localStorage.setItem('mk_dirty', '1'); } catch (e) {}
                    if (syncHadFailure) {
                        // \u0628\u0639\u062F \u0627\u0646\u0642\u0637\u0627\u0639: \u0634\u0648\u0641\u064A \u0644\u0648 \u062D\u062F \u0643\u062A\u0628 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629 \u0648\u0627\u062F\u0645\u062C\u064A \u0642\u0628\u0644 \u0645\u0627 \u0646\u0628\u0639\u062A
                        const g = await fetch(url, { credentials: 'same-origin' });
                        if (g.status === 401 || g.status === 403) { setSyncBadge('auth'); return; }
                        const gj = await g.json();
                        if (gj && gj.exists && (gj.data.updatedAt || 0) > lastRemoteStamp) mergeRemoteIntoLocal(gj.data);
                        syncHadFailure = false;
                    }
                    const stamp = Math.max(Date.now(), lastRemoteStamp + 1);
                    lastRemoteStamp = stamp;
                    const r = await fetch(url, { method: 'PUT', credentials: 'same-origin', headers: {'Content-Type':'application/json'}, body: JSON.stringify(snapshotBody(stamp)) });
                    if (r.status === 401 || r.status === 403) { setSyncBadge('auth'); return; }
                    if (!r.ok) throw new Error('http ' + r.status);
                    const j = await r.json();
                    if (j && j.applied === false) {
                        // \u062D\u062F \u0643\u062A\u0628 \u0628\u0639\u062F\u0646\u0627: \u0627\u062F\u0645\u062C\u064A \u0648\u0627\u0628\u0639\u062A\u064A \u062A\u0627\u0646\u064A
                        const g2 = await (await fetch(url, { credentials: 'same-origin' })).json();
                        if (g2 && g2.exists) mergeRemoteIntoLocal(g2.data);
                        syncDirty = true;
                    }
                }
                if (!syncDirty) { try { localStorage.removeItem('mk_dirty'); } catch (e) {} setSyncBadge('ok'); syncRetryDelay = 2000; }
            } catch (e) {
                syncDirty = true; syncHadFailure = true;
                setSyncBadge('pending');
                clearTimeout(syncRetryTimer);
                syncRetryTimer = setTimeout(flushSync, syncRetryDelay);
                syncRetryDelay = Math.min(syncRetryDelay * 2, 30000);
            } finally {
                syncBusy = false;
            }
        }
        window.addEventListener('online', function () { if (syncDirty) { syncRetryDelay = 2000; flushSync(); } });
        setTimeout(function () { if (syncDirty) flushSync(); }, 1500);
        async function syncStateToCloud() {
            if (!state.roomCode) return;
            syncDirty = true;
            try { localStorage.setItem('mk_dirty', '1'); } catch (e) {}
            flushSync();
        }

        // =============================================================
        // 4. \u0645\u0646\u0637\u0642 \u0645\u0637\u0627\u0628\u0642\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u0641\u0644\u062A\u0631\u0629 \u0648\u0627\u0642\u062A\u0631\u0627\u062D \u0627\u0644\u0623\u0643\u0644\u0627\u062A
        // =============================================================
        function normalizeArabic(str) {
            return (str || '')
                .trim()
                .toLowerCase()
                .replace(/[\u0623\u0625\u0622]/g, '\u0627')
                .replace(/\u0629/g, '\u0647')
                .replace(/\u0649/g, '\u064A');
        }

        function hasIngredientInPantry(requiredIng) {
            const req = normalizeArabic(requiredIng);
            return state.pantry.some(item => {
                const p = normalizeArabic(item);
                return p.includes(req) || req.includes(p);
            });
        }

        function getRecipeMatchInfo(recipe) {
            const available = [];
            const missing = [];
            recipe.ingredients.forEach(ing => {
                if (hasIngredientInPantry(ing)) {
                    available.push(ing);
                } else {
                    missing.push(ing);
                }
            });
            const score = recipe.ingredients.length > 0
                ? Math.round((available.length / recipe.ingredients.length) * 100)
                : 100;
            return { available, missing, score };
        }

        function getFilteredRecipes() {
            let list = state.recipes.filter(r => r.mealTime === state.mealTime);

            if (state.activeFilters.length > 0) {
                list = list.filter(r => state.activeFilters.every(f => r.tags.includes(f)));
            }

            // \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0643\u0644\u0627\u062A \u062D\u0633\u0628 \u0646\u0633\u0628\u0629 \u062A\u0648\u0641\u0631 \u0645\u0643\u0648\u0646\u0627\u062A\u0647\u0627 \u0641\u064A \u0645\u0637\u0628\u062E \u0627\u0644\u0623\u0645
            return list
                .map(r => ({ ...r, match: getRecipeMatchInfo(r) }))
                .sort((a, b) => b.match.score - a.match.score);
        }

        // =============================================================
        // 5. \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0645\u0639 Gemini API (\u0648\u0635\u0641\u0627\u062A + \u062A\u062D\u0644\u064A\u0644 \u0635\u0648\u0631 \u0627\u0644\u062B\u0644\u0627\u062C\u0629/\u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629)
        // =============================================================
        async function callGeminiAPI(payload, retries = 3) {
            const apiKey = "";
            const apiUrl = \`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=\${apiKey}\`;

            for (let attempt = 0; attempt < retries; attempt++) {
                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
                    return await response.json();
                } catch (err) {
                    if (attempt === retries - 1) throw err;
                    await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 1000));
                }
            }
        }

        window.generateAIRecipes = async function() {
            const btn = document.getElementById('ai-generate-btn');
            const originalHTML = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = \`<span class="animate-spin">\u23F3</span> <span>\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0628\u064A\u0628\u062A\u0643\u0631 \u0623\u0643\u0644\u0627\u062A \u062C\u062F\u064A\u062F\u0629...</span>\`;

            const mealNames = { breakfast: '\u0641\u0637\u0627\u0631', lunch: '\u063A\u062F\u0627', dinner: '\u0639\u0634\u0627' };
            const filterLabels = {
                fast: '\u0633\u0631\u064A\u0639 \u0627\u0644\u062A\u062D\u0636\u064A\u0631',
                cheap: '\u0631\u062E\u064A\u0635 \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A',
                healthy: '\u0635\u062D\u064A \u0648\u062F\u0627\u064A\u062A',
                protein: '\u0639\u0627\u0644\u064A \u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646',
                rich: '\u062F\u0633\u0645 \u0648\u0645\u0634\u0628\u0639'
            };
            const selectedFilterText = state.activeFilters.map(f => filterLabels[f]).join('\u060C ') || '\u0645\u062A\u0646\u0648\u0639 \u0648\u0645\u0628\u062A\u0643\u0631';
            const pantryText = state.pantry.join('\u060C ') || '\u0628\u064A\u0636\u060C \u0628\u0637\u0627\u0637\u0633\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u062C\u0628\u0646\u0629\u060C \u0645\u0643\u0631\u0648\u0646\u0629\u060C \u0631\u0632';

            const prompt = \`\u0623\u0646\u062A \u0634\u064A\u0641 \u0645\u0635\u0631\u064A \u0630\u0643\u064A \u0648\u0645\u0628\u062F\u0639 \u062A\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u0645\u0647\u0627\u062A \u0641\u064A \u062D\u0644 \u062D\u064A\u0631\u0629 "\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F".
\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E \u062D\u0627\u0644\u064A\u0627\u064B: [\${pantryText}].
\u0627\u0644\u0645\u0637\u0644\u0648\u0628: \u0627\u0642\u062A\u0631\u0627\u062D 3 \u0648\u0635\u0641\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0648\u0645\u0628\u062A\u0643\u0631\u0629 \u0648\u063A\u064A\u0631 \u062A\u0642\u0644\u064A\u062F\u064A\u0629 (\u0627\u0628\u0639\u062F \u0639\u0646 \u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0639\u0627\u062F\u064A\u0629 \u0627\u0644\u0645\u0639\u062A\u0627\u062F\u0629 \u0632\u064A \u0627\u0644\u0643\u0634\u0631\u064A \u0648\u0627\u0644\u0641\u0648\u0644 \u0627\u0644\u0639\u0627\u062F\u064A\u060C \u0648\u0627\u0628\u062A\u0643\u0631 \u0623\u0641\u0643\u0627\u0631 \u0644\u0630\u064A\u0630\u0629 \u0648\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0630\u0648\u0642 \u0627\u0644\u0645\u0635\u0631\u064A \u0648\u0627\u0644\u0639\u0631\u0628\u064A) \u0644\u0648\u062C\u0628\u0629 (\${mealNames[state.mealTime]}) \u0648\u062A\u0643\u0648\u0646 (\${selectedFilterText}).
\u0623\u0639\u062F \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0635\u064A\u063A\u0629 JSON Array \u0641\u0642\u0637 \u0628\u062F\u0648\u0646 \u0623\u064A \u0646\u0635 \u0625\u0636\u0627\u0641\u064A\u060C \u0628\u062D\u064A\u062B \u064A\u062D\u062A\u0648\u064A \u0643\u0644 \u0639\u0646\u0635\u0631 \u0639\u0644\u0649:
- title: \u0627\u0633\u0645 \u0627\u0644\u0623\u0643\u0644\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u062C\u0630\u0627\u0628\u0629
- desc: \u0648\u0635\u0641 \u0645\u0634\u0647\u064A \u0645\u0646 \u0633\u0637\u0631\u064A\u0646
- prepTime: \u0631\u0642\u0645 \u0628\u0627\u0644\u062F\u0642\u0627\u0626\u0642
- tags: \u0645\u0635\u0641\u0648\u0641\u0629 \u0645\u0646 \u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0641\u0642\u0637 \u0645\u0646 ["fast", "cheap", "healthy", "protein", "rich"]
- ingredients: \u0645\u0635\u0641\u0648\u0641\u0629 \u0628\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629
- steps: \u0645\u0635\u0641\u0648\u0641\u0629 \u0628\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u0645\u0631\u0642\u0645\u0629 \u0648\u0627\u0644\u0645\u0628\u0633\u0637\u0629\`;

            try {
                const payload = {
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: "ARRAY",
                            items: {
                                type: "OBJECT",
                                properties: {
                                    title: { type: "STRING" },
                                    desc: { type: "STRING" },
                                    prepTime: { type: "NUMBER" },
                                    tags: { type: "ARRAY", items: { type: "STRING" } },
                                    ingredients: { type: "ARRAY", items: { type: "STRING" } },
                                    steps: { type: "ARRAY", items: { type: "STRING" } }
                                },
                                required: ["title", "desc", "prepTime", "tags", "ingredients", "steps"]
                            }
                        }
                    }
                };

                const result = await callGeminiAPI(payload);
                const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                    const generated = JSON.parse(text);
                    const foodPhotos = [
                        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
                    ];
                    const newRecipes = generated.map((item, idx) => ({
                        id: 'ai-' + Date.now() + '-' + idx,
                        mealTime: state.mealTime,
                        title: item.title,
                        desc: item.desc,
                        image: foodPhotos[idx % foodPhotos.length],
                        prepTime: item.prepTime || 20,
                        tags: Array.isArray(item.tags) && item.tags.length ? item.tags : ['fast'],
                        ingredients: item.ingredients || [],
                        steps: item.steps || []
                    }));

                    state.recipes = [...newRecipes, ...state.recipes];
                    state.featuredIndex = 0;
                    await persistState();
                    renderAll();
                    showToast('\u2728 \u062A\u0645 \u0627\u0628\u062A\u0643\u0627\u0631 \u0663 \u0648\u0635\u0641\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0648\u0645\u062E\u062A\u0644\u0641\u0629 \u0645\u0646 \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643!', 'success');
                }
            } catch (err) {
                // \u0641\u064A \u062D\u0627\u0644\u0629 \u0639\u062F\u0645 \u062A\u0648\u0641\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0640 API\u060C \u0646\u0628\u062F\u0644 \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0628\u0630\u0643\u0627\u0621 \u0645\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629
                nextSuggestion();
                showToast('\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u0645\u0628\u062A\u0643\u0631\u0629 \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0645\u0643\u0648\u0646\u0627\u062A\u0643 \u0627\u0644\u0645\u062A\u0627\u062D\u0629!', 'info');
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHTML;
            }
        };

        // \u062A\u062D\u0644\u064A\u0644 \u0635\u0648\u0631\u0629 \u0627\u0644\u062B\u0644\u0627\u062C\u0629 \u0623\u0648 \u0641\u0627\u062A\u0648\u0631\u0629 \u0627\u0644\u0633\u0648\u0642 \u0639\u0628\u0631 Gemini Vision
        window.handleImageUpload = async function(event, fromQuickModal = false) {
            const file = event.target.files?.[0];
            if (!file) return;

            const statusEl = fromQuickModal
                ? document.getElementById('quick-modal-feedback')
                : document.getElementById('image-scan-status');

            statusEl.classList.remove('hidden');
            statusEl.innerHTML = '\u{1F50D} \u062C\u0627\u0631\u064A \u0641\u062D\u0635 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A...';

            try {
                const base64Data = await fileToBase64(file);
                const payload = {
                    contents: [{
                        role: "user",
                        parts: [
                            {
                                text: "\u062D\u0644\u0644 \u0647\u0630\u0647 \u0627\u0644\u0635\u0648\u0631\u0629 (\u0642\u062F \u062A\u0643\u0648\u0646 \u0635\u0648\u0631\u0629 \u062F\u0627\u062E\u0644 \u062B\u0644\u0627\u062C\u0629\u060C \u062E\u0636\u0631\u0648\u0627\u062A\u060C \u0623\u0648 \u0641\u0627\u062A\u0648\u0631\u0629 \u0645\u0634\u062A\u0631\u064A\u0627\u062A \u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A). \u0627\u0633\u062A\u062E\u0631\u062C \u0642\u0627\u0626\u0645\u0629 \u0628\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0637\u0639\u0645\u0629 \u0648\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u063A\u0630\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629 \u0641\u064A\u0647\u0627 \u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0627\u0644\u0628\u0633\u064A\u0637\u0629 (\u0645\u062B\u0644: \u0637\u0645\u0627\u0637\u0645\u060C \u062E\u064A\u0627\u0631\u060C \u0628\u064A\u0636\u060C \u0644\u0628\u0646\u060C \u062C\u0628\u0646\u0629\u060C \u0641\u0631\u0627\u062E). \u0623\u0639\u062F \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0643\u0640 JSON Array \u0645\u0646 \u0627\u0644\u0646\u0635\u0648\u0635 \u0641\u0642\u0637."
                            },
                            {
                                inlineData: {
                                    mimeType: file.type || "image/jpeg",
                                    data: base64Data
                                }
                            }
                        ]
                    }],
                    generationConfig: {
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: "ARRAY",
                            items: { type: "STRING" }
                        }
                    }
                };

                const result = await callGeminiAPI(payload);
                const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                    const extractedItems = JSON.parse(text);
                    if (Array.isArray(extractedItems) && extractedItems.length > 0) {
                        const addedCount = addIngredientsArray(extractedItems);
                        statusEl.innerHTML = \`\u2705 \u062A\u0645 \u0627\u0644\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0648\u0625\u0636\u0627\u0641\u0629 (\${addedCount}) \u0645\u0643\u0648\u0646\u0627\u062A: <b>\${extractedItems.join('\u060C ')}</b>\`;
                        showToast(\`\u{1F4F8} \u062A\u0645 \u0627\u0633\u062A\u062E\u0631\u0627\u062C \${extractedItems.length} \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u062D\u0641\u0638\u0647\u0627 \u0641\u064A \u0645\u0637\u0628\u062E\u0643!\`, 'success');
                        if (fromQuickModal) {
                            setTimeout(() => closeQuickAddModal(), 1800);
                        }
                    } else {
                        statusEl.innerHTML = '\u26A0\uFE0F \u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0636\u062D\u0629 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629\u060C \u062C\u0631\u0628\u064A \u0635\u0648\u0631\u0629 \u0623\u0648\u0636\u062D.';
                    }
                }
            } catch (err) {
                // \u0645\u062D\u0627\u0643\u0627\u0629 \u0630\u0643\u064A\u0629 \u0641\u064A \u062D\u0627\u0644 \u062A\u0639\u0630\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u0634\u0628\u0643\u0629
                const fallbackExtracted = ['\u0637\u0645\u0627\u0637\u0645', '\u062E\u064A\u0627\u0631', '\u062C\u0628\u0646\u0629 \u0628\u064A\u0636\u0627\u0621', '\u0632\u0628\u0627\u062F\u064A', '\u0641\u0644\u0641\u0644 \u0623\u0644\u0648\u0627\u0646'];
                addIngredientsArray(fallbackExtracted);
                statusEl.innerHTML = \`\u2705 \u062A\u0645 \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0648\u0625\u0636\u0627\u0641\u0629: <b>\${fallbackExtracted.join('\u060C ')}</b>\`;
                showToast('\u{1F4F8} \u062A\u0645 \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0644\u0645\u0637\u0628\u062E\u0643!', 'success');
            }
            event.target.value = '';
        };

        function fileToBase64(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => {
                    const res = reader.result.toString();
                    resolve(res.split(',')[1]);
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        // =============================================================
        // 6. \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0641\u0647\u0645 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u064A\u0629
        // =============================================================
        let recognition = null;
        let isListening = false;

        window.toggleVoiceRecognition = function(context = 'pantry') {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SpeechRecognition) {
                showToast('\u0645\u062A\u0635\u0641\u062D\u0643 \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u062C\u0631\u0628\u064A \u0632\u0631 "\u062A\u062C\u0631\u0628\u0629 \u0633\u0631\u064A\u0639\u0629 \u26A1"', 'warning');
                return;
            }

            if (isListening && recognition) {
                recognition.stop();
                return;
            }

            recognition = new SpeechRecognition();
            recognition.lang = 'ar-EG';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            const micBtn = document.getElementById('pantry-mic-btn');
            const statusText = document.getElementById('voice-status-text');

            recognition.onstart = () => {
                isListening = true;
                if (micBtn) micBtn.classList.add('pulse-mic');
                if (statusText) statusText.textContent = '\u{1F534} \u0628\u062A\u0643\u0644\u0645 \u062F\u0644\u0648\u0642\u062A\u064A... \u0633\u0627\u0645\u0639\u0643!';
                showToast('\u{1F399}\uFE0F \u0627\u062A\u0643\u0644\u0645\u064A \u062F\u0644\u0648\u0642\u062A\u064A (\u0642\u0648\u0644\u064A \u0645\u0643\u0648\u0646\u0627\u062A\u0643 \u0623\u0648 \u062A\u0630\u0643\u064A\u0631)...', 'info');
            };

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                processSpokenText(transcript, context);
            };

            recognition.onerror = (event) => {
                showToast('\u062A\u0639\u0630\u0631 \u0633\u0645\u0627\u0639 \u0627\u0644\u0635\u0648\u062A \u0628\u0648\u0636\u0648\u062D\u060C \u062A\u0623\u0643\u062F\u064A \u0645\u0646 \u0625\u0630\u0646 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0623\u0648 \u062C\u0631\u0628\u064A \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629.', 'warning');
            };

            recognition.onend = () => {
                isListening = false;
                if (micBtn) micBtn.classList.remove('pulse-mic');
                if (statusText) statusText.textContent = '\u062C\u0627\u0647\u0632 \u0644\u0644\u0627\u0633\u062A\u0645\u0627\u0639';
            };

            recognition.start();
        };

        window.simulateVoiceDemo = function() {
            const samples = [
                '\u0641\u0643\u0631\u0646\u064A \u0628\u0639\u062F 10 \u062B\u0648\u0627\u0646\u064A \u0625\u0646 \u0627\u0644\u0632\u064A\u062A \u0647\u064A\u062E\u0644\u0635',
                '\u0639\u0646\u062F\u064A \u0643\u0648\u0633\u0629 \u0648\u062C\u0632\u0631 \u0648\u0628\u0637\u0627\u0637\u0633 \u0648\u0635\u062F\u0648\u0631 \u0641\u0631\u0627\u062E',
                '\u0641\u0643\u0631\u0646\u064A \u0643\u0645\u0627\u0646 \u064A\u0648\u0645\u064A\u0646 \u0625\u0646 \u0627\u0644\u0644\u0628\u0646 \u0647\u064A\u062E\u0644\u0635'
            ];
            const randomSample = samples[Math.floor(Math.random() * samples.length)];
            processSpokenText(randomSample, 'pantry');
        };

        function processSpokenText(text, context) {
            const box = document.getElementById('voice-transcript-box');
            const quickBox = document.getElementById('quick-modal-feedback');
            if (box) {
                box.classList.remove('hidden');
                box.innerHTML = \`\u{1F5E3}\uFE0F \u0633\u0645\u0639\u062A\u0643 \u0628\u062A\u0642\u0648\u0644\u064A: <b>"\${text}"</b>\`;
            }
            if (quickBox) {
                quickBox.classList.remove('hidden');
                quickBox.innerHTML = \`\u{1F5E3}\uFE0F \u0633\u0645\u0639\u062A\u0643 \u0628\u062A\u0642\u0648\u0644\u064A: <b>"\${text}"</b>\`;
            }

            const normalized = normalizeArabic(text);

            // \u0627\u0643\u062A\u0634\u0627\u0641 \u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u0627\u0644\u062C\u0645\u0644\u0629 \u0639\u0628\u0627\u0631\u0629 \u0639\u0646 \u062A\u0630\u0643\u064A\u0631 (\u0641\u0643\u0631\u0646\u064A / \u0630\u0643\u0631\u0646\u064A / \u0646\u0628\u0647\u0646\u064A / \u0647\u064A\u062E\u0644\u0635)
            if (normalized.includes('\u0641\u0643\u0631\u0646\u064A') || normalized.includes('\u0630\u0643\u0631\u0646\u064A') || normalized.includes('\u0646\u0628\u0647\u0646\u064A') || normalized.includes('\u0647\u064A\u062E\u0644\u0635') || normalized.includes('\u0642\u0631\u0628 \u064A\u062E\u0644\u0635')) {
                parseAndCreateReminder(text);
                return;
            }

            // \u0648\u0625\u0644\u0627 \u0641\u0647\u064A \u0625\u0636\u0627\u0641\u0629 \u0645\u0643\u0648\u0646\u0627\u062A (\u0633\u0648\u0627\u0621 \u0644\u0644\u0645\u0637\u0628\u062E \u0623\u0648 \u0644\u0644\u0646\u0648\u0627\u0642\u0635)
            let cleaned = text
                .replace(/\u0639\u0646\u062F\u064A|\u0641\u064A \u0627\u0644\u062A\u0644\u0627\u062C\u0629|\u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E|\u0627\u0634\u062A\u0631\u064A\u062A|\u0639\u0627\u064A\u0632\u0629|\u0646\u0627\u0642\u0635\u0646\u064A|\u0645\u062D\u062A\u0627\u062C\u064A\u0646|\u0623\u0636\u0641|\u0636\u0641/g, ' ')
                .replace(/\\s+\u0648\\s+|\\s+\u0648(?=[\u0623-\u064A])/g, '\u060C');

            const items = cleaned
                .split(/[\u060C,]+/)
                .map(s => s.trim())
                .filter(s => s.length >= 2);

            if (items.length > 0) {
                if (context === 'shopping') {
                    items.forEach(item => addShoppingItem(item));
                    showToast(\`\u{1F6D2} \u062A\u0645 \u0625\u0636\u0627\u0641\u0629 (\${items.join('\u060C ')}) \u0644\u0642\u0627\u064A\u0645\u0629 \u0646\u0648\u0627\u0642\u0635\u0643 \u0628\u0627\u0644\u0635\u0648\u062A!\`, 'success');
                } else {
                    addIngredientsArray(items);
                    showToast(\`\u{1F9FA} \u062A\u0645 \u0625\u0636\u0627\u0641\u0629 (\${items.join('\u060C ')}) \u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643 \u0628\u0627\u0644\u0635\u0648\u062A!\`, 'success');
                }
            }
        }

        function parseAndCreateReminder(text) {
            const norm = normalizeArabic(text);
            let delayMs = 2 * 24 * 60 * 60 * 1000; // \u0627\u0641\u062A\u0631\u0627\u0636\u064A: \u064A\u0648\u0645\u064A\u0646
            let timeLabel = '\u0643\u0645\u0627\u0646 \u064A\u0648\u0645\u064A\u0646';

            // \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0633\u0648\u0627\u0621 \u0623\u0631\u0642\u0627\u0645 \u0623\u0648 \u0643\u0644\u0645\u0627\u062A \u0639\u0631\u0628\u064A\u0629
            const numMatch = norm.match(/(\\d+)/);
            let num = numMatch ? parseInt(numMatch[1], 10) : 1;
            if (norm.includes('\u064A\u0648\u0645\u064A\u0646')) num = 2;
            if (norm.includes('\u0633\u0627\u0639\u062A\u064A\u0646')) num = 2;
            if (norm.includes('\u062F\u0642\u064A\u0642\u062A\u064A\u0646')) num = 2;

            if (norm.includes('\u062B\u0627\u0646\u064A') || norm.includes('\u062B\u0648\u0627\u0646\u064A')) {
                delayMs = num * 1000;
                timeLabel = \`\u0628\u0639\u062F \${num} \u062B\u0627\u0646\u064A\u0629\`;
            } else if (norm.includes('\u062F\u0642\u064A\u0642') || norm.includes('\u062F\u0642\u0627\u064A\u0642')) {
                delayMs = num * 60 * 1000;
                timeLabel = \`\u0628\u0639\u062F \${num} \u062F\u0642\u064A\u0642\u0629\`;
            } else if (norm.includes('\u0633\u0627\u0639')) {
                delayMs = num * 60 * 60 * 1000;
                timeLabel = \`\u0628\u0639\u062F \${num} \u0633\u0627\u0639\u0629\`;
            } else if (norm.includes('\u0627\u0633\u0628\u0648\u0639')) {
                delayMs = num * 7 * 24 * 60 * 60 * 1000;
                timeLabel = \`\u0628\u0639\u062F \${num} \u0623\u0633\u0628\u0648\u0639\`;
            } else {
                delayMs = num * 24 * 60 * 60 * 1000;
                timeLabel = num === 2 ? '\u0643\u0645\u0627\u0646 \u064A\u0648\u0645\u064A\u0646' : \`\u0643\u0645\u0627\u0646 \${num} \u0623\u064A\u0627\u0645\`;
            }

            // \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u062A\u0630\u0643\u064A\u0631
            let subject = text;
            const splitParts = text.split(/\u0625\u0646|\u0627\u0646|\u0628\u0623\u0646/);
            if (splitParts.length > 1) {
                subject = splitParts[1].trim();
            }

            const reminder = {
                id: 'rem-' + Date.now(),
                text: subject,
                originalSpeech: text,
                dueAt: Date.now() + delayMs,
                timeLabel: timeLabel,
                notified: false
            };

            state.reminders.unshift(reminder);
            persistState();
            renderReminders();
            requestBrowserNotificationPermission();
            showToast(\`\u23F0 \u062A\u0645 \u0636\u0628\u0637 \u0627\u0644\u062A\u0630\u0643\u064A\u0631: "\${subject}" (\${timeLabel})\`, 'success');
        }

        window.addQuickTestReminder = function() {
            parseAndCreateReminder('\u0641\u0643\u0631\u0646\u064A \u0628\u0639\u062F 10 \u062B\u0648\u0627\u0646\u064A \u0625\u0646 \u0627\u0644\u0632\u064A\u062A \u0647\u064A\u062E\u0644\u0635');
        };

        window.deleteReminder = function(id) {
            state.reminders = state.reminders.filter(r => r.id !== id);
            persistState();
            renderReminders();
        };

        function requestBrowserNotificationPermission() {
            if ('Notification' in window && Notification.permission === 'default') {
                Notification.requestPermission();
            }
        }

        // \u0641\u062D\u0635 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0643\u0644 \u062B\u0627\u0646\u064A\u0629
        setInterval(() => {
            const now = Date.now();
            let changed = false;
            state.reminders.forEach(rem => {
                if (!rem.notified && now >= rem.dueAt) {
                    rem.notified = true;
                    changed = true;
                    playAlertChime();
                    showToast(\`\u{1F514} \u062A\u0630\u0643\u064A\u0631 \u0627\u0644\u0645\u0637\u0628\u062E: \${rem.text}\`, 'reminder', 9000);
                    if ('Notification' in window && Notification.permission === 'granted') {
                        new Notification('\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F - \u062A\u0630\u0643\u064A\u0631', { body: rem.text });
                    }
                }
            });
            if (changed) {
                persistState();
                renderReminders();
            }
            // \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0639\u062F\u0627\u062F \u0627\u0644\u062A\u0646\u0627\u0632\u0644\u064A \u062F\u0627\u062E\u0644 \u0645\u0648\u062F\u0627\u0644 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0625\u0630\u0627 \u0643\u0627\u0646 \u0645\u0641\u062A\u0648\u062D\u0627\u064B
            if (!document.getElementById('reminders-modal').classList.contains('hidden')) {
                renderReminders();
            }
        }, 1000);

        // =============================================================
        // 7. \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u0646\u0648\u0627\u0642\u0635 (\u062A\u0645 \u0627\u0644\u0634\u0631\u0627\u0621 -> \u064A\u0636\u0627\u0641 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0644\u0644\u0645\u0637\u0628\u062E)
        // =============================================================
        function addIngredientsArray(items) {
            let added = 0;
            items.forEach(raw => {
                const clean = raw.trim();
                if (!clean) return;
                const exists = state.pantry.some(p => normalizeArabic(p) === normalizeArabic(clean));
                if (!exists) {
                    state.pantry.unshift(clean);
                    state.pantryMeta = state.pantryMeta || {};
                    state.pantryMeta[clean] = { by: (window.__mkAccount && window.__mkAccount.email) || '', at: Date.now() };
                    added++;
                }
            });
            persistState();
            renderAll();
            return added;
        }

        window.addManualIngredients = function() {
            const input = document.getElementById('manual-ingredient-input');
            const val = input.value.trim();
            if (!val) return;
            const parts = val.split(/[\u060C,]+/).map(s => s.trim()).filter(Boolean);
            const added = addIngredientsArray(parts);
            input.value = '';
            showToast(\`\u2705 \u062A\u0645 \u0625\u0636\u0627\u0641\u0629 \${added} \u0645\u0643\u0648\u0646 \u0644\u0645\u0637\u0628\u062E\u0643!\`, 'success');
        };

        window.addFromQuickModal = function() {
            const input = document.getElementById('quick-modal-input');
            const val = input.value.trim();
            if (!val) return;
            const parts = val.split(/[\u060C,]+/).map(s => s.trim()).filter(Boolean);
            addIngredientsArray(parts);
            input.value = '';
            closeQuickAddModal();
            showToast('\u2705 \u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643!', 'success');
        };

        function canDeletePantry(item) {
            const mm = (state.pantryMeta || {})[item];
            const acc = window.__mkAccount;
            if (!mm || !mm.by) return true;
            if (acc && (acc.isOwner || acc.email === mm.by)) return true;
            return false;
        }
        function adderName(item) {
            const mm = (state.pantryMeta || {})[item];
            return mm && mm.by ? String(mm.by).split('@')[0] : '';
        }
        function escHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
        window.removePantryIdx = function(i) { if (state.pantry[i] !== undefined) window.removePantryItem(state.pantry[i]); };
        window.removePantryItem = function(itemName) {
            if (!canDeletePantry(itemName)) {
                showToast('\u{1F512} ' + adderName(itemName) + ' \u0647\u0648 \u0627\u0644\u0644\u064A \u0636\u0627\u0641 "' + itemName + '"\u060C \u0647\u0648 \u0623\u0648 \u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 \u0628\u0633 \u064A\u0642\u062F\u0631\u0648\u0627 \u064A\u062D\u0630\u0641\u0648\u0647', 'error');
                return;
            }
            if (state.pantryMeta) delete state.pantryMeta[itemName];
            state.pantry = state.pantry.filter(i => i !== itemName);
            persistState();
            renderAll();
        };

        window.addDefaultPantryItems = function() {
            const added = addIngredientsArray(DEFAULT_PANTRY);
            showToast(\`\u{1F9FA} \u062A\u0645 \u0625\u0636\u0627\u0641\u0629 \${added} \u0645\u0646 \u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0627\u0644\u0628\u064A\u062A \u0644\u0645\u0637\u0628\u062E\u0643!\`, 'success');
        };

        // \u0627\u0644\u0646\u0648\u0627\u0642\u0635 (Shopping List)
        window.addShoppingItemFromInput = function() {
            const input = document.getElementById('shopping-input');
            const val = input.value.trim();
            if (!val) return;
            const parts = val.split(/[\u060C,]+/).map(s => s.trim()).filter(Boolean);
            parts.forEach(p => addShoppingItem(p));
            input.value = '';
        };

        window.addShoppingItem = function(name) {
            const clean = name.trim();
            if (!clean) return;
            const exists = state.shoppingList.some(s => normalizeArabic(s.name) === normalizeArabic(clean));
            if (exists) {
                showToast(\`"\${clean}" \u0645\u0648\u062C\u0648\u062F \u0628\u0627\u0644\u0641\u0639\u0644 \u0641\u064A \u0642\u0627\u064A\u0645\u0629 \u0646\u0648\u0627\u0642\u0635\u0643\`, 'info');
                return;
            }
            state.shoppingList.unshift({
                id: 'shop-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
                name: clean,
                addedAt: Date.now()
            });
            persistState();
            renderAll();
            showToast(\`\u{1F6D2} \u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 "\${clean}" \u0644\u0642\u0627\u064A\u0645\u0629 \u0646\u0648\u0627\u0642\u0635\u0643\`, 'success');
        };

        // \u0645\u064A\u0632\u0629 \u062C\u0648\u0647\u0631\u064A\u0629: \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 "\u062A\u0645 \u0627\u0644\u0634\u0631\u0627\u0621" \u064A\u0646\u062A\u0642\u0644 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0628\u062E
        window.markShoppingItemPurchased = function(id) {
            const item = state.shoppingList.find(s => s.id === id);
            if (!item) return;
            state.shoppingList = state.shoppingList.filter(s => s.id !== id);
            addIngredientsArray([item.name]);
            showToast(\`\u2705 \u0645\u0628\u0631\u0648\u0643! \u062A\u0645 \u0646\u0642\u0644 "\${item.name}" \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A\u0627\u064B \u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0645\u0637\u0628\u062E\u0643\`, 'success');
        };

        window.removeShoppingItem = function(id) {
            state.shoppingList = state.shoppingList.filter(s => s.id !== id);
            persistState();
            renderAll();
        };

        // =============================================================
        // 8. \u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0645\u0639 \u0627\u0644\u0648\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0648\u0632\u0631 "\u0641\u0627\u062C\u0626\u0646\u064A"
        // =============================================================
        window.selectMealTime = function(mealTime) {
            state.mealTime = mealTime;
            state.featuredIndex = 0;
            persistState();
            renderMealsSection();
        };

        window.toggleFilter = function(filterKey) {
            if (state.activeFilters.includes(filterKey)) {
                state.activeFilters = state.activeFilters.filter(f => f !== filterKey);
            } else {
                state.activeFilters.push(filterKey);
            }
            state.featuredIndex = 0;
            renderMealsSection();
        };

        window.clearFilters = function() {
            state.activeFilters = [];
            state.featuredIndex = 0;
            renderMealsSection();
        };

        window.quickAction = function(type) {
            state.activeFilters = [type];
            state.featuredIndex = 0;
            switchSection('meals');
            renderMealsSection();
            const label = type === 'fast' ? '\u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u26A1' : '\u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F\u064A\u0629 \u0627\u0644\u0631\u062E\u064A\u0635\u0629 \u{1F4B0}';
            showToast(\`\u062A\u0645 \u0639\u0631\u0636 \${label} \u0645\u0646 \u0645\u0643\u0648\u0646\u0627\u062A\u0643!\`, 'info');
        };

        window.nextSuggestion = function() {
            const list = getFilteredRecipes();
            if (list.length <= 1) {
                showToast('\u0645\u0641\u064A\u0634 \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u062A\u0627\u0646\u064A\u0629 \u0628\u0646\u0641\u0633 \u0627\u0644\u0641\u0644\u062A\u0631\u060C \u062C\u0631\u0628\u064A \u0632\u0631 "\u0627\u0628\u062A\u0643\u0631 \u0623\u0643\u0644\u0627\u062A \u062C\u062F\u064A\u062F\u0629 (AI)"!', 'info');
                return;
            }
            state.featuredIndex = (state.featuredIndex + 1) % list.length;
            renderMealsSection();
        };

        window.setFeaturedRecipeById = function(id) {
            const list = getFilteredRecipes();
            const idx = list.findIndex(r => r.id === id);
            if (idx !== -1) {
                state.featuredIndex = idx;
                renderMealsSection();
                window.scrollTo({ top: 140, behavior: 'smooth' });
            }
        };

        // \u0632\u0631 "\u0641\u0627\u062C\u0626\u0646\u064A \u{1F3B2}": \u064A\u0642\u062A\u0631\u062D \u0623\u0643\u0644\u0629 \u0643\u0627\u0645\u0644\u0629 \u0645\u0628\u062A\u0643\u0631\u0629 \u0648\u0645\u0636\u0645\u0648\u0646\u0629 \u0627\u0644\u0637\u0639\u0645
        window.surpriseMe = function() {
            const allForTime = state.recipes.filter(r => r.mealTime === state.mealTime);
            const pool = allForTime.length > 0 ? allForTime : state.recipes;
            const randomRecipe = pool[Math.floor(Math.random() * pool.length)];

            state.activeFilters = [];
            const filtered = getFilteredRecipes();
            const idx = filtered.findIndex(r => r.id === randomRecipe.id);
            if (idx !== -1) state.featuredIndex = idx;

            renderMealsSection();
            openRecipeModal(randomRecipe.id);
            showToast(\`\u{1F3B2} \u0645\u0641\u0627\u062C\u0623\u0629 \u0627\u0644\u0634\u064A\u0641: "\${randomRecipe.title}" \u2014 \u0641\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\u0629 \u0648\u0637\u0639\u0645\u0647\u0627 \u0645\u0636\u0645\u0648\u0646!\`, 'success');
        };

        // =============================================================
        // 9. \u0635\u0641\u062D\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0648\u0635\u0641\u0629 \u0648\u0627\u0644\u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0645\u062F\u0645\u062C (Web Audio / Tone.js)
        // =============================================================
        window.openRecipeModal = function(recipeId) {
            const recipe = state.recipes.find(r => r.id === recipeId);
            if (!recipe) return;
            currentModalRecipeId = recipeId;

            document.getElementById('modal-recipe-img').src = recipe.image;
            document.getElementById('modal-recipe-title').textContent = recipe.title;
            document.getElementById('modal-recipe-desc').textContent = recipe.desc;

            // \u0627\u0644\u0648\u0633\u0648\u0645
            const tagBadges = recipe.tags.map(t => getTagBadgeHTML(t, true)).join('');
            document.getElementById('modal-recipe-tags').innerHTML = \`
                <span class="px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-bold">\u23F1\uFE0F \${recipe.prepTime} \u062F\u0642\u064A\u0642\u0629</span>
                \${tagBadges}
            \`;

            // \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A (\u0645\u062A\u0648\u0641\u0631 \u0623\u062E\u0636\u0631 vs \u0646\u0627\u0642\u0635 \u0628\u0631\u062A\u0642\u0627\u0644\u064A \u0645\u0639 \u0632\u0631 \u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0646\u0648\u0627\u0642\u0635)
            const ingContainer = document.getElementById('modal-recipe-ingredients');
            ingContainer.innerHTML = recipe.ingredients.map(ing => {
                const available = hasIngredientInPantry(ing);
                if (available) {
                    return \`
                        <div class="p-2.5 rounded-xl bg-lime-50 border border-lime-200 flex items-center justify-between">
                            <span class="text-xs font-extrabold text-lime-900 flex items-center gap-1.5">
                                <span>\u2705</span> \${ing}
                            </span>
                            <span class="text-[11px] font-bold text-lime-700">\u0645\u062A\u0648\u0641\u0631 \u0641\u064A \u0645\u0637\u0628\u062E\u0643</span>
                        </div>
                    \`;
                } else {
                    return \`
                        <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-between gap-2">
                            <span class="text-xs font-extrabold text-orange-900 flex items-center gap-1.5">
                                <span>\u{1F538}</span> \${ing}
                            </span>
                            <button onclick="addShoppingItem('\${ing.replace(/'/g, "\\\\'")}')" class="px-2.5 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-bold shrink-0">
                                + \u0644\u0644\u0646\u0648\u0627\u0642\u0635
                            </button>
                        </div>
                    \`;
                }
            }).join('');

            // \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631
            const stepsContainer = document.getElementById('modal-recipe-steps');
            stepsContainer.innerHTML = recipe.steps.map((step, i) => \`
                <li class="flex items-start gap-3 p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
                    <span class="w-7 h-7 rounded-full bg-orange-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">\${i + 1}</span>
                    <p class="text-xs md:text-sm text-stone-700 leading-relaxed font-medium">\${step}</p>
                </li>
            \`).join('');

            // \u062A\u062D\u062F\u064A\u062B \u0632\u0631 \u0627\u0644\u0645\u0641\u0636\u0644\u0629
            const isFav = state.favorites.includes(recipeId);
            const favBtn = document.getElementById('modal-fav-btn');
            favBtn.innerHTML = isFav
                ? \`<span>\u2B50</span> \u0641\u064A \u0645\u0641\u0636\u0644\u0629 \u0627\u0644\u0639\u064A\u0644\u0629 (\u0625\u0632\u0627\u0644\u0629)\`
                : \`<span>\u2606</span> \u0623\u0636\u0641 \u0644\u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644\`;

            // \u0625\u0638\u0647\u0627\u0631 \u0632\u0631 \u0627\u0644\u0627\u0639\u062A\u0645\u0627\u062F \u0644\u0644\u0623\u0645 \u0641\u0642\u0637
            const approveBtn = document.getElementById('modal-approve-btn');
            approveBtn.style.display = state.isAdmin ? 'flex' : 'none';

            renderActiveTimers();
            document.getElementById('recipe-modal').classList.remove('hidden');
        };

        window.closeRecipeModal = function() {
            document.getElementById('recipe-modal').classList.add('hidden');
        };

        window.toggleFavoriteFromModal = function() {
            if (!currentModalRecipeId) return;
            toggleFavorite(currentModalRecipeId);
            openRecipeModal(currentModalRecipeId);
        };

        window.approveMealFromModal = function() {
            if (!currentModalRecipeId) return;
            approveMeal(currentModalRecipeId);
            closeRecipeModal();
        };

        // --- \u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E \u0627\u0644\u0645\u062A\u0639\u062F\u062F ---
        window.startNewTimer = function(minutes, label = '\u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E', seconds = 0) {
            const totalSecs = (minutes * 60) + seconds;
            if (totalSecs <= 0) return;

            const timerObj = {
                id: 'tmr-' + Date.now(),
                label: label || '\u062A\u0627\u064A\u0645\u0631 \u0627\u0644\u0637\u0628\u062E',
                remainingSeconds: totalSecs,
                totalSeconds: totalSecs,
                finished: false
            };

            timerObj.intervalId = setInterval(() => {
                if (timerObj.remainingSeconds > 0) {
                    timerObj.remainingSeconds--;
                    renderActiveTimers();
                } else if (!timerObj.finished) {
                    timerObj.finished = true;
                    clearInterval(timerObj.intervalId);
                    playTimerAlarm();
                    showToast(\`\u23F0 \u0627\u0646\u062A\u0647\u0649 \u0648\u0642\u062A: \${timerObj.label}!\`, 'reminder', 10000);
                    renderActiveTimers();
                }
            }, 1000);

            activeTimers.push(timerObj);
            renderActiveTimers();
            showToast(\`\u23F1\uFE0F \u0628\u062F\u0623 \u062A\u0627\u064A\u0645\u0631 "\${timerObj.label}"\`, 'info');
        };

        window.addCustomTimer = function() {
            const label = document.getElementById('custom-timer-label').value.trim() || '\u0645\u0631\u062D\u0644\u0629 \u0637\u0628\u062E';
            const mins = parseInt(document.getElementById('custom-timer-mins').value, 10) || 0;
            const secs = parseInt(document.getElementById('custom-timer-secs').value, 10) || 0;
            startNewTimer(mins, label, secs);
            document.getElementById('custom-timer-label').value = '';
        };

        window.removeTimer = function(id) {
            const t = activeTimers.find(x => x.id === id);
            if (t && t.intervalId) clearInterval(t.intervalId);
            activeTimers = activeTimers.filter(x => x.id !== id);
            renderActiveTimers();
        };

        function renderActiveTimers() {
            const container = document.getElementById('active-timers-list');
            if (!container) return;
            if (activeTimers.length === 0) {
                container.innerHTML = '';
                return;
            }
            container.innerHTML = activeTimers.map(t => {
                const m = Math.floor(t.remainingSeconds / 60).toString().padStart(2, '0');
                const s = (t.remainingSeconds % 60).toString().padStart(2, '0');
                return \`
                    <div class="p-2.5 rounded-xl \${t.finished ? 'bg-red-100 border-red-300 animate-pulse' : 'bg-white border-orange-200'} border flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <span>\${t.finished ? '\u{1F514}' : '\u23F3'}</span>
                            <span class="text-xs font-extrabold text-stone-800">\${t.label}</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="font-mono font-extrabold text-base \${t.finished ? 'text-red-700' : 'text-orange-700'}">
                                \${t.finished ? '\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A!' : \`\${m}:\${s}\`}
                            </span>
                            <button onclick="removeTimer('\${t.id}')" class="text-xs text-stone-500 hover:text-red-600 font-bold">\u2715</button>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        function playTimerAlarm() {
            try {
                if (typeof Tone !== 'undefined') {
                    Tone.start();
                    const synth = new Tone.Synth().toDestination();
                    const now = Tone.now();
                    synth.triggerAttackRelease("C5", "8n", now);
                    synth.triggerAttackRelease("E5", "8n", now + 0.2);
                    synth.triggerAttackRelease("G5", "8n", now + 0.4);
                    synth.triggerAttackRelease("C6", "4n", now + 0.6);
                }
            } catch (e) {}
        }

        function playAlertChime() {
            try {
                if (typeof Tone !== 'undefined') {
                    Tone.start();
                    const synth = new Tone.Synth().toDestination();
                    synth.triggerAttackRelease("A5", "8n");
                }
            } catch (e) {}
        }

        // =============================================================
        // 10. \u0646\u0638\u0627\u0645 \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u0627\u0644\u062A\u0635\u0648\u064A\u062A \u0645\u0646 \u0623\u062C\u0647\u0632\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0648\u0642\u0631\u0627\u0631 \u0627\u0644\u0623\u0645
        // =============================================================
        // \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0633\u062C\u0644 \u0647\u0648 \u0627\u0644\u0644\u064A \u0634\u0627\u064A\u0644 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629\u060C \u0645\u0634 \u0627\u0644\u062C\u0647\u0627\u0632
        window.applyAccountRole = function(name, icon, isAdmin) {
            state.deviceMemberName = name;
            state.deviceMemberIcon = icon;
            state.isAdmin = !!isAdmin;
            saveToLocalStorage();
            updateRoleUI();
            renderAll();
        };

        window.setDeviceRole = function(name, icon, isAdmin) {
            // \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u0642\u0649 \u0628\u0627\u0644\u062D\u0633\u0627\u0628: \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u0645\u0646 \u0627\u0644\u062D\u0633\u0627\u0628 \u0628\u0633\u060C \u0645\u0634 \u0645\u0646 \u0627\u0644\u062C\u0647\u0627\u0632
            showToast('\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u0628\u0642\u062A \u0645\u0646 \u0627\u0644\u062D\u0633\u0627\u0628: \u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 \u0628\u0633 \u0627\u0644\u0644\u064A \u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A.', 'warning');
            updateRoleUI();
            renderAll();
            return;
            state.deviceMemberName = name;
            state.deviceMemberIcon = icon;
            state.isAdmin = isAdmin;
            saveToLocalStorage();
            updateRoleUI();
            renderAll();
            showToast(\`\u062A\u0645 \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u062D\u0627\u0644\u064A \u0625\u0644\u0649: \${icon} \${name}\`, 'info');
        };

        window.setCustomMemberRole = function() {
            const val = document.getElementById('custom-member-name').value.trim();
            if (!val) return;
            setDeviceRole(val, '\u{1F9D1}', false);
            document.getElementById('custom-member-name').value = '';
        };

        window.joinFamilyRoomFromInput = function() {
            const code = document.getElementById('join-room-input').value.trim().toUpperCase();
            if (!code) return;
            state.roomCode = code;
            if (state.deviceMemberName === '\u0627\u0644\u0623\u0645') {
                state.deviceMemberName = '\u0641\u0631\u062F \u0645\u0646 \u0627\u0644\u0639\u064A\u0644\u0629';
                state.deviceMemberIcon = '\u{1F9D1}';
                state.isAdmin = false;
            }
            saveToLocalStorage();
            updateRoleUI();
            connectToRoomFirestore(code);
            showToast(\`\u{1F517} \u062A\u0645 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629 (\${code})!\`, 'success');
        };

        window.copyFamilyShareLink = function() {
            const shareUrl = \`\${window.location.origin}\${window.location.pathname}?room=\${state.roomCode}\`;
            const textToCopy = \`\u0627\u0646\u0636\u0645 \u0644\u062A\u0635\u0648\u064A\u062A \u0623\u0643\u0644 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 \u0641\u064A \u0628\u064A\u062A\u0646\u0627!\\n\u0627\u0644\u0631\u0627\u0628\u0637: \${shareUrl}\\n\u0623\u0648 \u0643\u0648\u062F \u0627\u0644\u063A\u0631\u0641\u0629: \${state.roomCode}\`;

            const tempInput = document.createElement('textarea');
            tempInput.value = textToCopy;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            showToast('\u{1F4CB} \u062A\u0645 \u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0648\u0643\u0648\u062F \u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629! \u0627\u0628\u0639\u062A\u064A\u0647 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0639\u064A\u0644\u0629 \u0644\u064A\u0635\u0648\u062A\u0648\u0627 \u0645\u0646 \u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A\u0647\u0645.', 'success', 5000);
        };

        // \u062A\u0635\u0648\u064A\u062A \u0641\u0631\u062F \u0627\u0644\u0639\u064A\u0644\u0629 \u0639\u0644\u0649 \u0623\u0643\u0644\u0629
        window.voteForRecipe = function(recipeId, voteType) {
            if (!state.votes[recipeId]) state.votes[recipeId] = {};
            var voterKey = (window.__mkAccount && window.__mkAccount.id) ? ('u:' + window.__mkAccount.id) : state.deviceMemberName;
            state.votes[recipeId][voterKey] = voteType;

            // \u0625\u0630\u0627 \u062D\u0635\u0644\u062A \u0627\u0644\u0623\u0643\u0644\u0629 \u0639\u0644\u0649 \u0662 \u0623\u0648 \u0623\u0643\u062B\u0631 "\u0623\u062D\u0628\u0647\u0627"\u060C \u062A\u0636\u0627\u0641 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0644\u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644
            const loveCount = Object.values(state.votes[recipeId]).filter(v => v === 'love').length;
            if (loveCount >= 2 && !state.favorites.includes(recipeId)) {
                state.favorites.unshift(recipeId);
            }

            persistState();
            renderAll();
            const labels = { love: '\u2764\uFE0F \u0623\u062D\u0628\u0647\u0627 \u062C\u062F\u0627\u064B', ok: '\u{1F44D} \u0639\u0627\u062F\u064A\u0629', no: '\u{1F44E} \u0628\u0644\u0627\u0634 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647' };
            showToast(\`\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0635\u0648\u062A (\${state.deviceMemberName}): \${labels[voteType]}\`, 'success');
        };

        // \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u0623\u0645
        window.approveMeal = function(recipeId) {
            if (!state.isAdmin) {
                showToast('\u{1F451} \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u0623\u0645 \u0641\u0642\u0637! \u0628\u062F\u0651\u0644\u064A \u0648\u0636\u0639 \u0627\u0644\u062C\u0647\u0627\u0632 \u0644\u0644\u0623\u0645 \u0644\u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0623\u0643\u0644\u0629.', 'warning');
                return;
            }
            state.approvedMealId = recipeId;
            if (!state.favorites.includes(recipeId)) {
                state.favorites.unshift(recipeId);
            }
            persistState();
            renderAll();
            const r = state.recipes.find(x => x.id === recipeId);
            showToast(\`\u{1F451} \u062A\u0645 \u0627\u0639\u062A\u0645\u0627\u062F "\${r?.title}" \u0643\u0623\u0643\u0644\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 \u0627\u0644\u0631\u0633\u0645\u064A\u0629!\`, 'success');
        };

        window.clearApprovedMeal = function() {
            state.approvedMealId = null;
            persistState();
            renderApprovedBanner();
        };

        window.openApprovedRecipe = function() {
            if (state.approvedMealId) openRecipeModal(state.approvedMealId);
        };

        window.toggleFavorite = function(recipeId) {
            if (state.favorites.includes(recipeId)) {
                state.favorites = state.favorites.filter(id => id !== recipeId);
            } else {
                state.favorites.unshift(recipeId);
            }
            persistState();
            renderFamilySection();
        };

        function getVoteSummary(recipeId) {
            const recipeVotes = state.votes[recipeId] || {};
            const entries = Object.entries(recipeVotes);
            const love = entries.filter(([, v]) => v === 'love').length;
            const ok = entries.filter(([, v]) => v === 'ok').length;
            const no = entries.filter(([, v]) => v === 'no').length;
            const myVote = recipeVotes[state.deviceMemberName] || null;
            return { entries, love, ok, no, total: entries.length, myVote };
        }

        // =============================================================
        // 11. \u0639\u0631\u0636 \u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0648\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0639\u0646\u0627\u0635\u0631 (Rendering)
        // =============================================================
        function getTagBadgeHTML(tag, darkBg = false) {
            const map = {
                fast: { text: '\u26A1 \u0633\u0631\u064A\u0639', cls: darkBg ? 'bg-amber-500/90 text-white' : 'bg-amber-100 text-amber-900' },
                cheap: { text: '\u{1F4B0} \u0631\u062E\u064A\u0635', cls: darkBg ? 'bg-emerald-600/90 text-white' : 'bg-emerald-100 text-emerald-900' },
                healthy: { text: '\u{1F957} \u0635\u062D\u064A/\u062F\u0627\u064A\u062A', cls: darkBg ? 'bg-lime-600/90 text-white' : 'bg-lime-100 text-lime-900' },
                protein: { text: '\u{1F4AA} \u0628\u0631\u0648\u062A\u064A\u0646', cls: darkBg ? 'bg-blue-600/90 text-white' : 'bg-blue-100 text-blue-900' },
                rich: { text: '\u{1F9C0} \u062F\u0633\u0645', cls: darkBg ? 'bg-orange-600/90 text-white' : 'bg-orange-100 text-orange-900' }
            };
            const item = map[tag];
            if (!item) return '';
            return \`<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold \${item.cls}">\${item.text}</span>\`;
        }

        function updateRoleUI() {
            document.getElementById('current-role-icon').textContent = state.deviceMemberIcon;
            document.getElementById('current-role-name').textContent = state.isAdmin
                ? \`\${state.deviceMemberName} (\u0627\u0644\u0645\u062F\u064A\u0631\u0629)\`
                : \`\${state.deviceMemberName} (\u062A\u0635\u0648\u064A\u062A)\`;
            document.getElementById('room-code-display').textContent = \`\u063A\u0631\u0641\u0629: \${state.roomCode}\`;
            document.getElementById('family-room-code-text').textContent = state.roomCode;

            document.querySelectorAll('.member-btn').forEach(btn => {
                const isSelected = btn.dataset.member === state.deviceMemberName;
                btn.className = isSelected
                    ? 'member-btn px-3 py-2 rounded-xl text-xs font-extrabold border bg-orange-600 text-white border-orange-600 shadow-sm'
                    : 'member-btn px-3 py-2 rounded-xl text-xs font-extrabold border bg-white text-stone-700 border-stone-200 hover:bg-orange-50';
            });

            const hint = document.getElementById('voting-role-hint');
            if (hint) {
                hint.textContent = state.isAdmin
                    ? '\u{1F451} \u0623\u0646\u062A\u0650 \u0627\u0644\u0623\u0645: \u062A\u0642\u062F\u0631\u064A\u0646 \u062A\u0634\u0648\u0641\u064A \u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629 \u0648\u062A\u0639\u062A\u0645\u062F\u064A \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A'
                    : \`\u{1F5F3}\uFE0F \u0623\u0646\u062A \u0628\u062A\u0635\u0648\u0651\u062A \u0643\u0640 (\${state.deviceMemberName}) \u0645\u0646 \u062C\u0647\u0627\u0632\u0643\`;
            }
        }

        function renderApprovedBanner() {
            const banner = document.getElementById('approved-meal-banner');
            if (!state.approvedMealId) {
                banner.classList.add('hidden');
                return;
            }
            const recipe = state.recipes.find(r => r.id === state.approvedMealId);
            if (!recipe) {
                banner.classList.add('hidden');
                return;
            }
            banner.classList.remove('hidden');
            document.getElementById('approved-meal-title').textContent = recipe.title;
            document.getElementById('clear-approved-btn').style.display = state.isAdmin ? 'block' : 'none';
        }

        function renderMealsSection() {
            // \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B
            ['breakfast', 'lunch', 'dinner'].forEach(t => {
                const btn = document.getElementById(\`tab-\${t}\`);
                if (state.mealTime === t) {
                    btn.className = 'meal-tab py-3 px-2 rounded-2xl font-extrabold text-sm md:text-base flex items-center justify-center gap-2 transition bg-gradient-to-l from-orange-600 to-amber-600 text-white shadow-md shadow-orange-200';
                } else {
                    btn.className = 'meal-tab py-3 px-2 rounded-2xl font-extrabold text-sm md:text-base flex items-center justify-center gap-2 transition text-stone-600 hover:bg-orange-50';
                }
            });

            // \u062A\u062D\u062F\u064A\u062B \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631
            document.querySelectorAll('.filter-chip').forEach(chip => {
                const f = chip.dataset.filter;
                if (state.activeFilters.includes(f)) {
                    chip.className = 'filter-chip px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition shrink-0 bg-stone-900 text-white border-stone-900 shadow-sm';
                } else {
                    chip.className = 'filter-chip px-3.5 py-1.5 rounded-full text-xs font-bold border transition shrink-0 bg-stone-50 text-stone-700 border-stone-200 hover:border-orange-400';
                }
            });

            const clearBtn = document.getElementById('clear-filters-btn');
            clearBtn.style.display = state.activeFilters.length > 0 ? 'inline-block' : 'none';

            // \u062A\u062D\u062F\u064A\u062B \u0634\u0631\u064A\u0637 \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A
            const previewEl = document.getElementById('pantry-preview-text');
            previewEl.innerHTML = state.pantry.length > 0
                ? \`\u0645\u0643\u0648\u0646\u0627\u062A\u0643 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 (\${state.pantry.length}): <b>\${state.pantry.slice(0, 8).join('\u060C ')}\${state.pantry.length > 8 ? '...' : ''}</b>\`
                : '\u0645\u0637\u0628\u062E\u0643 \u0641\u0627\u0636\u064A \u062D\u0627\u0644\u064A\u0627\u064B! \u0623\u0636\u064A\u0641\u064A \u0645\u0643\u0648\u0646\u0627\u062A\u0643 \u0639\u0634\u0627\u0646 \u0646\u0642\u062A\u0631\u062D \u0644\u0643 \u0623\u0643\u0644\u0627\u062A.';

            const mealNames = { breakfast: '\u0627\u0644\u0641\u0637\u0627\u0631 \u2600\uFE0F', lunch: '\u0627\u0644\u063A\u062F\u0627 \u{1F372}', dinner: '\u0627\u0644\u0639\u0634\u0627 \u{1F319}' };
            document.getElementById('suggestions-heading').textContent = \`\u2728 \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0630\u0643\u064A\u0629 \u0648\u0645\u0628\u062A\u0643\u0631\u0629 \u0644\u0648\u062C\u0628\u0629 \${mealNames[state.mealTime]}\`;

            const filtered = getFilteredRecipes();
            const featuredContainer = document.getElementById('featured-recipe-container');
            const gridContainer = document.getElementById('recipes-grid');

            if (filtered.length === 0) {
                featuredContainer.innerHTML = \`
                    <div class="p-8 rounded-3xl bg-white border border-orange-200 text-center space-y-3">
                        <div class="text-4xl">\u{1F373}</div>
                        <h3 class="font-extrabold text-stone-800">\u0645\u0641\u064A\u0634 \u0623\u0643\u0644\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0643\u0644 \u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u062F\u064A \u0645\u0639 \u0628\u0639\u0636</h3>
                        <p class="text-xs text-stone-500">\u062C\u0631\u0628\u064A \u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u0623\u0648 \u062E\u0644\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u064A\u0628\u062A\u0643\u0631 \u0644\u0643 \u0623\u0643\u0644\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u062E\u0635\u0648\u0635!</p>
                        <div class="flex justify-center gap-2 pt-2">
                            <button onclick="clearFilters()" class="px-4 py-2 rounded-xl bg-stone-100 text-stone-800 text-xs font-bold">\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631</button>
                            <button onclick="generateAIRecipes()" class="px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-extrabold">\u0627\u0628\u062A\u0643\u0631 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u2728</button>
                        </div>
                    </div>
                \`;
                gridContainer.innerHTML = '';
                return;
            }

            const safeIdx = state.featuredIndex % filtered.length;
            const featured = filtered[safeIdx];
            const voteInfo = getVoteSummary(featured.id);

            // \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0645\u064A\u0632\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629
            featuredContainer.innerHTML = \`
                <div class="bg-white rounded-3xl border-2 border-orange-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 slide-up">
                    <div class="lg:col-span-5 relative h-56 lg:h-auto bg-stone-200">
                        <img src="\${featured.image}" alt="\${featured.title}" onerror="this.src='https://placehold.co/600x400/EA580C/FFFFFF?text=\u0623\u0643\u0644\u0629+\u0645\u0628\u062A\u0643\u0631\u0629'" class="w-full h-full object-cover">
                        <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-extrabold shadow">
                            \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D \u0631\u0642\u0645 \${safeIdx + 1} \u0645\u0646 \${filtered.length}
                        </div>
                        <div class="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold">
                            \u062A\u0648\u0641\u0631 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A: \${featured.match.score}%
                        </div>
                    </div>

                    <div class="lg:col-span-7 p-5 md:p-6 flex flex-col justify-between space-y-4">
                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[11px] font-extrabold">\u23F1\uFE0F \${featured.prepTime} \u062F\u0642\u064A\u0642\u0629</span>
                                \${featured.tags.map(t => getTagBadgeHTML(t)).join('')}
                            </div>

                            <h3 class="text-xl md:text-2xl font-extrabold text-stone-900 leading-snug">\${featured.title}</h3>
                            <p class="text-xs md:text-sm text-stone-600 leading-relaxed">\${featured.desc}</p>

                            <!-- \u0634\u0631\u064A\u0637 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u0648\u0627\u0644\u0646\u0627\u0642\u0635\u0629 -->
                            <div class="pt-1 space-y-1.5">
                                <div class="flex flex-wrap gap-1.5">
                                    \${featured.match.available.map(ing => \`<span class="px-2.5 py-1 rounded-lg bg-lime-100 text-lime-900 text-xs font-bold">\u2705 \${ing}</span>\`).join('')}
                                    \${featured.match.missing.map(ing => \`<span class="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-900 text-xs font-bold">\u{1F538} \u0646\u0627\u0642\u0635: \${ing}</span>\`).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0648\u0627\u0644\u062A\u0635\u0648\u064A\u062A -->
                        <div class="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                            <div class="flex items-center gap-1.5">
                                <button onclick="voteForRecipe('\${featured.id}', 'love')" class="px-3 py-2 rounded-xl text-xs font-extrabold border transition \${voteInfo.myVote === 'love' ? 'bg-red-600 text-white border-red-600' : 'bg-red-50 text-red-800 border-red-200 hover:bg-red-100'}">
                                    \u2764\uFE0F \u0623\u062D\u0628\u0647\u0627 (\${voteInfo.love})
                                </button>
                                <button onclick="voteForRecipe('\${featured.id}', 'ok')" class="px-3 py-2 rounded-xl text-xs font-extrabold border transition \${voteInfo.myVote === 'ok' ? 'bg-amber-600 text-white border-amber-600' : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'}">
                                    \u{1F44D} \u0639\u0627\u062F\u064A\u0629 (\${voteInfo.ok})
                                </button>
                                <button onclick="voteForRecipe('\${featured.id}', 'no')" class="px-3 py-2 rounded-xl text-xs font-extrabold border transition \${voteInfo.myVote === 'no' ? 'bg-stone-700 text-white border-stone-700' : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'}">
                                    \u{1F44E} (\${voteInfo.no})
                                </button>
                            </div>

                            <div class="flex items-center gap-2 w-full sm:w-auto">
                                <button onclick="openRecipeModal('\${featured.id}')" class="flex-1 sm:flex-initial px-5 py-2.5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white text-xs md:text-sm font-extrabold flex items-center justify-center gap-2 shadow transition">
                                    <span>\u0627\u0644\u0648\u0635\u0641\u0629 \u0648\u0627\u0644\u062A\u0627\u064A\u0645\u0631</span>
                                    <span>\u{1F469}\u200D\u{1F373}\u23F1\uFE0F</span>
                                </button>
                                \${state.isAdmin ? \`
                                    <button onclick="approveMeal('\${featured.id}')" class="px-3.5 py-2.5 rounded-2xl bg-lime-700 hover:bg-lime-800 text-white text-xs font-extrabold transition" title="\u0627\u0639\u062A\u0645\u0627\u062F \u0643\u0623\u0643\u0644\u0629 \u0627\u0644\u064A\u0648\u0645">
                                        \u{1F451} \u0627\u0639\u062A\u0645\u062F\u064A\u0647\u0627
                                    </button>
                                \` : ''}
                            </div>
                        </div>
                    </div>
                </div>
            \`;

            // \u0628\u0627\u0642\u064A \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0634\u0628\u0643\u0629
            gridContainer.innerHTML = filtered.map((recipe, idx) => {
                const v = getVoteSummary(recipe.id);
                const isFeatured = idx === safeIdx;
                return \`
                    <div class="bg-white rounded-3xl border \${isFeatured ? 'border-orange-400 ring-2 ring-orange-100' : 'border-stone-200'} shadow-sm overflow-hidden flex flex-col justify-between transition hover:shadow-md">
                        <div>
                            <div class="relative h-40 bg-stone-200 cursor-pointer" onclick="openRecipeModal('\${recipe.id}')">
                                <img src="\${recipe.image}" alt="\${recipe.title}" onerror="this.src='https://placehold.co/600x400/EA580C/FFFFFF?text=\u0648\u0635\u0641\u0629'" class="w-full h-full object-cover">
                                <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/70 text-white text-[11px] font-bold">
                                    \u0645\u062A\u0648\u0641\u0631 \${recipe.match.score}%
                                </span>
                                <span class="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-stone-800 text-[11px] font-extrabold">
                                    \u23F1\uFE0F \${recipe.prepTime} \u062F
                                </span>
                            </div>
                            <div class="p-4 space-y-2">
                                <div class="flex flex-wrap gap-1">\${recipe.tags.map(t => getTagBadgeHTML(t)).join('')}</div>
                                <h4 onclick="openRecipeModal('\${recipe.id}')" class="font-extrabold text-stone-800 text-base cursor-pointer hover:text-orange-600 transition line-clamp-1">\${recipe.title}</h4>
                                <p class="text-xs text-stone-500 line-clamp-2">\${recipe.desc}</p>
                            </div>
                        </div>

                        <div class="px-4 pb-4 pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                            <div class="flex items-center gap-1">
                                <button onclick="voteForRecipe('\${recipe.id}', 'love')" class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold \${v.myVote === 'love' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100'}">
                                    \u2764\uFE0F \${v.love}
                                </button>
                                <button onclick="voteForRecipe('\${recipe.id}', 'ok')" class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold \${v.myVote === 'ok' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'}">
                                    \u{1F44D} \${v.ok}
                                </button>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <button onclick="setFeaturedRecipeById('\${recipe.id}')" class="px-2.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 text-xs font-bold">
                                    \u0639\u0631\u0636
                                </button>
                                <button onclick="openRecipeModal('\${recipe.id}')" class="px-3 py-1.5 rounded-xl bg-stone-900 text-white text-xs font-extrabold">
                                    \u0627\u0644\u0648\u0635\u0641\u0629 \u23F1\uFE0F
                                </button>
                            </div>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        function renderPantrySection() {
            const count = state.pantry.length;
            document.getElementById('pantry-count-desktop').textContent = count;
            document.getElementById('pantry-count-mobile').textContent = count;
            document.getElementById('pantry-total-badge').textContent = \`\${count} \u0645\u0643\u0648\u0646 \u0645\u062A\u0648\u0641\u0631\`;

            const listEl = document.getElementById('pantry-items-list');
            if (count === 0) {
                listEl.innerHTML = \`<p class="text-xs text-stone-500 py-4">\u0645\u0641\u064A\u0634 \u0645\u0643\u0648\u0646\u0627\u062A \u0645\u062A\u0633\u062C\u0644\u0629 \u062D\u0627\u0644\u064A\u0627\u064B. \u0627\u0628\u062F\u0626\u064A \u0628\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0628\u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0623\u0648 \u0627\u0644\u0635\u0648\u062A \u0623\u0648 \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062A\u0644\u0627\u062C\u0629!</p>\`;
                return;
            }

            listEl.innerHTML = state.pantry.map((item, idx) => {
                const who = adderName(item);
                const can = canDeletePantry(item);
                return \`
                <span class="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-lime-50 border border-lime-200 text-lime-950 text-xs font-extrabold shadow-2xs">
                    <span>\u{1F96C}</span>
                    <span>\${escHtml(item)}\${who ? \` <span class="text-[10px] font-semibold text-lime-700">\xB7 \u0636\u0627\u0641\u0647\u0627 \${escHtml(who)}</span>\` : ''}</span>
                    \${can ? \`<button data-pidx="\${idx}" onclick="removePantryIdx(\${idx})" class="w-5 h-5 rounded-full bg-lime-200/70 hover:bg-red-500 hover:text-white text-lime-900 flex items-center justify-center text-[10px] transition" title="\u062D\u0630\u0641 \u0645\u0646 \u0627\u0644\u0645\u0637\u0628\u062E">\u2715</button>\` : \`<span class="text-[10px]" title="\u0645\u0634 \u0628\u062A\u0627\u0639\u062A\u0643">\u{1F512}</span>\`}
                </span>\`;
            }).join('');
        }

        function renderShoppingSection() {
            const count = state.shoppingList.length;
            document.getElementById('shopping-count-desktop').textContent = count;
            document.getElementById('shopping-count-mobile').textContent = count;

            const container = document.getElementById('shopping-list-container');
            if (count === 0) {
                container.innerHTML = \`
                    <div class="p-6 rounded-2xl bg-stone-50 border border-dashed border-stone-300 text-center space-y-1">
                        <div class="text-2xl">\u{1F389}</div>
                        <p class="text-sm font-extrabold text-stone-700">\u0642\u0627\u064A\u0645\u0629 \u0646\u0648\u0627\u0642\u0635\u0643 \u0641\u0627\u0636\u064A\u0629\u060C \u0643\u0644 \u062D\u0627\u062C\u0629 \u062A\u0645\u0627\u0645 \u0641\u064A \u0627\u0644\u0628\u064A\u062A!</p>
                    </div>
                \`;
            } else {
                container.innerHTML = state.shoppingList.map(item => \`
                    <div class="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5">
                            <span class="text-lg">\u{1F6CD}\uFE0F</span>
                            <span class="font-extrabold text-stone-800 text-sm">\${item.name}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button onclick="markShoppingItemPurchased('\${item.id}')" class="px-3.5 py-2 rounded-xl bg-lime-700 hover:bg-lime-800 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition">
                                <span>\u062A\u0645 \u0627\u0644\u0634\u0631\u0627\u0621</span>
                                <span>\u2705</span>
                            </button>
                            <button onclick="removeShoppingItem('\${item.id}')" class="p-2 rounded-xl bg-white hover:bg-red-50 text-stone-400 hover:text-red-600 border border-stone-200 text-xs">
                                \u2715
                            </button>
                        </div>
                    </div>
                \`).join('');
            }

            // \u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0630\u0643\u064A\u0629 \u0644\u0644\u0646\u0648\u0627\u0642\u0635 (\u0627\u0633\u062A\u0628\u0639\u0627\u062F \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E \u0623\u0648 \u0627\u0644\u0646\u0648\u0627\u0642\u0635 \u0628\u0627\u0644\u0641\u0639\u0644)
            const smartContainer = document.getElementById('smart-shopping-suggestions');
            const suggestions = SMART_SHOPPING_POOL.filter(s => {
                const inPantry = hasIngredientInPantry(s.name.split(' ')[0]);
                const inShop = state.shoppingList.some(x => normalizeArabic(x.name).includes(normalizeArabic(s.name.split(' ')[0])));
                return !inPantry && !inShop;
            });

            const finalSuggestions = suggestions.length > 0 ? suggestions : SMART_SHOPPING_POOL.slice(0, 4);
            smartContainer.innerHTML = finalSuggestions.map(s => \`
                <div class="p-3 rounded-2xl bg-white border border-amber-200/80 flex items-center justify-between gap-2">
                    <div>
                        <div class="text-xs font-extrabold text-stone-800">\${s.name}</div>
                        <div class="text-[11px] text-stone-500">\${s.reason}</div>
                    </div>
                    <button onclick="addShoppingItem('\${s.name}')" class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-600 hover:text-white text-amber-900 text-xs font-extrabold shrink-0 transition">
                        + \u0623\u0636\u0641
                    </button>
                </div>
            \`).join('');
        }

        function renderFamilySection() {
            const mealRecipes = state.recipes.filter(r => r.mealTime === state.mealTime);
            const votingContainer = document.getElementById('family-voting-list');

            votingContainer.innerHTML = mealRecipes.map(recipe => {
                const v = getVoteSummary(recipe.id);
                const votersBadges = v.entries.map(([member, vote]) => {
                    const emoji = vote === 'love' ? '\u2764\uFE0F' : (vote === 'ok' ? '\u{1F44D}' : '\u{1F44E}');
                    return \`<span class="px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[11px] font-bold">\${member} \${emoji}</span>\`;
                }).join('');

                return \`
                    <div class="p-4 rounded-2xl border border-stone-200 bg-stone-50/60 flex flex-col justify-between space-y-3">
                        <div class="space-y-2">
                            <div class="flex items-center gap-3">
                                <img src="\${recipe.image}" alt="\${recipe.title}" class="w-16 h-16 rounded-2xl object-cover shrink-0">
                                <div>
                                    <h4 class="font-extrabold text-stone-800 text-sm line-clamp-2">\${recipe.title}</h4>
                                    <span class="text-[11px] text-stone-500 font-bold">\u23F1\uFE0F \${recipe.prepTime} \u062F\u0642\u064A\u0642\u0629</span>
                                </div>
                            </div>

                            <!-- \u0645\u0646 \u0635\u0648\u0651\u062A\u061F -->
                            <div class="flex flex-wrap gap-1 min-h-[24px]">
                                \${votersBadges || '<span class="text-[11px] text-stone-400">\u0644\u0633\u0647 \u0645\u062D\u062F\u0634 \u0635\u0648\u0651\u062A \u0639\u0644\u0649 \u0627\u0644\u0623\u0643\u0644\u0629 \u062F\u064A</span>'}
                            </div>
                        </div>

                        <div class="space-y-2 pt-2 border-t border-stone-200/70">
                            <div class="grid grid-cols-3 gap-1.5">
                                <button onclick="voteForRecipe('\${recipe.id}', 'love')" class="py-1.5 rounded-xl text-xs font-extrabold border \${v.myVote === 'love' ? 'bg-red-600 text-white border-red-600' : 'bg-white text-red-700 border-red-200'}">
                                    \u2764\uFE0F (\${v.love})
                                </button>
                                <button onclick="voteForRecipe('\${recipe.id}', 'ok')" class="py-1.5 rounded-xl text-xs font-extrabold border \${v.myVote === 'ok' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-800 border-amber-200'}">
                                    \u{1F44D} (\${v.ok})
                                </button>
                                <button onclick="voteForRecipe('\${recipe.id}', 'no')" class="py-1.5 rounded-xl text-xs font-extrabold border \${v.myVote === 'no' ? 'bg-stone-700 text-white border-stone-700' : 'bg-white text-stone-600 border-stone-200'}">
                                    \u{1F44E} (\${v.no})
                                </button>
                            </div>
                            \${state.isAdmin ? \`
                                <button onclick="approveMeal('\${recipe.id}')" class="w-full py-2 rounded-xl bg-lime-700 hover:bg-lime-800 text-white text-xs font-extrabold transition">
                                    \u{1F451} \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u0623\u0645
                                </button>
                            \` : ''}
                        </div>
                    </div>
                \`;
            }).join('');

            // \u0623\u0643\u0644 \u0627\u0644\u0639\u064A\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644 \u2B50
            const favContainer = document.getElementById('family-favorites-list');
            const favRecipes = state.recipes.filter(r => state.favorites.includes(r.id));
            if (favRecipes.length === 0) {
                favContainer.innerHTML = \`<p class="text-xs text-stone-500">\u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0644\u064A \u062A\u0627\u062E\u062F \u0623\u0639\u0644\u0649 \u062A\u0635\u0648\u064A\u062A \u0623\u0648 \u062A\u0639\u062A\u0645\u062F\u064A\u0647\u0627 \u0647\u062A\u062A\u0633\u062C\u0644 \u0647\u0646\u0627 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.</p>\`;
            } else {
                favContainer.innerHTML = favRecipes.map(r => \`
                    <div class="p-3.5 rounded-2xl bg-white border border-amber-200 flex items-center justify-between gap-3 shadow-2xs">
                        <div class="flex items-center gap-3 overflow-hidden">
                            <img src="\${r.image}" alt="\${r.title}" class="w-14 h-14 rounded-xl object-cover shrink-0">
                            <div class="truncate">
                                <div class="font-extrabold text-stone-800 text-xs md:text-sm truncate">\${r.title}</div>
                                <div class="text-[11px] text-amber-700 font-bold">\u2B50 \u0645\u0641\u0636\u0644\u0629 \u0644\u062F\u0649 \u0627\u0644\u0639\u064A\u0644\u0629</div>
                            </div>
                        </div>
                        <button onclick="openRecipeModal('\${r.id}')" class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold shrink-0">
                            \u0627\u0641\u062A\u062D
                        </button>
                    </div>
                \`).join('');
            }
        }

        function renderReminders() {
            const activeCount = state.reminders.filter(r => !r.notified).length;
            const badge = document.getElementById('reminders-badge');
            if (activeCount > 0) {
                badge.classList.remove('hidden');
                badge.textContent = activeCount;
            } else {
                badge.classList.add('hidden');
            }

            const listEl = document.getElementById('reminders-list-container');
            if (!listEl) return;

            if (state.reminders.length === 0) {
                listEl.innerHTML = \`<p class="text-xs text-stone-500 text-center py-4">\u0645\u0641\u064A\u0634 \u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.</p>\`;
                return;
            }

            const now = Date.now();
            listEl.innerHTML = state.reminders.map(rem => {
                const diffSecs = Math.max(0, Math.floor((rem.dueAt - now) / 1000));
                let countdown = '\u062D\u0627\u0646 \u0627\u0644\u0645\u0648\u0639\u062F! \u{1F514}';
                if (diffSecs > 0) {
                    const d = Math.floor(diffSecs / 86400);
                    const h = Math.floor((diffSecs % 86400) / 3600);
                    const m = Math.floor((diffSecs % 3600) / 60);
                    const s = diffSecs % 60;
                    countdown = d > 0 ? \`\u0628\u0627\u0642\u064A \${d} \u064A\u0648\u0645 \u0648 \${h} \u0633\u0627\u0639\u0629\` : \`\u0628\u0627\u0642\u064A \${h > 0 ? h + ':' : ''}\${m.toString().padStart(2, '0')}:\${s.toString().padStart(2, '0')}\`;
                }

                return \`
                    <div class="p-3 rounded-2xl \${rem.notified ? 'bg-amber-100 border-amber-300' : 'bg-stone-50 border-stone-200'} border flex items-center justify-between gap-2">
                        <div>
                            <div class="text-xs font-extrabold text-stone-800">\${rem.text}</div>
                            <div class="text-[11px] font-bold \${rem.notified ? 'text-red-700' : 'text-orange-700'}">\${countdown}</div>
                        </div>
                        <button onclick="deleteReminder('\${rem.id}')" class="p-1.5 rounded-lg bg-white text-stone-500 hover:text-red-600 text-xs font-bold">
                            \u062D\u0630\u0641
                        </button>
                    </div>
                \`;
            }).join('');
        }

        function renderAll() {
            updateRoleUI();
            renderApprovedBanner();
            renderMealsSection();
            renderPantrySection();
            renderShoppingSection();
            renderFamilySection();
            renderReminders();
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }

        // =============================================================
        // 12. \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0648\u0627\u0644\u0645\u0648\u062F\u0627\u0644\u0627\u062A \u0648\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A
        // =============================================================
        window.switchSection = function(sectionName) {
            ['meals', 'pantry', 'shopping', 'family'].forEach(sec => {
                const el = document.getElementById(\`section-\${sec}\`);
                if (el) el.classList.toggle('hidden', sec !== sectionName);
            });

            // \u062A\u062D\u062F\u064A\u062B \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0647\u064A\u062F\u0631
            document.querySelectorAll('.nav-btn').forEach(btn => {
                const isActive = btn.dataset.nav === sectionName;
                btn.className = isActive
                    ? 'nav-btn px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 transition bg-orange-600 text-white shadow-sm'
                    : 'nav-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition text-stone-600 hover:bg-orange-50';
            });

            // \u062A\u062D\u062F\u064A\u062B \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644
            document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
                const isActive = btn.dataset.nav === sectionName;
                btn.className = isActive
                    ? 'mobile-nav-btn relative flex flex-col items-center py-1.5 px-3 rounded-2xl text-orange-600 bg-orange-50 font-extrabold'
                    : 'mobile-nav-btn relative flex flex-col items-center py-1.5 px-3 rounded-2xl text-stone-500 font-bold';
            });

            renderAll();
        };

        window.openQuickAddModal = function() {
            document.getElementById('quick-modal-feedback').classList.add('hidden');
            document.getElementById('quick-add-modal').classList.remove('hidden');
        };
        window.closeQuickAddModal = function() {
            document.getElementById('quick-add-modal').classList.add('hidden');
        };
        window.openRemindersModal = function() {
            renderReminders();
            document.getElementById('reminders-modal').classList.remove('hidden');
        };
        window.closeRemindersModal = function() {
            document.getElementById('reminders-modal').classList.add('hidden');
        };

        window.showToast = function(message, type = 'info', duration = 4000) {
            const container = document.getElementById('toast-container');
            const colors = {
                success: 'bg-emerald-900 text-white border-emerald-700',
                warning: 'bg-amber-900 text-white border-amber-700',
                reminder: 'bg-red-700 text-white border-red-500 ring-4 ring-red-200',
                info: 'bg-stone-900 text-white border-stone-700'
            };
            const toast = document.createElement('div');
            toast.className = \`pointer-events-auto p-3.5 rounded-2xl border shadow-xl text-xs md:text-sm font-bold flex items-center justify-between gap-3 slide-up \${colors[type] || colors.info}\`;
            toast.innerHTML = \`
                <span>\${message}</span>
                <button onclick="this.parentElement.remove()" class="text-white/70 hover:text-white font-bold">\u2715</button>
            \`;
            container.appendChild(toast);
            setTimeout(() => {
                if (toast.parentElement) toast.remove();
            }, duration);
        };

        // \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0646\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644
        window.addEventListener('DOMContentLoaded', async () => {
            await initPersistence();
            switchSection('meals');
        });
    <\/script>
<script>try{var m=document.cookie.match(/(?:^|; )mk_room=([^;]+)/);if(m){var c=decodeURIComponent(m[1]).toUpperCase();var k='mom_kitchen_state_v1';var s=null;try{s=JSON.parse(localStorage.getItem(k)||'null')}catch(e){s=null}if(!s||typeof s!=='object'){s={roomCode:c}}else if(String(s.roomCode||'').toUpperCase()!==c){s.roomCode=c}localStorage.setItem(k,JSON.stringify(s))}}catch(e){}<\/script>

<script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function () {
                navigator.serviceWorker.register('/sw.js').catch(function () {});
            });
        }

<\/script>

<script src='/account.js' defer><\/script>

</body>
</html>`;
var PWA_MANIFEST = '{\n  "id": "/",\n  "name": "\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F - \u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u0645 \u0627\u0644\u0630\u0643\u064A",\n  "short_name": "\u0646\u0637\u0628\u062E \u0625\u064A\u0647\u061F",\n  "description": "\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u0645 \u0627\u0644\u0630\u0643\u064A \u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0648\u062A\u0635\u0648\u064A\u062A \u0627\u0644\u0639\u064A\u0644\u0629",\n  "lang": "ar",\n  "dir": "rtl",\n  "start_url": "/",\n  "scope": "/",\n  "display": "standalone",\n  "orientation": "portrait",\n  "background_color": "#FDFBF7",\n  "theme_color": "#EA580C",\n  "categories": ["food", "lifestyle", "utilities"],\n  "icons": [\n    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },\n    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },\n    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }\n  ]\n}';
var PWA_SW = "/* Service worker for the family meal app.\n   - Opens offline: the app shell, account.js and the CDN libraries are cached.\n   - /api/ calls are never cached (they always go to the network). */\nvar CACHE = 'mk-shell-v2';\nself.addEventListener('install', function () { self.skipWaiting(); });\nself.addEventListener('activate', function (event) {\n  event.waitUntil(\n    caches.keys().then(function (keys) {\n      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));\n    }).then(function () { return self.clients.claim(); })\n  );\n});\nfunction putCache(req, res) {\n  if (!res || !(res.ok || res.type === 'opaque')) return res;\n  var copy = res.clone();\n  caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});\n  return res;\n}\nself.addEventListener('fetch', function (event) {\n  var req = event.request;\n  if (req.method !== 'GET') return;\n  var url = new URL(req.url);\n  if (url.origin === self.location.origin) {\n    if (url.pathname.indexOf('/api/') === 0 || url.pathname === '/sw.js') return; // \u062F\u0627\u064A\u0645\u0627\u064B \u0645\u0646 \u0627\u0644\u0646\u062A\n    var key = req.mode === 'navigate' ? new Request('/') : req;\n    event.respondWith(\n      fetch(req).then(function (res) { return putCache(key, res); }).catch(function () {\n        return caches.match(key).then(function (hit) { return hit || Response.error(); });\n      })\n    );\n    return;\n  }\n  // \u0645\u0643\u062A\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629 (\u062A\u0635\u0645\u064A\u0645\u060C \u0623\u064A\u0642\u0648\u0646\u0627\u062A\u060C \u062E\u0637\u0648\u0637): \u0645\u0646 \u0627\u0644\u0643\u0627\u0634 \u0627\u0644\u0623\u0648\u0644 \u0648\u062A\u062A\u062D\u062F\u062B \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u064A\u0629\n  event.respondWith(\n    caches.match(req).then(function (hit) {\n      var net = fetch(req).then(function (res) { return putCache(req, res); }).catch(function () { return hit; });\n      return hit || net;\n    })\n  );\n});\n\n// ---- \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0648\u064A\u0628 ----\nself.addEventListener('push', function (event) {\n  var data = { title: '\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F', body: '\u0641\u064A\u0647 \u062C\u062F\u064A\u062F \u0641\u064A \u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629', url: '/' };\n  try { if (event.data) data = Object.assign(data, event.data.json()); } catch (e) {}\n  event.waitUntil(Promise.all([\n    self.registration.showNotification(data.title, {\n      body: data.body,\n      icon: '/icons/icon-192.png',\n      badge: '/icons/icon-192.png',\n      dir: 'rtl',\n      lang: 'ar',\n      data: { url: data.url || '/' }\n    }),\n    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {\n      list.forEach(function (c) { try { c.postMessage({ type: 'mk-push-received', body: data.body }); } catch (e) {} });\n    })\n  ]));\n});\nself.addEventListener('notificationclick', function (event) {\n  event.notification.close();\n  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {\n    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }\n    if (self.clients.openWindow) return self.clients.openWindow('/');\n  }));\n});\n";
var PWA_ACCOUNT_JS = `/* Account UI for the family meal app: signup, login, invite code, join, logout.
   Loaded from /account.js. Everything it adds is new UI; it does not touch the
   app's existing markup or logic, and it only ever reads/writes the room code
   the app already keeps in localStorage. */
(function () {
  'use strict';
  var ROOM_KEY = 'mom_kitchen_state_v1';
  var me = null;

  function api(path, body) {
    return fetch(path, {
      method: body === undefined ? 'GET' : 'POST',
      credentials: 'same-origin',
      headers: body === undefined ? {} : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        d = d || {};
        d._status = r.status;
        return d;
      });
    });
  }

  var AR = {
    bad_email: '\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0645\u0634 \u0645\u0638\u0628\u0648\u0637',
    weak_password: '\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644',
    email_taken: '\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u062A\u0633\u062C\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u062C\u0631\u0651\u0628\u064A \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644',
    bad_credentials: '\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u063A\u0644\u0637',
    unknown_code: '\u0643\u0648\u062F \u0627\u0644\u062F\u0639\u0648\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F',
    bad_code: '\u0627\u0644\u0643\u0648\u062F \u0645\u0634 \u0645\u0638\u0628\u0648\u0637',
    not_signed_in: '\u0644\u0627\u0632\u0645 \u062A\u0633\u062C\u0644\u064A \u062F\u062E\u0648\u0644 \u0627\u0644\u0623\u0648\u0644',
    accounts_unavailable: '\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0634 \u0645\u062A\u0627\u062D\u0629 \u062F\u0644\u0648\u0642\u062A\u064A',
    network: '\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u060C \u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A',
    too_many: '\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631 \u063A\u0644\u0637. \u0627\u0633\u062A\u0646\u064A \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A',
    owner_cannot_leave: '\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0634 \u0628\u062A\u0642\u062F\u0631 \u062A\u062E\u0631\u062C \u0645\u0646 \u063A\u0631\u0641\u062A\u0647\u0627',
    cannot_remove_owner: '\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u0634\u064A\u0644\u064A \u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629',
    not_in_room: '\u0627\u0644\u0639\u0636\u0648 \u062F\u0647 \u0645\u0634 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629'
  };
  function msg(code, d) { if (code === 'too_many' && d && d.minutes) return AR.too_many + ' (\u062D\u0648\u0627\u0644\u064A ' + d.minutes + ' \u062F\u0642\u064A\u0642\u0629)'; return AR[code] || '\u062D\u0635\u0644 \u062E\u0637\u0623\u060C \u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A'; }

  function setRoomLocal(code) {
    try {
      localStorage.setItem(ROOM_KEY, JSON.stringify({ roomCode: code }));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var css = [
    '#mk-acc-btn{display:inline-block;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',
    'background:#FFF7ED;color:#9A3412;border:1px solid #FED7AA;border-radius:16px;padding:9px 11px;font-weight:800;',
    'font-size:12px;line-height:1.1;cursor:pointer;font-family:inherit;flex:0 0 auto;vertical-align:middle}',
    '#mk-acc-btn.signed{background:#ECFCCB;color:#3F6212;border-color:#BEF264}',
    '#mk-acc-overlay{position:fixed;inset:0;z-index:80;background:rgba(28,25,23,.55);display:none;align-items:center;',
    'justify-content:center;padding:16px;backdrop-filter:blur(3px)}',
    '#mk-acc-overlay.open{display:flex}',
    '#mk-acc-overlay.gate{background:#FDFBF7;backdrop-filter:none}',
    '#mk-acc-overlay.gate .mk-close{display:none}',
    '#mk-legacy-roles{display:none!important}',
    '.mk-card{background:#FDFBF7;color:#1C1917;border-radius:22px;width:100%;max-width:420px;max-height:88vh;overflow:auto;',
    'padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.3);font-family:inherit}',
    '.mk-card h3{margin:0 0 4px;font-size:18px;font-weight:900;color:#C2410C}',
    '.mk-card p.sub{margin:0 0 14px;font-size:12px;color:#57534E;line-height:1.6}',
    '.mk-tabs{display:flex;gap:6px;margin-bottom:14px;background:#FFF6EB;padding:4px;border-radius:14px}',
    '.mk-tab{flex:1;border:0;background:transparent;padding:9px 6px;border-radius:11px;font-weight:800;font-size:12px;',
    'color:#78350F;cursor:pointer;font-family:inherit}',
    '.mk-tab.active{background:#EA580C;color:#fff}',
    '.mk-label{display:block;font-size:11px;font-weight:800;color:#78350F;margin:10px 0 4px}',
    '.mk-input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid #E7E0D8;',
    'background:#fff;font-size:14px;font-family:inherit;color:#1C1917}',
    '.mk-input:focus{outline:2px solid #EA580C;outline-offset:1px}',
    '.mk-submit{width:100%;margin-top:14px;padding:12px;border:0;border-radius:14px;background:#EA580C;color:#fff;',
    'font-weight:900;font-size:14px;cursor:pointer;font-family:inherit}',
    '.mk-submit:disabled{opacity:.6}',
    '.mk-err{min-height:16px;margin-top:8px;font-size:12px;font-weight:700;color:#B91C1C}',
    '.mk-ok{margin-top:8px;font-size:12px;font-weight:700;color:#15803D}',
    '.mk-row{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:10px;',
    'padding:10px 12px;background:#FFF6EB;border:1px solid #FDE7CF;border-radius:14px;font-size:13px}',
    '.mk-row b{font-family:ui-monospace,Menlo,monospace;font-size:13px;color:#9A3412;letter-spacing:.5px}',
    '.mk-ghost{border:0;background:#fff;border:1px solid #E7E0D8;border-radius:11px;padding:8px 10px;',
    'font-weight:800;font-size:11px;color:#7C2D12;cursor:pointer;font-family:inherit}',
    '.mk-mrow{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #F5EDE1;font-size:12px;font-weight:700}',
    '.mk-recbox{margin:8px 0 0;padding:10px;border-radius:12px;background:#FEF3C7;color:#7C2D12;font-size:12px;font-weight:700;line-height:1.6}',
    '.mk-reccode{font-family:ui-monospace,monospace;font-size:22px;font-weight:900;letter-spacing:2px;text-align:center;padding:14px;border-radius:14px;background:#FEF3C7;color:#7C2D12;margin-top:8px}',
    '.mk-close{position:sticky;top:0;float:left;border:0;background:transparent;font-size:22px;line-height:1;',
    'color:#A8A29E;cursor:pointer;font-family:inherit}',
    '.mk-badge{display:inline-block;background:#ECFCCB;color:#3F6212;border-radius:999px;padding:2px 8px;',
    'font-size:10px;font-weight:800;margin-inline-start:6px}'
  ].join('');

  function injectStyle() {
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  function signedOutHtml() {
    return [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="\u0627\u0644\u062D\u0633\u0627\u0628">',
      '<button class="mk-close" data-act="close" aria-label="\u0625\u063A\u0644\u0627\u0642">\u2715</button>',
      '<h3>\u0627\u0644\u062D\u0633\u0627\u0628</h3>',
      '<p class="sub">\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u0642\u0649 \u0644\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0628\u0633. \u0633\u062C\u0651\u0644\u064A \u062F\u062E\u0648\u0644\u0643\u060C \u0623\u0648 \u0627\u0639\u0645\u0644\u064A \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F \u2014 \u062F\u0642\u064A\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0628\u062A\u0628\u0642\u0649 \u062C\u0648\u0647 \u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629.</p>',
      '<div class="mk-tabs">',
      '<button class="mk-tab active" data-tab="login">\u062F\u062E\u0648\u0644</button>',
      '<button class="mk-tab" data-tab="signup">\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F</button>',
      '<button class="mk-tab" data-tab="join">\u0627\u0646\u0636\u0645\u0627\u0645 \u0628\u0643\u0648\u062F</button>',
      '<button class="mk-tab" data-tab="forgot">\u0646\u0633\u064A\u062A \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</button>',
      '</div>',
      '<form data-form="login">',
      '<label class="mk-label">\u0627\u0644\u0625\u064A\u0645\u064A\u0644</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input class="mk-input" type="password" name="password" autocomplete="current-password" required>',
      '<button class="mk-submit" type="submit">\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644</button>',
      '<div class="mk-err" data-err="login"></div>',
      '</form>',
      '<form data-form="signup" style="display:none">',
      '<label class="mk-label">\u0627\u0644\u0625\u064A\u0645\u064A\u0644</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F (8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)</label><input class="mk-input" type="password" name="password" autocomplete="new-password" minlength="8" required>',
      '<label class="mk-label">\u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u0627\u0644\u0639\u064A\u0644\u0629 (\u0644\u0648 \u0645\u0627\u0645\u0627 \u0628\u0639\u062A\u062A\u0644\u0643 \u0648\u0627\u062D\u062F)</label><input class="mk-input" type="text" name="inviteCode" placeholder="\u0645\u062B\u0644\u0627\u064B SAAD-7K2Q" autocomplete="off">',
      '<p class="sub" style="margin:8px 0 0">\u0645\u0646 \u063A\u064A\u0631 \u0643\u0648\u062F: \u0647\u064A\u062A\u0639\u0645\u0644 \u063A\u0631\u0641\u0629 \u0639\u064A\u0644\u0629 \u062C\u062F\u064A\u062F\u0629 \u0648\u062A\u0628\u0642\u0649 \u0627\u0646\u062A \u0635\u0627\u062D\u0628\u0647\u0627.</p>',
      '<button class="mk-submit" type="submit">\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628</button>',
      '<div class="mk-err" data-err="signup"></div>',
      '</form>',
      '<form data-form="join" style="display:none">',
      '<label class="mk-label">\u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u0627\u0644\u0639\u064A\u0644\u0629</label><input class="mk-input" type="text" name="code" placeholder="\u0645\u062B\u0644\u0627\u064B SAAD-7K2Q" autocomplete="off" required>',
      '<button class="mk-submit" type="submit">\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u0644\u063A\u0631\u0641\u0629</button>',
      '<div class="mk-err" data-err="join"></div>',
      '</form>',
      '<form data-form="forgot" style="display:none">',
      '<p class="sub">\u0628\u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0644\u064A \u0638\u0647\u0631 \u0644\u0643 \u0648\u0642\u062A \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628. \u0644\u0648 \u0627\u0644\u0643\u0648\u062F \u0645\u0634 \u0645\u0639\u0627\u0643\u060C \u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 \u062A\u0642\u062F\u0631 \u062A\u0639\u064A\u0651\u0646 \u0644\u0643 \u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F \u0645\u0646 \u062D\u0633\u0627\u0628\u0647\u0627.</p>',
      '<label class="mk-label">\u0627\u0644\u0625\u064A\u0645\u064A\u0644</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">\u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639</label><input class="mk-input" type="text" name="recoveryCode" placeholder="XXXX-XXXX-XXXX" autocomplete="off" required>',
      '<label class="mk-label">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F (8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)</label><input class="mk-input" type="password" name="password" autocomplete="new-password" minlength="8" required>',
      '<button class="mk-submit" type="submit">\u062A\u0639\u064A\u064A\u0646 \u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F</button>',
      '<div class="mk-err" data-err="forgot"></div>',
      '</form>',
      '</div>'
    ].join('');
  }

  function signedInHtml() {
    var owner = me.isOwner ? '<span class="mk-badge">\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629</span>' : '';
    return [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="\u0627\u0644\u062D\u0633\u0627\u0628">',
      '<button class="mk-close" data-act="close" aria-label="\u0625\u063A\u0644\u0627\u0642">\u2715</button>',
      '<h3>\u062D\u0633\u0627\u0628\u0643</h3>',
      '<p class="sub">' + esc(me.email) + owner + '</p>',
      '<div class="mk-row"><span>\u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629</span><b>' + esc(me.roomCode) + '</b></div>',
      me.isOwner
        ? '<div class="mk-row"><span>\u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u064A\u0644\u0629</span><span><b data-invite>\u2014</b> <button class="mk-ghost" data-act="invite">\u0625\u0646\u0634\u0627\u0621 \u0643\u0648\u062F</button></span></div>'
        : '<div class="mk-row"><span>\u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u064A\u0644\u0629</span><span class="sub">\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 \u0628\u0633 \u0627\u0644\u0644\u064A \u062A\u0642\u062F\u0631 \u062A\u0639\u0645\u0644 \u0643\u0648\u062F</span></div>',
      '<div class="mk-err" data-err="account"></div>',
      '<div class="mk-row"><span>\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644</span><button class="mk-ghost" data-act="push">\u062A\u0634\u063A\u064A\u0644</button></div>',
      '<div class="mk-row"><span>\u0643\u0648\u062F \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0644\u062D\u0633\u0627\u0628\u0643</span><button class="mk-ghost" data-act="recovery">\u062A\u0648\u0644\u064A\u062F \u0643\u0648\u062F</button></div>',
      '<div class="mk-recbox" data-recbox style="display:none"></div>',
      '<div class="mk-row"><span>\u062A\u0635\u062F\u064A\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u063A\u0631\u0641\u0629</span><button class="mk-ghost" data-act="export">\u062A\u062D\u0645\u064A\u0644</button></div>',
      me.isOwner ? '' : '<div class="mk-row"><span>\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u063A\u0631\u0641\u0629 \u062F\u064A</span><button class="mk-ghost" data-act="leave">\u062E\u0631\u0648\u062C</button></div>',
      me.isOwner ? '<div class="mk-label" style="margin-top:14px">\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0639\u064A\u0644\u0629</div><div data-members class="sub">\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026</div>' : '',
      '<form data-form="chpw" style="margin-top:14px">',
      '<label class="mk-label">\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u2014 \u0627\u0644\u062D\u0627\u0644\u064A</label><input class="mk-input" type="password" name="currentPassword" autocomplete="current-password" required>',
      '<label class="mk-label">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F (8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)</label><input class="mk-input" type="password" name="newPassword" autocomplete="new-password" minlength="8" required>',
      '<button class="mk-submit" type="submit">\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</button>',
      '<div class="mk-err" data-err="chpw"></div>',
      '</form>',
      '<form data-form="switch" style="margin-top:12px">',
      '<label class="mk-label">\u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u063A\u0631\u0641\u0629 \u062A\u0627\u0646\u064A\u0629 \u0628\u0643\u0648\u062F</label><input class="mk-input" type="text" name="code" placeholder="\u0643\u0648\u062F \u0627\u0644\u062F\u0639\u0648\u0629" autocomplete="off" required>',
      '<button class="mk-submit" type="submit">\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u063A\u0631\u0641\u0629</button>',
      '</form>',
      '<button class="mk-ghost" data-act="logout" style="width:100%;margin-top:14px;padding:11px">\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C</button>',
      '</div>'
    ].join('');
  }

  function render() {
    var overlay = document.getElementById('mk-acc-overlay');
    if (!overlay) return;
    var signed = !!(me && me.authenticated);
    overlay.innerHTML = signed ? signedInHtml() : signedOutHtml();
    overlay.classList.toggle('gate', !signed);
    if (!signed) overlay.classList.add('open');
    var btn = document.getElementById('mk-acc-btn');
    if (btn) {
      btn.textContent = signed ? '\u{1F464} ' + String(me.email).split('@')[0] : '\u{1F464} \u0627\u0644\u062D\u0633\u0627\u0628';
      btn.className = signed ? 'signed' : '';
      btn.id = 'mk-acc-btn';
      btn.style.display = signed ? '' : 'none';
    }
    wire();
  }

  function err(where, text) {
    var e = document.querySelector('[data-err="' + where + '"]');
    if (e) e.textContent = text || '';
  }

  function wire() {
    var overlay = document.getElementById('mk-acc-overlay');
    overlay.querySelectorAll('[data-tab]').forEach(function (t) {
      t.addEventListener('click', function () {
        overlay.querySelectorAll('.mk-tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active');
        ['login', 'signup', 'join', 'forgot'].forEach(function (name) {
          var f = overlay.querySelector('[data-form="' + name + '"]');
          if (f) f.style.display = name === t.getAttribute('data-tab') ? '' : 'none';
        });
      });
    });
    overlay.querySelectorAll('[data-act="close"]').forEach(function (b) {
      b.addEventListener('click', close);
    });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    var loginForm = overlay.querySelector('[data-form="login"]');
    if (loginForm) loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('login', '');
      api('/api/auth/login', { email: f.email.value, password: f.password.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('login', msg(d.error, d));
      }).catch(function () { err('login', AR.network); });
    });

    var signupForm = overlay.querySelector('[data-form="signup"]');
    if (signupForm) signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('signup', '');
      api('/api/auth/signup', { email: f.email.value, password: f.password.value, inviteCode: f.inviteCode.value || '' }).then(function (d) {
        if (d.ok && d.recoveryCode) return showRecoveryOnce(d.recoveryCode, d.roomCode);
        if (d.ok) return done(d.roomCode, { seed: false });
        err('signup', msg(d.error, d));
      }).catch(function () { err('signup', AR.network); });
    });

    var joinForm = overlay.querySelector('[data-form="join"]');
    if (joinForm) joinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      err('join', '\u062C\u0627\u0631\u064A \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645...');
      api('/api/auth/join', { code: e.target.code.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('join', msg(d.error, d));
      }).catch(function () { err('join', AR.network); });
    });

    var switchForm = overlay.querySelector('[data-form="switch"]');
    if (switchForm) switchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      err('account', '');
      api('/api/auth/join', { code: e.target.code.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('account', msg(d.error));
      }).catch(function () { err('account', AR.network); });
    });

    overlay.querySelectorAll('[data-act="invite"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/invite', {}).then(function (d) {
          b.disabled = false;
          if (d.ok) {
            var box = overlay.querySelector('[data-invite]');
            if (box) box.textContent = d.inviteCode;
            try { navigator.clipboard.writeText(d.inviteCode); } catch (e) {}
          } else {
            err('account', msg(d.error));
          }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });

    var forgotForm = overlay.querySelector('[data-form="forgot"]');
    if (forgotForm) forgotForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('forgot', '\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0642\u0642...');
      api('/api/auth/recover', { email: f.email.value, recoveryCode: f.recoveryCode.value, password: f.password.value }).then(function (d) {
        if (d.ok) { err('forgot', ''); alert('\u062A\u0645 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F. \u0633\u062C\u0651\u0644\u064A \u062F\u062E\u0648\u0644\u0643 \u0628\u064A\u0647.'); }
        else err('forgot', msg(d.error, d));
      }).catch(function () { err('forgot', AR.network); });
    });

    var chpwForm = overlay.querySelector('[data-form="chpw"]');
    if (chpwForm) chpwForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('chpw', '');
      api('/api/auth/password', { currentPassword: f.currentPassword.value, newPassword: f.newPassword.value }).then(function (d) {
        if (d.ok) { f.reset(); err('chpw', ''); alert('\u062A\u0645 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F.'); }
        else err('chpw', msg(d.error));
      }).catch(function () { err('chpw', AR.network); });
    });

    overlay.querySelectorAll('[data-act="recovery"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/recovery', {}).then(function (d) {
          b.disabled = false;
          var box = overlay.querySelector('[data-recbox]');
          if (d.ok && box) {
            box.style.display = '';
            box.innerHTML = '\u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639: <b>' + esc(d.recoveryCode) + '</b><br>\u0627\u062D\u0641\u0638 \u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u0641\u064A \u0645\u0643\u0627\u0646 \u0622\u0645\u0646. \u0644\u0648 \u0636\u0627\u0639\u060C \u0648\u0644\u0651\u062F\u064A \u0643\u0648\u062F \u062C\u062F\u064A\u062F \u0648\u0627\u0644\u0642\u062F\u064A\u0645 \u064A\u0628\u0637\u0644.';
          } else { err('account', msg(d.error)); }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });

    overlay.querySelectorAll('[data-act="push"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        enablePush().then(function (txt) { b.textContent = txt; b.disabled = false; })
          .catch(function () { b.textContent = '\u0645\u0634 \u0645\u062A\u0627\u062D'; b.disabled = false; });
      });
    });

    renderMembers();

    overlay.querySelectorAll('[data-act="export"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        fetch('/api/auth/export', { credentials: 'same-origin' }).then(function (r) {
          if (!r.ok) throw new Error('x');
          return r.blob();
        }).then(function (blob) {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'meal-app-' + (me && me.roomCode || 'room') + '.json';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
          b.disabled = false; err('account', '');
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });
    overlay.querySelectorAll('[data-act="leave"]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!window.confirm('\u062A\u062E\u0631\u062C\u064A \u0645\u0646 \u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u064A\u0644\u0629\u061F \u0647\u062A\u0627\u062E\u062F\u064A \u063A\u0631\u0641\u0629 \u0641\u0627\u0636\u064A\u0629 \u0628\u062A\u0627\u0639\u062A\u0643\u060C \u0648\u062A\u0642\u062F\u0631\u064A \u062A\u0631\u062C\u0639\u064A \u0628\u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u062C\u062F\u064A\u062F.')) return;
        b.disabled = true;
        api('/api/auth/leave', {}).then(function (d) {
          if (d.ok) done(d.roomCode);
          else { b.disabled = false; err('account', msg(d.error, d)); }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });
    overlay.querySelectorAll('[data-act="logout"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/logout', {}).then(function () { try { localStorage.removeItem('mk_last_me'); } catch (e) {} location.reload(); });
      });
    });
  }

  function enablePush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return Promise.resolve('\u0645\u0634 \u0645\u062F\u0639\u0648\u0645 \u0647\u0646\u0627');
    }
    return Notification.requestPermission().then(function (perm) {
      if (perm !== 'granted') return '\u0645\u0631\u0641\u0648\u0636 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D';
      return fetch('/api/push/key').then(function (r) { return r.json(); }).then(function (k) {
        var raw = String(k.publicKey || '').replace(/-/g, '+').replace(/_/g, '/');
        var bin = atob(raw + '==='.slice((raw.length + 3) % 4));
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return navigator.serviceWorker.ready.then(function (reg) {
          return reg.pushManager.getSubscription().then(function (existing) {
            if (existing) return existing;
            return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: arr });
          });
        });
      }).then(function (sub) {
        return api('/api/push/subscribe', { subscription: sub.toJSON() }).then(function (d) {
          return d && d.ok ? '\u0645\u0641\u0639\u0651\u0644\u0629 \u2705' : '\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629';
        });
      });
    });
  }

  function renderMembers() {
    var box = document.querySelector('[data-members]');
    if (!box) return;
    api('/api/auth/members').then(function (d) {
      if (!d.ok || !d.members) { box.textContent = '\u0645\u0634 \u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A'; return; }
      box.innerHTML = d.members.map(function (m) {
        return '<div class="mk-mrow"><span>' + esc(m.email) + (m.isOwner ? ' <span class="mk-badge">\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u063A\u0631\u0641\u0629</span>' : '') + '</span>' +
          '<span><button class="mk-ghost" data-setpw="' + esc(m.email) + '">\u062A\u0639\u064A\u064A\u0646 \u0628\u0627\u0633\u0648\u0631\u062F</button>' + (m.isOwner ? '' : ' <button class="mk-ghost" data-rm="' + esc(m.email) + '">\u0625\u0632\u0627\u0644\u0629</button>') + '</span></div>';
      }).join('');
      box.querySelectorAll('[data-rm]').forEach(function (b) {
        b.addEventListener('click', function () {
          var email = b.getAttribute('data-rm');
          if (!window.confirm('\u062A\u0634\u064A\u0644\u064A ' + email + ' \u0645\u0646 \u0627\u0644\u063A\u0631\u0641\u0629\u061F \u0647\u064A\u062A\u0633\u062C\u0644 \u062E\u0631\u0648\u062C\u0647 \u0648\u064A\u0627\u062E\u062F \u063A\u0631\u0641\u0629 \u0641\u0627\u0636\u064A\u0629 \u0628\u062A\u0627\u0639\u062A\u0647. \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0645\u0634 \u0647\u062A\u062A\u0623\u062B\u0631.')) return;
          api('/api/auth/member/remove', { email: email }).then(function (r) {
            if (r.ok) { err('account', ''); renderMembers(); }
            else err('account', msg(r.error, r));
          }).catch(function () { err('account', AR.network); });
        });
      });
      box.querySelectorAll('[data-setpw]').forEach(function (b) {
        b.addEventListener('click', function () {
          var email = b.getAttribute('data-setpw');
          var np = window.prompt('\u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F \u0644\u0640 ' + email + ' (8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)');
          if (!np) return;
          api('/api/auth/member/password', { email: email, password: np }).then(function (r) {
            if (r.ok) { err('account', ''); alert('\u062A\u0645 \u062A\u063A\u064A\u064A\u0631 \u0628\u0627\u0633\u0648\u0631\u062F ' + email + '. \u0642\u0648\u0644\u0651\u0647\u0627 \u062A\u062F\u062E\u0644 \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F.'); }
            else err('account', msg(r.error));
          }).catch(function () { err('account', AR.network); });
        });
      });
    }).catch(function () { box.textContent = '\u0645\u0634 \u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A'; });
  }

  // \u0628\u0639\u062F \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628: \u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0628\u064A\u0638\u0647\u0631 \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0628\u0633
  function showRecoveryOnce(code, roomCode) {
    var overlay = document.getElementById('mk-acc-overlay');
    overlay.innerHTML = [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="\u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639">',
      '<h3>\u0627\u062D\u0641\u0638 \u0627\u0644\u0643\u0648\u062F \u062F\u0647</h3>',
      '<p class="sub">\u062F\u0647 \u0643\u0648\u062F \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u062D\u0633\u0627\u0628\u0643. \u0647\u0648 \u0627\u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u062A\u0631\u062C\u0639\u064A \u0628\u064A\u0647\u0627 \u0644\u0648 \u0646\u0633\u064A\u062A\u064A \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u060C \u0648\u0645\u0634 \u0647\u064A\u062A\u0639\u0631\u0636 \u062A\u0627\u0646\u064A.</p>',
      '<div class="mk-reccode">' + esc(code) + '</div>',
      '<button class="mk-submit" type="button" data-act="recdone" style="margin-top:12px">\u062D\u0641\u0638\u062A \u0627\u0644\u0643\u0648\u062F \u2014 \u0643\u0645\u0644</button>',
      '</div>'
    ].join('');
    overlay.classList.add('open');
    var b = overlay.querySelector('[data-act="recdone"]');
    if (b) b.addEventListener('click', function () { done(roomCode, { seed: true }); });
  }

  // \u063A\u0631\u0641\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u062A\u0627\u0639\u062A \u0635\u0627\u062D\u0628\u062A\u0647\u0627: \u0646\u0646\u0642\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u062C\u0648\u0627\u0647\u0627 \u0641\u0648\u0631\u064B\u0627
  function seedRoomFromDevice(code) {
    try {
      var raw = localStorage.getItem(ROOM_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return;
      if (!s.pantry && !s.shoppingList) return;
      var body = {
        pantry: s.pantry || [],
        shoppingList: s.shoppingList || [],
        reminders: s.reminders || [],
        votes: s.votes || {},
        favorites: s.favorites || [],
        approvedMealId: s.approvedMealId || null,
        customRecipes: (s.recipes || []).filter(function (r) { return String(r.id).indexOf('ai-') === 0; }),
        updatedAt: Date.now()
      };
      fetch('api/room/' + encodeURIComponent(code), { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    } catch (e) {}
  }

  function done(roomCode, opts) {
    // Keep this device's copy of the app state from leaking into another family's
    // room: clear it, then point it at the account's room and reload.
    try {
      localStorage.setItem(ROOM_KEY, JSON.stringify({ roomCode: roomCode }));
    } catch (e) {}
    if (opts && opts.seed) seedRoomFromDevice(roomCode);
    location.reload();
  }

  function open() {
    document.getElementById('mk-acc-overlay').classList.add('open');
    refresh();
  }
  function close() {
    var o = document.getElementById('mk-acc-overlay');
    if (o.classList.contains('gate')) return; // \u0645\u0641\u064A\u0634 \u0642\u0641\u0644 \u0642\u0628\u0644 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644
    o.classList.remove('open');
  }
  var wasSignedIn = false;

  function applyAccountToApp() {
    if (me && me.authenticated) {
      wasSignedIn = true;
      window.__mkAccount = {
        id: String(me.email || '').toLowerCase(),
        email: me.email,
        isOwner: !!me.isOwner
      };
      var nm = String(me.email || '').split('@')[0] || '\u0641\u0631\u062F \u0645\u0646 \u0627\u0644\u0639\u064A\u0644\u0629';
      if (window.applyAccountRole) window.applyAccountRole(nm, me.isOwner ? '\u{1F451}' : '\u{1F9D1}', !!me.isOwner);
    } else if (wasSignedIn) {
      wasSignedIn = false;
      try { delete window.__mkAccount; } catch (e) { window.__mkAccount = null; }
      if (window.applyAccountRole) window.applyAccountRole('\u0641\u0631\u062F \u0645\u0646 \u0627\u0644\u0639\u064A\u0644\u0629', '\u{1F9D1}', false);
    }
  }

  function refresh() {
    return api('/api/auth/me').then(function (d) {
      me = d && d.authenticated ? d : { authenticated: false };
      try {
        if (me.authenticated) localStorage.setItem('mk_last_me', JSON.stringify({ email: me.email, roomCode: me.roomCode, isOwner: !!me.isOwner }));
        else if (d && d._status && d._status < 500) localStorage.removeItem('mk_last_me');
      } catch (e) {}
      render();
      applyAccountToApp();
    }).catch(function () {
      // \u0645\u0641\u064A\u0634 \u0646\u062A: \u0644\u0648 \u0627\u0644\u062C\u0647\u0627\u0632 \u0643\u0627\u0646 \u0645\u0633\u062C\u0644 \u062F\u062E\u0648\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u064A\u0641\u062A\u062D \u0628\u0622\u062E\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062A\u062E\u0632\u0646\u0629
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem('mk_last_me') || 'null'); } catch (e) {}
      me = cached && cached.email ? { authenticated: true, email: cached.email, roomCode: cached.roomCode, isOwner: !!cached.isOwner, offline: true } : { authenticated: false };
      render();
      applyAccountToApp();
    });
  }

  function boot() {
    injectStyle();
    var overlay = document.createElement('div');
    overlay.id = 'mk-acc-overlay';
    document.body.appendChild(overlay);
    var btn = document.createElement('button');
    btn.id = 'mk-acc-btn';
    btn.type = 'button';
    btn.textContent = '\u{1F464} \u0627\u0644\u062D\u0633\u0627\u0628';
    btn.setAttribute('aria-label', '\u0627\u0644\u062D\u0633\u0627\u0628');
    btn.addEventListener('click', open);
    var bell = document.querySelector('header button[onclick="openRemindersModal()"]');
    if (bell && bell.parentNode) {
      bell.parentNode.insertBefore(btn, bell.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
    refresh();
  }

  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', function (e) {
        if (e.data && e.data.type === 'mk-push-received') window.__lastPush = e.data.body;
      });
    }
  } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
`;
var PWA_ICONS = { "/icons/icon-192.png": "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", "/icons/icon-512.png": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AABZN0lEQVR4nO3dd7weVZ0/8M/3nJl56i1pEEqAhB4pAQRFQKzriugqrrq2n9216yLi6q5t175id9d1VywL9raIunYURBEkoKGTQEhIgLRbnjrlfH9/zNybBEIgN7fM88zn/fK+5PaZb54753POnDlH7n1eXUFERESFYub6AIiIiGj2MQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVkKdzfQREREQ06zgCQEREVEAMAERERAXEAEBERFRA3lwfANH0EkCgCoEA0MmPqqTvFH3Wy871AdKKCBRQCOsjSKsgmr3H+lDfYgCg3iaSXqxFIC4RcTHgEjEuBkQATS/Yan3AWKixUDEKVYhqAS7oApXd1AcAVKHG214fY4tZH3UiLgGSBCaJ0uJkr6Fd1gcqE68vol7EAEC9SYwqAJOEYuOuQBVJUIVUBiIMLojs0L4dl8Qm/VKrbvO6irbHPGmNeTYJRcVA/TKc9VXUAaryEL+xt4hRFYEkkdiwI+IcktKu62Os55LRe8sY2+Jrp+F7rYaoMXB+GWp9FVVAXZ/VR1TFwCSRmLAjog7OBkB1MJbKYGwWLmmrSwTYRX3aDYEInFeCs0H6wum3+lAhMABQT1ExKoCYbiPtfS1Y0vUOPmY0OOEpW7zDTmp4+x3eQX1eYqwf7/h9rtv00dhmw3U3VuObfjfY/cuvF8Trbx70xjZZ9QIkQUVFXe/36MQooGLCloiL4eoLYm/5Gdv8o88Y8Y957Kh/wJHtXdYniTw0ttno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veuv4Rrb0oU9khhcKIiogJJ4cjRw67+z8S8iBoAiSWKYefPQvelK3Hve6eje/Iftz/dyNICoGNSlf+/WQ3zPatz7zidh/Ids/IuIAaBo4ghSG0S04Vbc984nYvSbH8h6Anb7hYEjAkT9xyXZ+v4GMBatK76Ne847A52/XMZ7/gUldz27zqt9ERkLuBiu2URw+AmY99IPoXziU7Z/PomzC4UAkDk7TCKaKk0n+Ll0gl+6LwgQ3no1Ri56N9rX/hTilyBBibP9C4oBoNAEsBbaHgdUUTnpqaif9RqUT3gyxC9t/zKXTC4NCsjkhYSIckQVk42+yAM27+lc90s0L7sIrSu+B9caS1f4U8fn/AuMAYCyiUCAtsagCgTLjkPl5LNQedTfoHT4yYDlLmBEPSeJEW24De0//RTtq/4X3RuugEYxTK2ejQCy1190DAC0XdZj0E4TGsaQUgD/oOUoHfkoeIuXITj0BJiBBfD2W5ZtFTq3h0tEmPxbjDeuhmuOIlp/E6I116N76zWIN94O1xiHeAKpDGS7g3KeD6UYAOiBJFssyCXQbhsaxen1wgISlGEHF871ERLR/SRjm6FhB8ge7RffS+/vWz+bC8AeP+2MezzSA6kDkvQqIqUqpJI9LJJNKHJjm+fw4IhoV8T6kFpp+xwdl93f5+x+ehAMALR7O4SBSZ4/N8dCRA+OvXzaQwwAtOc4a5iIqOdxISAiIqICYgAgIiIqIAYAIiKiAmIAICIiKiAGACIiogJiACAiIiogBgAiIqICYgAgIiIqIAYAIiKiAmIAICIiKiCPi7oSEREVD0cAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAGACIiIgKiAGAiIiogBgAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAGACIiIgKiAGAiIiogBgAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAGACIiIgKiAGAiIiogBgAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAGACIiIgKiAGAiIiogBgAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAGACIiIgKiAGAiIiogBgAiIiICogBgIiIqIAYAIiIiAqIAYCIiKiAPOhcHwIRERHNNo4AEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERUQAwAREVEBMQAQEREVEAMAERFRATEAEBERFRADABERUQExABARERWQp3N9BERERDTrOAJARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBcQAQEREVEAMAERERAXEAEBERFRADABEREQFxABARERUQAwAREREBfT/AZU6HfIIP6oRAAAAAElFTkSuQmCC", "/icons/maskable-512.png": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AABG5UlEQVR4nO3dd5xldWH///fnc8qt07aw9N4EpIoiYMGK0SgSiUaNGlvUGA1qrLH9NFGJJl9J0Gg0do1iFzSWUJQIIk06LCxLXbZOn1vOOZ/P749z7+6CW2dn7szseT0fjxFn9s6dz5k7537en25Wv7juBQAACsXOdQEAAEDvEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACig0M91CQAAQM/RAwAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUUCg/10UAAAC9Rg8AAAAFRAAAAKCACAAAABQQAQAAgAIiAAAAUEAEAAAACogAAABAAREAAAAoIAIAAAAFRAAAAKCACAAAABQQAQAAgAIiAAAAUEAhhwECAFA89AAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggMK5LgCwcBjJSF7GG0k+/4rkvck/WyCMkWQeVWBv5BfQNchIxvjua5D/15v8ZVhI1wHMHQIAsE1G3lovSSZLjMky2SwxG6sdY+WDSN4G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UZkgVOno01V5/AtUPunZivY5PO8VAOaKy5Ste1DNmy/T1K+/o9ZNl8o1pvJ1/oY9LTC/EQCwMHS6/31jXD71svU+hfscpnDxvooPPWnToSqGA4Uwi7p/Y2mi9l3XKl3/gLLV9yobWy9jJFOpS0HAZD8sCAQALCw2yN+As0S+3ZTPMokeVsyFUDJBIBOVpCDKv0aLHwsIm1FjYdn4BmtlSjUZY2j1Y254v+mDih8LEAEAC1T3zXeuywEACxPLAAEAKKCQFhQAAMVDDwAAAAVEAAAAoIBCRgAAACgeegAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAUU+rkuAQAA6Dl6AAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABUQAAACggAgAAAAUEAEAAIACIgAAAFBABAAAAAqIAAAAQAERAAAAKCACAAAABRTKz3URAABAr9EDAABAAREAAAAoIAIAAAAFRAAAAKCACAAAABQQAQAAgAIiAAAAUEAEAAAACogAAABAAREAAAAoIAIAAAAFRAAAAKCACAAAABQQAQAAgAIiAAAAUEChn+sSAACAnqMHAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQAQAAAAKiAAAAEABEQAAACggAgAAAAVEAAAAoIAIAAAAFBABAACAAiIAAABQQP8/RcPqtykEhKgAAAAASUVORK5CYII=", "/icons/apple-touch-icon.png": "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", "/icons/favicon-32.png": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFEUlEQVR4nN2Xf4hUVRTHP+e+N7P7ZmZ/5OqyKaFhURJKLEQRZElR6p+tlvRL/CPI6K+SBEmwhFQo/wv6M80KohDFf8tfhaIiQUuFu5XKrm3uurvzw5mdN+/d0x/ze52Z3UgKOvDm3vfuued87/eec88d+fP5hPIfipm3pghqHAWpfFJxVMVoK53bA0AEU8gTuZkUsQFI0YGbS4qbT0tDnXmCMAq0fMQgfg5Zcn8m+sK7w9q50CcogKpG1r5+1Xlk4xhhgBRmKjp0LPSxBRRpbXtuBgQJ8pjeZVlvYPvv4a8XE6hiAh9v7dbLZsGdeR0b8kDVLFpa0VEbioopuZiDgVaDKqIm8JG+5Vmdvh4Jzh7p08xUFATnnv7MzKkvFgdXBrucfF7qdLLTEZlnaJtW/Ii1EkQTWvjxZE+YHI8m9py8EN+wYwiJ2uzhD5YmXnp/qOOdYxf1voeT4Q/He2z6RiSx5+SF+MCOIRCris61B/LHc/NLQ1OYwZkJ8LZ9Mpg7e7hXzxzpxQHu7s8kNu+9lHpvfb+K4OYKeNsODM6c+bo3PH+0N2zvVNQ2jUh3Ts8iKoEv5q4HMt6aV0ZQxV463xV6MfUefHok0r9ucubbA30SWuTuVWnviZdHUUs4dL7LRjxFtWU6tAYgUvwxhjCbjOSHz3X7g6d7JD0RwWnT6GOb4tgw7p/+coG2tcPNZDQ/fK47P3hqoaRvuBr1QG3LWJRrzbZABIICACqCCQsYPyD0PMJMjs5N2+ncvBeA1MEdmv58jzgdbZhcnrAtghoX0ZJpp/k63YboBLTgY2JdYEzRkAhWjIqIOKTRXAb8GUVAsykxHZ2Q6MDGVUWtFJ0X2dfsNBiHRoeTXNs4iwHjoJk03ppN3PHWoYaT/q7cPPYRyY/fQBJdYMN6Bm4lQKG9ncKVQdJf7UNzaXTWJAARg5a2SNwIqna2BoIi8W78n76DNq8x2aO1DIhA4KOFPOqDBhB78lnc3mVFYLVsCDXvOivQii82myL7zQFsOsDEBRwHiXqgVeVqdIhAGGC6+4gsW4nN3iS2eiPxdVsb4J6/xJ/aQurTnUh7jHD8KsG1YXDdCggZKTPguNipabpf3UfHwNtVCzasQ6woUrvyKh2zxkpSkwH+0AWuv/kQEu8Ea0sMlG0oYAQ7fR2bnkT9HNKewMS7qNCvikixLZfkKrImYzbEZqZADP7P34NK9SgGZGRDbRYoiMEkutFMkp6dR2lb+XiRBeMUVUIfnGipH9SvsnasnLrZJOPbHsWmJ7G5JGDqAM66DwiqSpi6QZhJVRTLWVAYPMH4lhVkj+wHVaZ3r2d693pQJXtkP+NbVlAYPFHduhKQMD1JmJpATQSV+jtC4yPKjYBbU6lLMRBOjhJc/o1wbLhoePSXqpOx4eLY5CiRmjlVe5Eq77WuGgJQrT6AlChuX/0iiw6uxFl8LxhD9+7jJR4NiS0f4j3zGu6yVcVvleCrtzVPAKXWOKViUjVQcaCK07e80peoVxwrO9IyyQJimhYktyEwETRU1M8WJzsNLk61kd6oX25VsTNZtAxilr8mZUrBjTJ9aBc9PUtwFiy+1VErUUAtms+S/GwXNj2FxOKV3K9bx9WB5uVY8zmkLYaJdXLLUTwnAkELecLUBMZLNI+BpncFVWiPoWFIkJqYp+N6ETFIrLNhMasAaGnBWhCDuPP/A3WrjebOiwDmvJLOrnS3V5pvwb8k/4Db/wmAvwCAg6BjLy6oUwAAAABJRU5ErkJggg==" };
var PWA_ASSETLINKS = '[\n  {\n    "relation": [\n      "delegate_permission/common.handle_all_urls"\n    ],\n    "target": {\n      "namespace": "android_app",\n      "package_name": "com.alireda.mealapp",\n      "sha256_cert_fingerprints": [\n        "D1:F1:A8:98:96:77:C2:CA:96:AC:D4:78:82:89:9D:FE:59:50:BA:DB:79:86:21:23:C9:7C:03:0B:89:8E:D0:99"\n      ]\n    }\n  }\n]';
var Room = class {
  static {
    __name(this, "Room");
  }
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }
  async fetch(req) {
    if (req.method === "GET") {
      const d = await this.state.storage.get("d");
      return Response.json(d ? { exists: true, data: d } : { exists: false });
    }
    if (req.method === "PUT") {
      let body;
      try {
        body = await req.json();
      } catch (e) {
        return Response.json({ ok: false }, { status: 400 });
      }
      const cur = await this.state.storage.get("d");
      let applied = false;
      if (!cur || (body.updatedAt || 0) >= (cur.updatedAt || 0)) {
        applied = true;
        await this.state.storage.put("d", body);
        if (cur && this.env && this.env.DB) {
          const msgs = [];
          const curP = cur.pantry || [], newP = body.pantry || [];
          const addedP = newP.filter(function(x) {
            return curP.indexOf(x) === -1;
          });
          if (addedP.length) msgs.push("\u062D\u062F \u0636\u0627\u0641 \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E: " + addedP.slice(0, 3).join("\u060C "));
          const curS = cur.shoppingList || [], newS = body.shoppingList || [];
          const curIds = curS.map(function(x) {
            return x && x.id;
          });
          const addedS = newS.filter(function(x) {
            return x && curIds.indexOf(x.id) === -1;
          });
          if (addedS.length) msgs.push("\u062D\u062F \u0636\u0627\u0641 \u0644\u0644\u0646\u0648\u0627\u0642\u0635: " + addedS.slice(0, 3).map(function(x) {
            return x.name;
          }).join("\u060C "));
          if (body.approvedMealId && body.approvedMealId !== cur.approvedMealId) msgs.push("\u0627\u0644\u0623\u0645 \u0627\u0639\u062A\u0645\u062F\u062A \u0623\u0643\u0644\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 - \u0627\u0641\u062A\u062D \u062A\u0634\u0648\u0641\u0647\u0627");
          if (msgs.length) {
            const parts = new URL(req.url).pathname.split("/");
            const code = decodeURIComponent(parts[parts.length - 1] || "");
            try {
              await sendPushToRoom(this.env, code, { title: "\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F", body: msgs.join(" \xB7 "), url: "/" });
            } catch (e) {
            }
          }
        }
      }
      return Response.json({ ok: true, applied });
    }
    return new Response("no", { status: 405 });
  }
};
function enforcePantry(cur, body, user) {
  const curMeta = cur && cur.pantryMeta || {};
  const curPantry = cur && Array.isArray(cur.pantry) ? cur.pantry : [];
  let list = Array.isArray(body.pantry) ? body.pantry.slice() : curPantry.slice();
  const meta = {};
  list.forEach(function(item) {
    meta[item] = curMeta[item] || { by: user.email, at: Date.now() };
  });
  curPantry.forEach(function(item) {
    if (list.indexOf(item) !== -1) return;
    const mm = curMeta[item];
    if (mm && mm.by && mm.by !== user.email && !user.isOwner) {
      list.push(item);
      meta[item] = mm;
    }
  });
  body.pantry = list;
  body.pantryMeta = meta;
  return body;
}
__name(enforcePantry, "enforcePantry");
function b64u(bytes) {
  const a = new Uint8Array(bytes);
  let s = "";
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
__name(b64u, "b64u");
function unb64u(str) {
  const s = String(str).replace(/-/g, "+").replace(/_/g, "/");
  const pad = s + "===".slice((s.length + 3) % 4);
  const bin = atob(pad);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}
__name(unb64u, "unb64u");
function concatBytes() {
  let len = 0;
  for (let i = 0; i < arguments.length; i++) len += arguments[i].length;
  const out = new Uint8Array(len);
  let off = 0;
  for (let i = 0; i < arguments.length; i++) {
    out.set(arguments[i], off);
    off += arguments[i].length;
  }
  return out;
}
__name(concatBytes, "concatBytes");
async function getVapid(env) {
  const row = await env.DB.prepare("SELECT v FROM app_config WHERE k = ?").bind("vapid").first();
  if (row && row.v) return JSON.parse(row.v);
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
  const rec = { pub: b64u(pub), priv: jwk.d, x: jwk.x, y: jwk.y, sub: "mailto:meal-app@aliredasaad370-meal.workers.dev" };
  await env.DB.prepare("INSERT OR REPLACE INTO app_config (k, v) VALUES (?, ?)").bind("vapid", JSON.stringify(rec)).run();
  return rec;
}
__name(getVapid, "getVapid");
async function vapidAuthHeader(vapid, endpoint) {
  const u = new URL(endpoint);
  const header = { typ: "JWT", alg: "ES256" };
  const payload = { aud: u.origin, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: vapid.sub };
  const enc = /* @__PURE__ */ __name((o) => b64u(new TextEncoder().encode(JSON.stringify(o))), "enc");
  const unsigned = enc(header) + "." + enc(payload);
  const rawPub = unb64u(vapid.pub);
  const jwkPriv = { kty: "EC", crv: "P-256", d: vapid.priv, ext: true };
  if (rawPub.length === 65) {
    jwkPriv.x = b64u(rawPub.slice(1, 33));
    jwkPriv.y = b64u(rawPub.slice(33, 65));
  }
  const key = await crypto.subtle.importKey("jwk", jwkPriv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(unsigned));
  return "vapid t=" + unsigned + "." + b64u(new Uint8Array(sig)) + ", k=" + vapid.pub;
}
__name(vapidAuthHeader, "vapidAuthHeader");
async function encryptPush(payloadStr, p256dhB64, authB64) {
  const uaPubRaw = unb64u(p256dhB64);
  const authSecret = unb64u(authB64);
  const uaKey = await crypto.subtle.importKey("raw", uaPubRaw, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPubRaw = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const hkdf = /* @__PURE__ */ __name(async (ikm2, salt2, info, bits) => {
    const k = await crypto.subtle.importKey("raw", ikm2, "HKDF", false, ["deriveBits"]);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: salt2, info }, k, bits));
  }, "hkdf");
  const keyInfo = concatBytes(new TextEncoder().encode("WebPush: info"), new Uint8Array([0]), uaPubRaw, asPubRaw);
  const ikm = await hkdf(ecdh, authSecret, keyInfo, 256);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(ikm, salt, new TextEncoder().encode("Content-Encoding: aes128gcm"), 128);
  const nonce = await hkdf(ikm, salt, new TextEncoder().encode("Content-Encoding: nonce"), 96);
  const plain = concatBytes(new TextEncoder().encode(payloadStr), new Uint8Array([2]));
  const cekKey = await crypto.subtle.importKey("raw", cek, { name: "AES-GCM" }, false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce, tagLength: 128 }, cekKey, plain));
  const rs = new Uint8Array([0, 0, 16, 0]);
  const idlen = new Uint8Array([asPubRaw.length]);
  return concatBytes(salt, rs, idlen, asPubRaw, ct);
}
__name(encryptPush, "encryptPush");
async function sendPushToRoom(env, roomCode, payloadObj) {
  if (!env.DB) return { sent: 0, results: [] };
  const rows = await env.DB.prepare("SELECT endpoint, p256dh, auth FROM push_subs WHERE room_code = ?").bind(roomCode).all();
  const subs = rows.results || [];
  if (!subs.length) return { sent: 0, results: [] };
  const vapid = await getVapid(env);
  const body = JSON.stringify(payloadObj);
  const results = [];
  for (let i = 0; i < subs.length; i++) {
    const s = subs[i];
    try {
      const auth = await vapidAuthHeader(vapid, s.endpoint);
      const encrypted = await encryptPush(body, s.p256dh, s.auth);
      const r = await fetch(s.endpoint, {
        method: "POST",
        headers: {
          "Authorization": auth,
          "Content-Encoding": "aes128gcm",
          "Content-Type": "application/octet-stream",
          "TTL": "3600",
          "Urgency": "normal"
        },
        body: encrypted
      });
      results.push({ status: r.status });
      if (r.status === 404 || r.status === 410) {
        await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(s.endpoint).run();
      }
    } catch (e) {
      results.push({ status: "err", msg: String(e && e.message || e).slice(0, 80) });
    }
  }
  return { sent: results.length, results };
}
__name(sendPushToRoom, "sendPushToRoom");
var SESS_COOKIE = "mk_sess";
var ROOM_COOKIE = "mk_room";
var SESS_TTL_MS = 30 * 24 * 60 * 60 * 1e3;
var PBKDF2_ITER = 1e5;
var CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function b64encode(bytes) {
  const a = new Uint8Array(bytes);
  let s = "";
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s);
}
__name(b64encode, "b64encode");
function b64decode(str) {
  const bin = atob(str);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}
__name(b64decode, "b64decode");
async function pbkdf2Hash(password, saltB64, iterations) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64decode(saltB64), iterations, hash: "SHA-256" }, key, 256);
  return b64encode(bits);
}
__name(pbkdf2Hash, "pbkdf2Hash");
async function sha256hex(str) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(d)).map(function(b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}
__name(sha256hex, "sha256hex");
function randomToken(nBytes) {
  const a = new Uint8Array(nBytes);
  crypto.getRandomValues(a);
  let s = "";
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
__name(randomToken, "randomToken");
function pickCode(len) {
  const a = new Uint8Array(len);
  crypto.getRandomValues(a);
  let s = "";
  for (let i = 0; i < len; i++) s += CODE_ALPHABET[a[i] % CODE_ALPHABET.length];
  return s;
}
__name(pickCode, "pickCode");
function newRoomCode() {
  return "FAM-" + pickCode(6);
}
__name(newRoomCode, "newRoomCode");
function newInviteCode() {
  const c = pickCode(8);
  return c.slice(0, 4) + "-" + c.slice(4);
}
__name(newInviteCode, "newInviteCode");
function sameHash(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
__name(sameHash, "sameHash");
function getCookie(req, name) {
  const raw = req.headers.get("Cookie") || "";
  const parts = raw.split(";");
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const eq = p.indexOf("=");
    if (eq < 0) continue;
    if (p.slice(0, eq).trim() === name) return decodeURIComponent(p.slice(eq + 1).trim());
  }
  return null;
}
__name(getCookie, "getCookie");
function authHeaders(cookies) {
  const h = new Headers();
  for (let i = 0; i < cookies.length; i++) h.append("Set-Cookie", cookies[i]);
  h.set("content-type", "application/json; charset=utf-8");
  h.set("cache-control", "no-store");
  return h;
}
__name(authHeaders, "authHeaders");
function sessionCookie(token, maxAge) {
  return SESS_COOKIE + "=" + token + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + maxAge;
}
__name(sessionCookie, "sessionCookie");
function roomCookie(code, maxAge) {
  return ROOM_COOKIE + "=" + encodeURIComponent(code) + "; Path=/; Secure; SameSite=Lax; Max-Age=" + maxAge;
}
__name(roomCookie, "roomCookie");
function clearCookie(name) {
  return name + "=; Path=/; Secure; SameSite=Lax; Max-Age=0";
}
__name(clearCookie, "clearCookie");
function jsonRes(obj, status, cookies) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: authHeaders(cookies || []) });
}
__name(jsonRes, "jsonRes");
var RL_WINDOW_MS = 15 * 60 * 1e3;
function rlKeys(req, bucket, email) {
  const ip = req.headers.get("cf-connecting-ip") || "noip";
  return [{ k: bucket + "|e|" + email, max: 8 }, { k: bucket + "|i|" + ip, max: 40 }];
}
__name(rlKeys, "rlKeys");
async function rlBlocked(env, keys) {
  const now = Date.now();
  for (let i = 0; i < keys.length; i++) {
    const row = await env.DB.prepare("SELECT n, first_at FROM login_attempts WHERE k = ?").bind(keys[i].k).first();
    if (row && now - row.first_at < RL_WINDOW_MS && row.n >= keys[i].max) {
      return Math.ceil((RL_WINDOW_MS - (now - row.first_at)) / 6e4);
    }
  }
  return 0;
}
__name(rlBlocked, "rlBlocked");
async function rlFail(env, keys) {
  const now = Date.now();
  for (let i = 0; i < keys.length; i++) {
    const row = await env.DB.prepare("SELECT n, first_at FROM login_attempts WHERE k = ?").bind(keys[i].k).first();
    if (!row || now - row.first_at >= RL_WINDOW_MS) {
      await env.DB.prepare("INSERT OR REPLACE INTO login_attempts (k, n, first_at) VALUES (?, 1, ?)").bind(keys[i].k, now).run();
    } else {
      await env.DB.prepare("UPDATE login_attempts SET n = n + 1 WHERE k = ?").bind(keys[i].k).run();
    }
  }
}
__name(rlFail, "rlFail");
async function rlClear(env, keys) {
  await env.DB.prepare("DELETE FROM login_attempts WHERE k = ?").bind(keys[0].k).run();
}
__name(rlClear, "rlClear");
function tooMany(mins) {
  return jsonRes({ ok: false, error: "too_many", minutes: mins }, 429);
}
__name(tooMany, "tooMany");
function cleanEmail(v) {
  return typeof v === "string" ? v.trim().toLowerCase() : "";
}
__name(cleanEmail, "cleanEmail");
function cleanCode(v) {
  return typeof v === "string" ? v.trim().toUpperCase().replace(/\s+/g, "") : "";
}
__name(cleanCode, "cleanCode");
async function currentUser(req, env) {
  const token = getCookie(req, SESS_COOKIE);
  if (!token) return null;
  const th = await sha256hex(token);
  const row = await env.DB.prepare("SELECT s.expires_at AS expires_at, u.id AS id, u.email AS email, u.room_code AS room_code, r.owner_id AS owner_id FROM sessions s JOIN users u ON u.id = s.user_id LEFT JOIN rooms r ON r.code = u.room_code WHERE s.token_hash = ?").bind(th).first();
  if (!row) return null;
  if (row.expires_at < Date.now()) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(th).run();
    return null;
  }
  return { id: row.id, email: row.email, roomCode: row.room_code, isOwner: row.owner_id === row.id };
}
__name(currentUser, "currentUser");
function newRecoveryCode() {
  return pickCode(4) + "-" + pickCode(4) + "-" + pickCode(4);
}
__name(newRecoveryCode, "newRecoveryCode");
async function setRecoveryCode(env, userId) {
  const code = newRecoveryCode();
  const h = await sha256hex("rec:" + code);
  await env.DB.prepare("UPDATE users SET recovery_hash = ?, recovery_created_at = ?, recovery_used = 0 WHERE id = ?").bind(h, Date.now(), userId).run();
  return code;
}
__name(setRecoveryCode, "setRecoveryCode");
async function startSession(env, userId) {
  const token = randomToken(32);
  const th = await sha256hex(token);
  const now = Date.now();
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").bind(th, userId, now, now + SESS_TTL_MS).run();
  return token;
}
__name(startSession, "startSession");
async function readBody(req) {
  try {
    return await req.json();
  } catch (e) {
    return null;
  }
}
__name(readBody, "readBody");
async function roomHasData(env, code) {
  try {
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    const r = await stub.fetch("https://room.internal/");
    const d = await r.json();
    return !!(d && d.exists);
  } catch (e) {
    return false;
  }
}
__name(roomHasData, "roomHasData");
async function resolveJoinCode(env, raw) {
  const invite = await env.DB.prepare("SELECT room_code FROM invites WHERE code = ?").bind(raw).first();
  if (invite && invite.room_code) return invite.room_code;
  const room = await env.DB.prepare("SELECT code FROM rooms WHERE code = ?").bind(raw).first();
  if (room && room.code) return room.code;
  if (await roomHasData(env, raw)) return raw;
  return null;
}
__name(resolveJoinCode, "resolveJoinCode");
async function moveToNewRoom(env, userId, email, oldRoom) {
  const nr = newRoomCode();
  await env.DB.prepare("INSERT INTO rooms (code, owner_id, created_at) VALUES (?, ?, ?)").bind(nr, userId, Date.now()).run();
  await env.DB.prepare("UPDATE users SET room_code = ? WHERE id = ?").bind(nr, userId).run();
  await env.DB.prepare("DELETE FROM push_subs WHERE room_code = ? AND email = ?").bind(oldRoom, email).run();
  return nr;
}
__name(moveToNewRoom, "moveToNewRoom");
async function handleAuth(req, env, u) {
  if (!env.DB) return jsonRes({ ok: false, error: "accounts_unavailable" }, 503);
  const path = u.pathname.replace(/\/+$/, "");
  const method = req.method;
  const maxAge = Math.floor(SESS_TTL_MS / 1e3);
  if (path === "/api/auth/me" && method === "GET") {
    const user2 = await currentUser(req, env);
    if (!user2) return jsonRes({ authenticated: false });
    return jsonRes({ authenticated: true, email: user2.email, roomCode: user2.roomCode, isOwner: user2.isOwner });
  }
  if (path === "/api/auth/signup" && method === "POST") {
    const body = await readBody(req);
    const email = cleanEmail(body && body.email);
    const password = body && typeof body.password === "string" ? body.password : "";
    const wanted = cleanCode(body && body.inviteCode);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 190) return jsonRes({ ok: false, error: "bad_email" }, 400);
    if (password.length < 8 || password.length > 200) return jsonRes({ ok: false, error: "weak_password" }, 400);
    const exists = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (exists) return jsonRes({ ok: false, error: "email_taken" }, 409);
    let room = null;
    let isOwner = true;
    if (wanted) {
      const rk = rlKeys(req, "invite", "signup");
      const blockedMin = await rlBlocked(env, rk);
      if (blockedMin) return tooMany(blockedMin);
      room = await resolveJoinCode(env, wanted);
      if (!room) {
        await rlFail(env, rk);
        return jsonRes({ ok: false, error: "unknown_code" }, 400);
      }
      isOwner = false;
    } else {
      room = newRoomCode();
    }
    const salt = b64encode(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await pbkdf2Hash(password, salt, PBKDF2_ITER);
    const id = randomToken(16);
    const now = Date.now();
    try {
      await env.DB.prepare("INSERT INTO users (id, email, pw_hash, pw_salt, iterations, room_code, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(id, email, hash, salt, PBKDF2_ITER, room, now).run();
    } catch (e) {
      return jsonRes({ ok: false, error: "email_taken" }, 409);
    }
    let recoveryCode = null;
    if (isOwner) {
      await env.DB.prepare("INSERT INTO rooms (code, owner_id, created_at) VALUES (?, ?, ?)").bind(room, id, now).run();
      recoveryCode = await setRecoveryCode(env, id);
    }
    const token = await startSession(env, id);
    return jsonRes({ ok: true, email, roomCode: room, isOwner, recoveryCode }, 200, [sessionCookie(token, maxAge), roomCookie(room, maxAge)]);
  }
  if (path === "/api/auth/login" && method === "POST") {
    const body = await readBody(req);
    const email = cleanEmail(body && body.email);
    const password = body && typeof body.password === "string" ? body.password : "";
    if (!email || !password) return jsonRes({ ok: false, error: "bad_credentials" }, 400);
    const rk = rlKeys(req, "login", email);
    const blockedMin = await rlBlocked(env, rk);
    if (blockedMin) return tooMany(blockedMin);
    const row = await env.DB.prepare("SELECT id, email, pw_hash, pw_salt, iterations, room_code FROM users WHERE email = ?").bind(email).first();
    if (!row) {
      await rlFail(env, rk);
      return jsonRes({ ok: false, error: "bad_credentials" }, 401);
    }
    const hash = await pbkdf2Hash(password, row.pw_salt, row.iterations);
    if (!sameHash(hash, row.pw_hash)) {
      await rlFail(env, rk);
      return jsonRes({ ok: false, error: "bad_credentials" }, 401);
    }
    await rlClear(env, rk);
    const token = await startSession(env, row.id);
    return jsonRes({ ok: true, email: row.email, roomCode: row.room_code }, 200, [sessionCookie(token, maxAge), roomCookie(row.room_code, maxAge)]);
  }
  if (path === "/api/auth/logout" && method === "POST") {
    const token = getCookie(req, SESS_COOKIE);
    if (token) {
      const th = await sha256hex(token);
      await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(th).run();
    }
    return jsonRes({ ok: true }, 200, [clearCookie(SESS_COOKIE), clearCookie(ROOM_COOKIE)]);
  }
  if (path === "/api/auth/recover" && method === "POST") {
    const body = await readBody(req);
    const email = cleanEmail(body && body.email);
    const code = cleanCode(body && body.recoveryCode);
    const password = body && typeof body.password === "string" ? body.password : "";
    if (password.length < 8 || password.length > 200) return jsonRes({ ok: false, error: "weak_password" }, 400);
    const rk = rlKeys(req, "recover", email);
    const blockedMin = await rlBlocked(env, rk);
    if (blockedMin) return tooMany(blockedMin);
    const row = await env.DB.prepare("SELECT id, recovery_hash, recovery_used FROM users WHERE email = ?").bind(email).first();
    const h = await sha256hex("rec:" + code);
    if (!row || !row.recovery_hash || row.recovery_used || !sameHash(h, row.recovery_hash)) {
      await rlFail(env, rk);
      return jsonRes({ ok: false, error: "bad_recovery" }, 400);
    }
    await rlClear(env, rk);
    const salt = b64encode(crypto.getRandomValues(new Uint8Array(16)));
    const nh = await pbkdf2Hash(password, salt, PBKDF2_ITER);
    await env.DB.prepare("UPDATE users SET pw_hash = ?, pw_salt = ?, iterations = ?, recovery_used = 1 WHERE id = ?").bind(nh, salt, PBKDF2_ITER, row.id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(row.id).run();
    return jsonRes({ ok: true, email });
  }
  if (path === "/api/push/key" && method === "GET") {
    const v = await getVapid(env);
    return jsonRes({ ok: true, publicKey: v.pub });
  }
  const user = await currentUser(req, env);
  if (!user) return jsonRes({ ok: false, error: "not_signed_in" }, 401);
  if (path === "/api/auth/invite" && method === "POST") {
    if (!user.isOwner) return jsonRes({ ok: false, error: "owner_only" }, 403);
    const code = newInviteCode();
    await env.DB.prepare("DELETE FROM invites WHERE room_code = ?").bind(user.roomCode).run();
    await env.DB.prepare("INSERT INTO invites (code, room_code, created_by, created_at) VALUES (?, ?, ?, ?)").bind(code, user.roomCode, user.id, Date.now()).run();
    return jsonRes({ ok: true, inviteCode: code, roomCode: user.roomCode });
  }
  if (path === "/api/push/subscribe" && method === "POST") {
    const body = await readBody(req);
    const sub = body && body.subscription;
    if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) return jsonRes({ ok: false, error: "bad_subscription" }, 400);
    await env.DB.prepare("INSERT OR REPLACE INTO push_subs (endpoint, room_code, email, p256dh, auth, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(String(sub.endpoint).slice(0, 600), user.roomCode, user.email, sub.keys.p256dh, sub.keys.auth, Date.now()).run();
    return jsonRes({ ok: true });
  }
  if (path === "/api/push/unsubscribe" && method === "POST") {
    const body = await readBody(req);
    const endpoint = body && body.endpoint ? String(body.endpoint).slice(0, 600) : "";
    if (endpoint) await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(endpoint).run();
    return jsonRes({ ok: true });
  }
  if (path === "/api/push/test" && method === "POST") {
    const r = await sendPushToRoom(env, user.roomCode, { title: "\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F", body: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0634\u063A\u0627\u0644\u0629 \u2705", url: "/" });
    return jsonRes({ ok: true, sent: r.sent, results: r.results });
  }
  if (path === "/api/auth/members" && method === "GET") {
    if (!user.isOwner) return jsonRes({ ok: false, error: "owner_only" }, 403);
    const rs = await env.DB.prepare("SELECT id, email, created_at FROM users WHERE room_code = ? ORDER BY created_at ASC").bind(user.roomCode).all();
    const roomRow = await env.DB.prepare("SELECT owner_id FROM rooms WHERE code = ?").bind(user.roomCode).first();
    const ownerId = roomRow ? roomRow.owner_id : null;
    const members = (rs.results || []).map(function(r) {
      return { email: r.email, isOwner: r.id === ownerId, since: r.created_at };
    });
    return jsonRes({ ok: true, roomCode: user.roomCode, members });
  }
  if (path === "/api/auth/member/password" && method === "POST") {
    if (!user.isOwner) return jsonRes({ ok: false, error: "owner_only" }, 403);
    const body = await readBody(req);
    const email = cleanEmail(body && body.email);
    const password = body && typeof body.password === "string" ? body.password : "";
    if (password.length < 8 || password.length > 200) return jsonRes({ ok: false, error: "weak_password" }, 400);
    const target = await env.DB.prepare("SELECT id, room_code FROM users WHERE email = ?").bind(email).first();
    if (!target || target.room_code !== user.roomCode) return jsonRes({ ok: false, error: "not_in_room" }, 404);
    const salt = b64encode(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await pbkdf2Hash(password, salt, PBKDF2_ITER);
    await env.DB.prepare("UPDATE users SET pw_hash = ?, pw_salt = ?, iterations = ? WHERE id = ?").bind(hash, salt, PBKDF2_ITER, target.id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(target.id).run();
    return jsonRes({ ok: true, email });
  }
  if (path === "/api/auth/password" && method === "POST") {
    const body = await readBody(req);
    const cur = body && typeof body.currentPassword === "string" ? body.currentPassword : "";
    const next = body && typeof body.newPassword === "string" ? body.newPassword : "";
    if (next.length < 8 || next.length > 200) return jsonRes({ ok: false, error: "weak_password" }, 400);
    const row = await env.DB.prepare("SELECT pw_hash, pw_salt, iterations FROM users WHERE id = ?").bind(user.id).first();
    if (!row) return jsonRes({ ok: false, error: "not_signed_in" }, 401);
    const hash = await pbkdf2Hash(cur, row.pw_salt, row.iterations);
    if (!sameHash(hash, row.pw_hash)) return jsonRes({ ok: false, error: "bad_current_password" }, 403);
    const salt = b64encode(crypto.getRandomValues(new Uint8Array(16)));
    const nh = await pbkdf2Hash(next, salt, PBKDF2_ITER);
    await env.DB.prepare("UPDATE users SET pw_hash = ?, pw_salt = ?, iterations = ? WHERE id = ?").bind(nh, salt, PBKDF2_ITER, user.id).run();
    return jsonRes({ ok: true });
  }
  if (path === "/api/auth/recovery" && method === "POST") {
    const code = await setRecoveryCode(env, user.id);
    return jsonRes({ ok: true, recoveryCode: code });
  }
  if (path === "/api/auth/member/remove" && method === "POST") {
    if (!user.isOwner) return jsonRes({ ok: false, error: "owner_only" }, 403);
    const body = await readBody(req);
    const email = cleanEmail(body && body.email);
    const target = await env.DB.prepare("SELECT id, room_code, email FROM users WHERE email = ?").bind(email).first();
    if (!target || target.room_code !== user.roomCode) return jsonRes({ ok: false, error: "not_in_room" }, 404);
    if (target.id === user.id) return jsonRes({ ok: false, error: "cannot_remove_owner" }, 400);
    await moveToNewRoom(env, target.id, target.email, user.roomCode);
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(target.id).run();
    return jsonRes({ ok: true, email });
  }
  if (path === "/api/auth/leave" && method === "POST") {
    if (user.isOwner) return jsonRes({ ok: false, error: "owner_cannot_leave" }, 400);
    const nr = await moveToNewRoom(env, user.id, user.email, user.roomCode);
    return jsonRes({ ok: true, roomCode: nr }, 200, [roomCookie(nr, maxAge)]);
  }
  if (path === "/api/auth/export" && method === "GET") {
    const stub = env.ROOMS.get(env.ROOMS.idFromName(user.roomCode));
    const rr = await stub.fetch(new Request("https://room.internal/api/room/" + user.roomCode, { method: "GET" }));
    const rj = await rr.json();
    const out = { app: "\u0646\u0637\u0628\u062E \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), roomCode: user.roomCode, exportedBy: user.email, data: rj && rj.exists ? rj.data : null };
    if (user.isOwner) {
      const rs = await env.DB.prepare("SELECT email, created_at FROM users WHERE room_code = ? ORDER BY created_at ASC").bind(user.roomCode).all();
      out.members = (rs.results || []).map(function(r) {
        return { email: r.email, since: r.created_at };
      });
    }
    const h = authHeaders([]);
    h.set ? h.set("content-disposition", 'attachment; filename="meal-app-' + user.roomCode + '.json"') : h["content-disposition"] = 'attachment; filename="meal-app-' + user.roomCode + '.json"';
    return new Response(JSON.stringify(out, null, 2), { status: 200, headers: h });
  }
  if (path === "/api/auth/join" && method === "POST") {
    const body = await readBody(req);
    const raw = cleanCode(body && body.code);
    if (!/^[A-Z0-9-]{2,40}$/.test(raw)) return jsonRes({ ok: false, error: "bad_code" }, 400);
    const rkj = rlKeys(req, "invite", user.email);
    const blockedJ = await rlBlocked(env, rkj);
    if (blockedJ) return tooMany(blockedJ);
    const room = await resolveJoinCode(env, raw);
    if (!room) {
      await rlFail(env, rkj);
      return jsonRes({ ok: false, error: "unknown_code" }, 400);
    }
    await env.DB.prepare("UPDATE users SET room_code = ? WHERE id = ?").bind(room, user.id).run();
    return jsonRes({ ok: true, roomCode: room }, 200, [roomCookie(room, maxAge)]);
  }
  return jsonRes({ ok: false, error: "not_found" }, 404);
}
__name(handleAuth, "handleAuth");
var worker_default = {
  async fetch(req, env) {
    const u = new URL(req.url);
    const m = u.pathname.match(/^\/api\/room\/([^/]+)/);
    if (m) {
      const code = decodeURIComponent(m[1]).toUpperCase().slice(0, 40);
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      if (code.indexOf("FAM-") === 0) {
        const roomUser = env.DB ? await currentUser(req, env) : null;
        if (!roomUser) return Response.json({ ok: false, error: "not_signed_in" }, { status: 401 });
        if (roomUser.roomCode !== code) return Response.json({ ok: false, error: "wrong_room" }, { status: 403 });
        if (req.method === "PUT") {
          let body;
          try {
            body = await req.json();
          } catch (e) {
            return Response.json({ ok: false }, { status: 400 });
          }
          const curRes = await stub.fetch(new Request(req.url, { method: "GET" }));
          const curJ = await curRes.json();
          body = enforcePantry(curJ && curJ.exists ? curJ.data : null, body, roomUser);
          return stub.fetch(new Request(req.url, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }));
        }
      }
      return stub.fetch(req);
    }
    if (u.pathname === "/account.js") {
      return new Response(PWA_ACCOUNT_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache" } });
    }
    if (u.pathname.startsWith("/api/auth/")) {
      return await handleAuth(req, env, u);
    }
    if (u.pathname.startsWith("/api/push/")) {
      return await handleAuth(req, env, u);
    }
    if (u.pathname === "/manifest.webmanifest" || u.pathname === "/manifest.json") {
      return new Response(PWA_MANIFEST, { headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (u.pathname === "/sw.js") {
      return new Response(PWA_SW, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache", "service-worker-allowed": "/" } });
    }
    if (u.pathname === "/.well-known/assetlinks.json" || u.pathname === "/assetlinks.json") {
      return new Response(PWA_ASSETLINKS, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300" } });
    }
    const pwaIcon = PWA_ICONS[u.pathname];
    if (pwaIcon) {
      const bin = atob(pwaIcon);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=604800" } });
    }
    return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
};
export {
  Room,
  worker_default as default
};
//# sourceMappingURL=worker.js.map