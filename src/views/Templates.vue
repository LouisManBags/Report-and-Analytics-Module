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
            <h1 class="page-title">Survey Templates</h1>
            <p class="page-subtitle">Browse and reuse templates from previous surveys to accelerate your survey creation</p>
          </div>
          <span class="template-count">{{ templates.length }} templates</span>
        </div>

        <!-- Search & Filter -->
        <div class="search-filter-bar">
          <div class="search-wrapper">
            <span class="search-icon">&#128269;</span>
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search templates by title, description, or tags..."
            />
          </div>
          <div class="filter-dropdown">
            <button class="filter-btn" @click="showFilters = !showFilters">
              &#9783; Filters
              <span class="arrow">{{ showFilters ? '▲' : '▼' }}</span>
            </button>
            <div class="filter-panel" v-if="showFilters">
              <label class="filter-label">Category</label>
              <div class="filter-options">
                <button
                  v-for="cat in categories"
                  :key="cat"
                  class="tab-btn"
                  :class="{ active: activeCategory === cat }"
                  @click="activeCategory = cat"
                >{{ cat }}</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Template Grid -->
        <div class="template-grid">
          <div class="template-card" v-for="tpl in filteredTemplates" :key="tpl.id">
            <div class="tpl-header">
              <h3 class="tpl-name">{{ tpl.name }}</h3>
              <span class="tag" :class="tpl.category === 'Academic' ? 'tag-academic' : 'tag-nonacademic'">
                {{ tpl.category }}
              </span>
            </div>
            <p class="tpl-description">{{ tpl.description }}</p>
            <div class="tpl-meta">
              <span>&#128197; Created {{ tpl.created }}</span>
              <span>&#128100; Used {{ tpl.usedCount }} times</span>
              <span>&#128196; {{ tpl.questions }} questions &bull; ~{{ tpl.minutes }} min</span>
            </div>
            <div class="tpl-tags">
              <span class="badge" v-for="tag in tpl.tags" :key="tag">{{ tag }}</span>
              <span class="badge badge-more" v-if="tpl.moreTags">+{{ tpl.moreTags }}</span>
            </div>
            <div class="tpl-actions">
              <button class="btn-outline">&#128065; Preview</button>
              <button class="btn-solid">&#128196; Use Template</button>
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

// ─── Template Data ─────────────────────────────────────────────────────────────
const searchQuery    = ref('')
const showFilters    = ref(false)
const activeCategory = ref('All')
const categories     = ['All', 'Academic', 'Non-Academic']

const templates = ref([
  {
    id: 1, name: 'Faculty Teaching Effectiveness Survey', category: 'Academic',
    description: 'Comprehensive evaluation of teaching methods, classroom management, and student engagement',
    created: '1/15/2025', usedCount: 45, questions: 24, minutes: 8,
    tags: ['teaching', 'evaluation', 'faculty'], moreTags: 0,
  },
  {
    id: 2, name: 'Student Satisfaction Survey (CSAT/NPS)', category: 'Academic',
    description: 'Measure student satisfaction levels and Net Promoter Score across various touchpoints',
    created: '1/10/2025', usedCount: 38, questions: 18, minutes: 6,
    tags: ['satisfaction', 'nps', 'csat'], moreTags: 1,
  },
  {
    id: 3, name: 'Campus Safety & Security Assessment', category: 'Non-Academic',
    description: 'Evaluate campus safety measures, security protocols, and student safety perceptions',
    created: '1/8/2025', usedCount: 29, questions: 20, minutes: 7,
    tags: ['safety', 'security', 'campus'], moreTags: 0,
  },
  {
    id: 4, name: 'Library Services Feedback', category: 'Non-Academic',
    description: 'Assess library resources, staff assistance, facility conditions, and digital services',
    created: '1/5/2025', usedCount: 22, questions: 15, minutes: 5,
    tags: ['library', 'services', 'feedback'], moreTags: 0,
  },
  {
    id: 5, name: 'Online Learning Experience Survey', category: 'Academic',
    description: 'Evaluate virtual classroom tools, online engagement, and remote learning effectiveness',
    created: '1/3/2025', usedCount: 31, questions: 22, minutes: 7,
    tags: ['online', 'elearning', 'engagement'], moreTags: 0,
  },
  {
    id: 6, name: 'Cafeteria & Food Services Survey', category: 'Non-Academic',
    description: 'Gather feedback on food quality, menu variety, pricing, and dining facility cleanliness',
    created: '12/28/2024', usedCount: 17, questions: 12, minutes: 4,
    tags: ['cafeteria', 'food', 'dining'], moreTags: 0,
  },
  {
    id: 7, name: 'IT Services Satisfaction Survey', category: 'Non-Academic',
    description: 'Measure satisfaction with campus IT support, software access, and tech infrastructure',
    created: '12/20/2024', usedCount: 14, questions: 16, minutes: 5,
    tags: ['IT', 'tech', 'support'], moreTags: 0,
  },
  {
    id: 8, name: 'Alumni Engagement & Impact Survey', category: 'Academic',
    description: 'Track alumni career outcomes, engagement with the institution, and program satisfaction',
    created: '12/15/2024', usedCount: 9, questions: 28, minutes: 10,
    tags: ['alumni', 'engagement', 'impact'], moreTags: 0,
  },
])

