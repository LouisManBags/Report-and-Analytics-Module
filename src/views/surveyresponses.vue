<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img src="../resources/SurvAI.png" alt="SurvAI Logo" class="logo-img" />
        <span class="logo-text">SurvAI</span>
      </div>

      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="nav-item"
          :class="{ active: isActive(item) }"
        >
          <component :is="item.icon" class="nav-icon" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-user">
        <div class="user-avatar">AD</div>
        <div class="user-info">
          <span class="user-name">Admin User</span>
          <span class="user-role">Admin</span>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Top Bar -->
      <header class="topbar">
        <span class="topbar-brand">SurvAI</span>
        <div class="topbar-actions">
          <button class="icon-btn"><MoonIcon /></button>
          <button class="icon-btn notif-btn">
            <BellIcon />
            <span class="badge">3</span>
          </button>
          <button class="icon-btn">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="page-body">
        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">Survey Responses</h1>
          <p class="page-subtitle">Manage all surveys across academic departments and university offices</p>
        </div>

        <!-- Search + Filter Bar -->
        <div class="search-filter-bar">
          <div class="search-wrap">
            <SearchIcon class="search-icon" />
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search surveys, departments, or keywords..."
            />
          </div>
          <div class="filter-tabs">
            <button
              v-for="tab in filterTabs"
              :key="tab"
              class="filter-tab"
              :class="{ active: activeFilter === tab }"
              @click="activeFilter = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <!-- Result Count -->
        <p class="result-count">Showing {{ filteredSurveys.length }} of {{ surveys.length }} surveys</p>

        <!-- Survey Groups -->
        <div v-for="group in groupedSurveys" :key="group.label" class="survey-group">
          <div class="group-heading">
            <component :is="group.icon" class="group-icon" />
            <span>{{ group.label }}</span>
          </div>
          <div class="survey-grid">
            <div
              v-for="survey in group.items"
              :key="survey.id"
              class="survey-card"
            >
              <div class="card-top-row">
                <span class="category-badge" :class="survey.category.toLowerCase().replace('-', '')">
                  {{ survey.category }}
                </span>
                <span v-if="survey.popular" class="popular-badge">
                  <TrendingUpIcon class="trending-icon" /> Popular
                </span>
              </div>

              <h3 class="survey-title">{{ survey.title }}</h3>
              <p class="survey-desc">{{ survey.description }}</p>

              <div class="dept-tag-wrap">
                <span class="dept-tag">{{ survey.department }}</span>
              </div>

              <div class="survey-meta">
                <span class="meta-item"><ClockIcon class="meta-icon" /> {{ survey.duration }}</span>
                <span class="meta-item"><UsersIcon class="meta-icon" /> {{ survey.responses }}</span>
              </div>

              <div class="card-actions">
                <button class="btn-responses" @click="$router.push(`/responses/${survey.id}`)">
  <EyeIcon class="btn-icon" /> Responses
</button>
                <button class="btn-analytics">
                  <BarChartIcon class="btn-icon" /> Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredSurveys.length === 0" class="empty-state">
          <SearchIcon class="empty-icon" />
          <p>No surveys match your search.</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineComponent, h } from 'vue'
import { useRoute } from 'vue-router'

// ─── Icon Factory ─────────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
})

