<template>
  <div class="app-layout">

    <!-- ── Sidebar ── -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img src="../resources/SurvAI.png" alt="SurvAI Logo" class="logo-img" />
        <span class="logo-text">SurvAI</span>
      </div>

      <nav class="sidebar-nav">
        <router-link
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="nav-item"
          active-class="active"
          exact-active-class="active"
        >
          <component :is="item.icon" class="nav-icon" />
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-user">
        <div class="user-avatar">AD</div>
        <div class="user-info">
          <span class="user-name">Admin User</span>
          <span class="user-role">Admin</span>
        </div>
      </div>
    </aside>

    <!-- ── Main Content ── -->
    <div class="main-wrapper">

      <!-- Top Bar -->
      <header class="topbar">
        <span class="topbar-brand">SurvAI</span>
        <div class="topbar-actions">
          <button class="icon-btn"><MoonIcon /></button>
          <button class="icon-btn notif-btn">
            <BellIcon />
            <span class="notif-badge">3</span>
          </button>
          <button class="icon-btn" @click="$router.push('/')">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="page-body">

        <div class="page-header">
          <div>
            <h1 class="page-title">Survey Management</h1>
            <p class="page-subtitle">Manage the lifecycle of all your surveys</p>
          </div>
        </div>

        <!-- Search & Filter Bar -->
        <div class="filter-bar">
          <div class="search-wrapper">
            <span class="search-icon">&#128269;</span>
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search surveys, departments, or keywords..."
            />
          </div>
          <div class="filter-tabs">
            <button
              v-for="tab in tabs"
              :key="tab"
              class="tab-btn"
              :class="{ active: activeTab === tab }"
              @click="activeTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <p class="result-count">Showing {{ filteredSurveys.length }} of {{ surveys.length }} surveys</p>

        <!-- Survey List -->
        <div class="survey-list">
          <div class="survey-card" v-for="survey in filteredSurveys" :key="survey.id">
            <div class="survey-card-main">
              <div class="survey-tags-row">
                <span class="tag tag-category">{{ survey.category }}</span>
                <span class="tag" :class="'tag-' + survey.status.toLowerCase()">{{ survey.status }}</span>
              </div>
              <h3 class="survey-name">{{ survey.name }}</h3>
              <p class="survey-description">{{ survey.description }}</p>
              <div class="survey-dept-tags">
                <span class="tag tag-dept" v-for="dept in survey.departments" :key="dept">{{ dept }}</span>
              </div>
              <div class="survey-meta">
                <span v-if="survey.editedAt">&#9202; Edited: {{ survey.editedAt }}</span>
                <span v-if="survey.publishedAt">&#128196; Published: {{ survey.publishedAt }}</span>
                <span v-if="survey.deadline">&#128197; Deadline: {{ survey.deadline }}</span>
                <span v-if="survey.available">&#128197; Available: {{ survey.available }}</span>
              </div>
            </div>
            <div class="survey-card-actions">
              <button class="btn-action btn-edit">&#9998; Edit</button>
              <button class="btn-action btn-preview">&#128065; Preview</button>
              <button class="btn-action btn-more">&#8942;</button>
            </div>
          </div>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineComponent, h } from 'vue'

// ─── Icon factory ──────────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 17, height: 17,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
})