const filteredTemplates = computed(() => {
  let list = templates.value
  if (activeCategory.value !== 'All') {
    list = list.filter(t => t.category === activeCategory.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some(tag => tag.toLowerCase().includes(q))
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

.template-count {
  font-size: 0.83rem;
  color: #718096;
  align-self: flex-start;
  margin-top: 6px;
  white-space: nowrap;
}

/* ── Search & Filter ── */
.search-filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  align-items: flex-start;
  position: relative;
}

.search-wrapper {
  flex: 1;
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
  padding: 10px 12px 10px 36px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif;
  color: #1a2233;
  background-color: #ffffff;
  outline: none;
  transition: border-color 0.15s;
}
.search-input:focus { border-color: #2b6cb0; }
.search-input::placeholder { color: #a0aec0; }

.filter-dropdown { position: relative; }

.filter-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background-color: #ffffff;
  font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif;
  color: #1a2233;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s;
}
.filter-btn:hover { border-color: #2b6cb0; color: #2b6cb0; }

.arrow { font-size: 0.7rem; color: #a0aec0; }

.filter-panel {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px;
  min-width: 220px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  z-index: 20;
}

.filter-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #718096;
  display: block;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.filter-options { display: flex; flex-direction: column; gap: 6px; }

.tab-btn {
  padding: 7px 14px;
  border-radius: 7px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  font-size: 0.83rem;
  font-weight: 500;
  color: #718096;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'DM Sans', sans-serif;
  text-align: left;
}
.tab-btn:hover  { background: #f1f5fb; color: #2b6cb0; }
.tab-btn.active { background: #2b6cb0; color: #fff; border-color: #2b6cb0; }

/* ── Template Grid ── */
.template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.template-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: box-shadow 0.15s;
}
.template-card:hover { box-shadow: 0 4px 16px rgba(43,108,176,0.1); }

.tpl-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.tpl-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a2233;
  line-height: 1.4;
  flex: 1;
}

.tag {
  font-size: 0.72rem;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 20px;
  white-space: nowrap;
  flex-shrink: 0;
}

.tag-academic    { background: #2b6cb0; color: #fff; }
.tag-nonacademic { background: #e2e8f0; color: #4a5568; }

.tpl-description {
  font-size: 0.83rem;
  color: #718096;
  line-height: 1.5;
}

.tpl-meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.75rem;
  color: #a0aec0;
}

.tpl-tags { display: flex; flex-wrap: wrap; gap: 6px; }

.badge {
  font-size: 0.72rem;
  padding: 3px 9px;
  border-radius: 20px;
  background: #f1f5fb;
  color: #4a5568;
  border: 1px solid #e2e8f0;
}

.badge-more { background: #e2e8f0; color: #718096; }

.tpl-actions { display: flex; gap: 10px; margin-top: 4px; }

.btn-outline, .btn-solid {
  flex: 1;
  padding: 9px 0;
  border-radius: 7px;
  font-size: 0.83rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  font-family: 'DM Sans', sans-serif;
}

.btn-outline { background-color: #ffffff; color: #2b6cb0; border: 1px solid #bee3f8; }
.btn-outline:hover { background: #ebf8ff; }
.btn-solid   { background: #2b6cb0; color: #fff; border: none; }
.btn-solid:hover { background: #2c5282; }

/* ── Responsive ── */
@media (max-width: 900px) {
  .template-grid { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
}

@media (max-width: 600px) {
  .sidebar   { display: none; }
  .page-body { padding: 20px 16px; }
}
</style>