const LayoutDashboardIcon = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const ClipboardListIcon   = mk([['path',{d:'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2'}],['rect',{x:9,y:3,width:6,height:4,rx:1}]])
const AwardIcon           = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const ArchiveIcon         = mk([['polyline',{points:'21 8 21 21 3 21 3 8'}],['rect',{x:1,y:3,width:22,height:5}],['line',{x1:10,y1:12,x2:14,y2:12}]])
const UsersIcon           = mk([['path',{d:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'}],['circle',{cx:9,cy:7,r:4}],['path',{d:'M23 21v-2a4 4 0 0 0-3-3.87'}],['path',{d:'M16 3.13a4 4 0 0 1 0 7.75'}]])
const SettingsIcon        = mk([['circle',{cx:12,cy:12,r:3}],['path',{d:'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'}]])
const MoonIcon            = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon            = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon          = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const SearchIcon          = mk([['circle',{cx:11,cy:11,r:8}],['line',{x1:21,y1:21,x2:16.65,y2:16.65}]])
const TrendingUpIcon      = mk([['polyline',{points:'23 6 13.5 15.5 8.5 10.5 1 18'}],['polyline',{points:'17 6 23 6 23 12'}]])
const ClockIcon           = mk([['circle',{cx:12,cy:12,r:10}],['polyline',{points:'12 6 12 12 16 14'}]])
const EyeIcon             = mk([['path',{d:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'}],['circle',{cx:12,cy:12,r:3}]])
const BarChartIcon        = mk([['line',{x1:12,y1:20,x2:12,y2:10}],['line',{x1:18,y1:20,x2:18,y2:4}],['line',{x1:6,y1:20,x2:6,y2:16}]])
const TrendingUpIconLg    = mk([['polyline',{points:'23 6 13.5 15.5 8.5 10.5 1 18'}],['polyline',{points:'17 6 23 6 23 12'}]])
const StarIcon            = mk([['polygon',{points:'12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'}]])

// ─── Route ────────────────────────────────────────────────────────────────────
const route = useRoute()

const navItems = ref([
  { label: 'Dashboard',            icon: LayoutDashboardIcon, to: '/analyst'           },
  { label: 'Survey Responses',     icon: ClipboardListIcon,   to: '/survey-responses'  },
  { label: 'Department Standings', icon: AwardIcon,           to: '/department-standing'},
  { label: 'Archive',              icon: ArchiveIcon,         to: '/analyst-archive'   },
  { label: 'Users',                icon: UsersIcon,           to: '/analyst-user'      },
  { label: 'Settings',             icon: SettingsIcon,        to: '/analyst-settings'  },
])

function isActive(item) {
  if (item.label === 'Department Standings') return false
  return route.path === item.to
}

// ─── Filters ──────────────────────────────────────────────────────────────────
const filterTabs   = ['All Surveys', 'Academic', 'Non-Academic']
const activeFilter = ref('All Surveys')
const searchQuery  = ref('')

// ─── Surveys Data ─────────────────────────────────────────────────────────────
const surveys = ref([
  // High Response Rate
  { id: 1,  title: 'College of Computer Studies - Faculty Teaching Effectiveness', description: 'Evaluate faculty teaching methods and effectiveness', category: 'Academic',     department: 'Computer Studies',  duration: '8-10 minutes', responses: 342, popular: true,  group: 'high' },
  { id: 2,  title: 'College of Engineering - Course Content Evaluation',           description: 'Assess course content relevance and quality',          category: 'Academic',     department: 'Engineering',       duration: '7-9 minutes',  responses: 318, popular: true,  group: 'high' },
  { id: 3,  title: 'Registrar Office - Registration Process Feedback',             description: 'Evaluate registration efficiency',                      category: 'Non-Academic', department: 'Registrar Office',  duration: '4-6 minutes',  responses: 156, popular: true,  group: 'high' },
  { id: 4,  title: 'Library - Resource & Services Evaluation',                     description: 'Assess library resources and services',                  category: 'Non-Academic', department: 'Library',           duration: '6-8 minutes',  responses: 198, popular: true,  group: 'high' },
  // Recently Added
  { id: 5,  title: 'College of Business Admin - Program Satisfaction Survey',      description: 'Measure overall satisfaction with business programs',    category: 'Academic',     department: 'Business Admin',    duration: '10-12 minutes',responses: 287, popular: false, group: 'recent' },
  { id: 6,  title: 'Guidance Office - Student Wellness Assessment',                description: 'Monitor student mental health and wellness needs',        category: 'Non-Academic', department: 'Guidance Office',   duration: '5-7 minutes',  responses: 214, popular: false, group: 'recent' },
  { id: 7,  title: 'College of Nursing - Clinical Training Feedback',              description: 'Evaluate clinical training quality and effectiveness',    category: 'Academic',     department: 'Nursing',           duration: '8-10 minutes', responses: 231, popular: false, group: 'recent' },
  // Lower Response Rate
  { id: 8,  title: 'College of Architecture - Design Studio Evaluation',           description: 'Assess design studio facilities and instruction',         category: 'Academic',     department: 'Architecture',      duration: '6-8 minutes',  responses: 97,  popular: false, group: 'lower' },
  { id: 9,  title: 'Finance Office - Scholarship Process Feedback',                description: 'Evaluate scholarship application and disbursement',       category: 'Non-Academic', department: 'Finance Office',    duration: '4-5 minutes',  responses: 83,  popular: false, group: 'lower' },
])

const filteredSurveys = computed(() => {
  let result = surveys.value
  if (activeFilter.value !== 'All Surveys') {
    result = result.filter(s => s.category === activeFilter.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    )
  }
  return result
})

const groupedSurveys = computed(() => {
  const groups = [
    { key: 'high',   label: 'High Response Rate', icon: TrendingUpIconLg },
    { key: 'recent', label: 'Recently Added',      icon: StarIcon         },
    { key: 'lower',  label: 'Lower Response Rate', icon: BarChartIcon     },
  ]
  return groups
    .map(g => ({
      ...g,
      items: filteredSurveys.value.filter(s => s.group === g.key)
    }))
    .filter(g => g.items.length > 0)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.app-wrapper {
  display: flex;
  height: 100vh;
  background: #f3f6fb;
  font-family: 'DM Sans', sans-serif;
  color: #1e2b3c;
}

/* ─── Sidebar ─────────────────────────────────────────────── */
.sidebar {
  width: 220px;
  min-width: 220px;
  background: #fff;
  border-right: 1px solid #e8edf4;
  display: flex;
  flex-direction: column;
  padding: 24px 0 20px;
}
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 32px; height: 32px; object-fit: contain; }
.logo-text {
  font-family: 'DM Serif Display', serif;
  font-size: 22px;
  color: #1e2b3c;
}
.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px 12px;
}
.nav-item {
   position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  text-decoration: none;
  color: #64748b;
  font-size: 13.5px;
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover { background: #f1f5fb; color: #2563eb; }
.nav-item.active {
  background: #2563eb;
  color: #fff;
  box-shadow: inset 3px 0 0 #93c5fd; /* left accent line inside the button */
}
.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 3px;
  background: #fff;
  border-radius: 0 2px 2px 0;
}
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px 0;
  border-top: 1px solid #e8edf4;
}
.user-avatar {
  width: 34px; height: 34px;
  background: #2563eb; color: #fff;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.user-info { display: flex; flex-direction: column; }
.user-name { font-size: 13px; font-weight: 600; color: #1e2b3c; }
.user-role { font-size: 11px; color: #94a3b8; }

/* ─── Main ────────────────────────────────────────────────── */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.topbar {
  background: #fff;
  border-bottom: 1px solid #e8edf4;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  flex-shrink: 0;
}
.topbar-brand {
  font-family: 'DM Serif Display', serif;
  font-size: 20px;
  color: #1e2b3c;
}
.topbar-actions { display: flex; align-items: center; gap: 4px; }
.icon-btn {
  display: flex; align-items: center; gap: 6px;
  background: none; border: none; cursor: pointer;
  padding: 7px 10px; border-radius: 7px;
  color: #64748b; font-size: 13px; font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  position: relative; transition: background 0.15s, color 0.15s;
}
.icon-btn:hover { background: #f1f5fb; color: #2563eb; }
.badge {
  position: absolute; top: 4px; right: 4px;
  background: #ef4444; color: #fff;
  font-size: 10px; font-weight: 700;
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}

/* ─── Page Body ───────────────────────────────────────────── */
.page-body {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.page-body::-webkit-scrollbar { width: 5px; }
.page-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header { margin-bottom: 4px; }
.page-title {
  font-family: 'DM Serif Display', serif;
  font-size: 26px;
  color: #2563eb;
  font-weight: 400;
}
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Search + Filter ─────────────────────────────────────── */
.search-filter-bar {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.search-wrap {
  flex: 1;
  min-width: 200px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafd;
  border: 1px solid #e8edf4;
  border-radius: 8px;
  padding: 9px 14px;
}
.search-icon { color: #94a3b8; flex-shrink: 0; }
.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #1e2b3c;
  outline: none;
}
.search-input::placeholder { color: #b0bdd0; }

.filter-tabs { display: flex; gap: 8px; flex-shrink: 0; }
.filter-tab {
  padding: 8px 18px;
  border-radius: 8px;
  border: 1.5px solid #e8edf4;
  background: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s;
}
.filter-tab:hover { border-color: #2563eb; color: #2563eb; }
.filter-tab.active {
  background: #2563eb;
  border-color: #2563eb;
  color: #fff;
  font-weight: 600;
}

/* ─── Result Count ────────────────────────────────────────── */
.result-count {
  font-size: 13px;
  color: #64748b;
  margin-top: -8px;
}

/* ─── Survey Group ────────────────────────────────────────── */
.survey-group { display: flex; flex-direction: column; gap: 14px; }

.group-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #1e2b3c;
}
.group-icon { color: #2563eb; }

.survey-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* ─── Survey Card ─────────────────────────────────────────── */
.survey-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: box-shadow 0.2s, border-color 0.2s;
}
.survey-card:hover {
  box-shadow: 0 4px 18px rgba(37,99,235,0.08);
  border-color: #c7d8f8;
}

.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Category badge */
.category-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 4px;
  letter-spacing: 0.01em;
}
.category-badge.academic {
  background: #dbeafe;
  color: #1d4ed8;
}
.category-badge.nonacademic {
  background: #fef3c7;
  color: #92400e;
}

/* Popular badge */
.popular-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  background: #ef4444;
  color: #fff;
  padding: 3px 10px;
  border-radius: 4px;
}
.trending-icon { width: 12px; height: 12px; }

/* Survey title & desc */
.survey-title {
  font-size: 14.5px;
  font-weight: 700;
  color: #1e2b3c;
  line-height: 1.4;
}
.survey-desc {
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.5;
}

/* Department tag */
.dept-tag-wrap { display: flex; }
.dept-tag {
  font-size: 12px;
  font-weight: 500;
  background: #f1f5fb;
  color: #64748b;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  padding: 3px 10px;
}

/* Meta row */
.survey-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 2px;
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: #94a3b8;
}
.meta-icon { width: 13px; height: 13px; }

/* Action buttons */
.card-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.btn-responses,
.btn-analytics {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 0;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}
.btn-responses {
  border: 1.5px solid #d1d9e6;
  background: #fff;
  color: #2563eb;
}
.btn-responses:hover {
  border-color: #2563eb;
  background: #f0f5ff;
}
.btn-analytics {
  border: none;
  background: #2563eb;
  color: #fff;
}
.btn-analytics:hover { background: #1d4ed8; }
.btn-icon { width: 14px; height: 14px; }

/* ─── Empty State ─────────────────────────────────────────── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 60px 0;
  color: #94a3b8;
  font-size: 14px;
}
.empty-icon { width: 40px; height: 40px; color: #c7d8f8; }
</style>