const LayoutDashboardIcon = mk([
  ['rect', { x: 3, y: 3, width: 7, height: 7 }],
  ['rect', { x: 14, y: 3, width: 7, height: 7 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7 }],
  ['rect', { x: 3, y: 14, width: 7, height: 7 }],
])
const ClipboardListIcon = mk([
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
  ['line', { x1: 9, y1: 12, x2: 15, y2: 12 }],
  ['line', { x1: 9, y1: 16, x2: 13, y2: 16 }],
])
const LayoutTemplateIcon = mk([
  ['rect', { x: 3, y: 3, width: 18, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1 }],
])
const ArchiveIcon = mk([
  ['polyline', { points: '21 8 21 21 3 21 3 8' }],
  ['rect', { x: 1, y: 3, width: 22, height: 5 }],
  ['line', { x1: 10, y1: 12, x2: 14, y2: 12 }],
])
const UsersIcon = mk([
  ['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }],
  ['circle', { cx: 9, cy: 7, r: 4 }],
  ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }],
  ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }],
])
const SettingsIcon = mk([
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' }],
])
const MoonIcon   = mk([['path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' }]])
const BellIcon   = mk([['path', { d: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' }], ['path', { d: 'M13.73 21a2 2 0 0 1-3.46 0' }]])
const LogOutIcon = mk([['path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }], ['polyline', { points: '16 17 21 12 16 7' }], ['line', { x1: 11, y1: 12, x2: 21, y2: 12 }]])

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = [
  { label: 'Dashboard',         icon: LayoutDashboardIcon, to: '/designer'          },
  { label: 'Survey Management', icon: ClipboardListIcon,   to: '/survey-management' },
  { label: 'Templates',         icon: LayoutTemplateIcon,  to: '/templates'         },
  { label: 'Archive',           icon: ArchiveIcon,         to: '/archive'           },
  { label: 'Users',             icon: UsersIcon,           to: '/users'             },
  { label: 'Settings',          icon: SettingsIcon,        to: '/designer-settings' },
]

// ─── Survey Data ──────────────────────────────────────────────────────────────
const searchQuery = ref('')
const activeTab = ref('All')
const tabs = ['All', 'Draft', 'Active', 'Paused', 'Closed', 'Archived']

const surveys = ref([
  {
    id: 1, category: 'Academic', status: 'Active',
    name: 'College of Computer Studies - Faculty Teaching Effectiveness',
    description: 'Evaluate faculty teaching methods and effectiveness',
    departments: ['Computer Studies'],
    editedAt: 'Jan 7, 2025, 10:30 AM',
    publishedAt: 'Jan 5, 2025, 9:00 AM',
    deadline: 'Feb 5, 2025',
    available: 'Jan 5, 2025 - Feb 5, 2025',
  },
  {
    id: 2, category: 'Non-Academic', status: 'Active',
    name: 'Library - Resource & Services Evaluation',
    description: 'Assess library resources and services',
    departments: ['Library'],
    editedAt: 'Jan 6, 2025, 2:20 PM',
    publishedAt: 'Jan 4, 2025, 11:00 AM',
    deadline: 'Feb 15, 2025',
    available: 'Jan 4, 2025 - Feb 15, 2025',
  },
  {
    id: 3, category: 'Academic', status: 'Draft',
    name: 'Student Satisfaction Survey - Spring 2025',
    description: 'Comprehensive student satisfaction survey',
    departments: ['Student Affairs'],
    editedAt: 'Jan 7, 2025, 8:15 AM',
    publishedAt: null, deadline: null, available: null,
  },
  {
    id: 4, category: 'Non-Academic', status: 'Closed',
    name: 'Campus Facilities Feedback - Fall 2024',
    description: 'Collect feedback on campus facilities and maintenance',
    departments: ['Administration'],
    editedAt: 'Dec 31, 2024, 5:00 PM',
    publishedAt: 'Dec 1, 2024, 9:00 AM',
    deadline: 'Dec 31, 2024',
    available: 'Dec 1, 2024 - Dec 31, 2024',
  },
  {
    id: 5, category: 'Academic', status: 'Paused',
    name: 'Online Learning Experience Survey',
    description: 'Evaluate virtual classroom tools and online engagement',
    departments: ['Academic Affairs'],
    editedAt: 'Jan 3, 2025, 1:00 PM',
    publishedAt: 'Jan 2, 2025, 10:00 AM',
    deadline: 'Feb 28, 2025',
    available: 'Jan 2, 2025 - Feb 28, 2025',
  },
  {
    id: 6, category: 'Non-Academic', status: 'Archived',
    name: 'Spring 2024 Alumni Survey',
    description: 'Annual alumni feedback and engagement survey',
    departments: ['Alumni Relations'],
    editedAt: 'Jun 30, 2024, 11:59 PM',
    publishedAt: 'Apr 1, 2024, 8:00 AM',
    deadline: 'Jun 30, 2024',
    available: 'Apr 1, 2024 - Jun 30, 2024',
  },
])

const filteredSurveys = computed(() => {
  let list = surveys.value
  if (activeTab.value !== 'All') {
    list = list.filter(s => s.status === activeTab.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.departments.some(d => d.toLowerCase().includes(q))
    )
  }
  return list
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Layout ── */
.app-layout {
  font-family: 'DM Sans', sans-serif;
  display: flex;
  min-height: 100vh;
  background: #f4f6fa;
  color: #1a2233;
}

/* ── Sidebar ── */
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

.logo-img { width: 36px; height: 36px; object-fit: contain; }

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
.nav-item:hover  { background: #f1f5fb; color: #2563eb; }
.nav-item.active { background: #2563eb; color: #fff; }

.nav-icon { flex-shrink: 0; }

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

/* ── Main Wrapper ── */
.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* ── Top Bar ── */
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 28px;
  height: 52px;
  background: #fff;
  border-bottom: 1px solid #e8edf4;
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

.notif-badge {
  position: absolute; top: 4px; right: 4px;
  background: #ef4444; color: #fff;
  font-size: 10px; font-weight: 700;
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}

/* ── Page Body ── */
.page-body {
  padding: 32px 40px;
  overflow-y: auto;
  flex: 1;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title { font-size: 1.75rem; font-weight: 700; color: #2b6cb0; }
.page-subtitle { font-size: 0.875rem; color: #718096; margin-top: 4px; }

/* ── Filter Bar ── */
.filter-bar {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 12px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  font-size: 0.9rem;
  color: #a0aec0;
}

.search-input {
  width: 100%;
  padding: 9px 12px 9px 36px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif;
  color: #1a2233;
  background-color: #ffffff;  /* ← add this */
  outline: none;
  transition: border-color 0.15s;
}
.search-input:focus { border-color: #2b6cb0; }
.search-input::placeholder { color: #a0aec0; }

.filter-tabs { display: flex; gap: 6px; flex-wrap: wrap; }

.tab-btn {
  padding: 6px 16px;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background: #fff;
  font-size: 0.83rem;
  font-weight: 500;
  color: #718096;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'DM Sans', sans-serif;
}
.tab-btn:hover  { background: #f1f5fb; color: #2b6cb0; }
.tab-btn.active { background: #2b6cb0; color: #fff; border-color: #2b6cb0; }

.result-count { font-size: 0.8rem; color: #a0aec0; margin-bottom: 16px; }

/* ── Survey List ── */
.survey-list { display: flex; flex-direction: column; gap: 14px; }

.survey-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  transition: box-shadow 0.15s;
}
.survey-card:hover { box-shadow: 0 2px 12px rgba(43,108,176,0.08); }

.survey-card-main { flex: 1; min-width: 0; }

.survey-tags-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }

.tag { font-size: 0.75rem; font-weight: 500; padding: 3px 10px; border-radius: 20px; }

.tag-category { background: #ebf8ff; color: #2b6cb0; border: 1px solid #bee3f8; }
.tag-active   { background: #2b6cb0; color: #fff; border: 1px solid #2b6cb0; }
.tag-draft    { background: #f7fafc; color: #718096; border: 1px solid #e2e8f0; }
.tag-paused   { background: #fffbeb; color: #b7791f; border: 1px solid #fbd38d; }
.tag-closed   { background: #fff5f5; color: #c53030; border: 1px solid #feb2b2; }
.tag-archived { background: #f0fff4; color: #276749; border: 1px solid #c6f6d5; }
.tag-dept     { background: #f0fff4; color: #276749; border: 1px solid #c6f6d5; }

.survey-name        { font-size: 1rem; font-weight: 600; color: #1a2233; margin-bottom: 5px; line-height: 1.4; }
.survey-description { font-size: 0.83rem; color: #718096; margin-bottom: 10px; }
.survey-dept-tags   { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }

.survey-meta {
  display: flex; flex-wrap: wrap; gap: 14px;
  font-size: 0.75rem; color: #a0aec0;
}

.survey-card-actions {
  display: flex; align-items: center; gap: 8px; flex-shrink: 0;
}

.btn-action {
  padding: 7px 14px; border-radius: 7px;
  font-size: 0.83rem; font-weight: 500; cursor: pointer;
  transition: background 0.15s, color 0.15s;
  font-family: 'DM Sans', sans-serif;
}
.btn-edit    { background: #fff; color: #1a2233; border: 1px solid #e2e8f0; }
.btn-edit:hover { background: #f7fafc; }
.btn-preview { background: #fff; color: #2b6cb0; border: 1px solid #bee3f8; }
.btn-preview:hover { background: #ebf8ff; }
.btn-more    { background: #fff; color: #718096; border: 1px solid #e2e8f0; font-size: 1rem; padding: 7px 10px; }
.btn-more:hover { background: #f7fafc; }

/* ── Responsive ── */
@media (max-width: 700px) {
  .survey-card { flex-direction: column; }
  .survey-card-actions { flex-direction: row; width: 100%; }
}

@media (max-width: 600px) {
  .sidebar   { display: none; }
  .page-body { padding: 20px 16px; }
}
</style>