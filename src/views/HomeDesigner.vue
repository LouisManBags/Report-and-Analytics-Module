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
          <button class="icon-btn" @click="showLogoutModal = true">
  <LogOutIcon />
  <span>Logout</span>
</button>
        </div>
      </header>

      <!-- Dashboard Body -->
      <main class="dashboard">

        <!-- Header -->
        <div class="dashboard-header">
          <div class="header-left">
            <h1 class="dashboard-title">Survey Designer Dashboard</h1>
            <p class="dashboard-subtitle">Overview of all surveys you have created</p>
          </div>
          <button class="btn-create" @click="showCreateModal = true">
            <span class="btn-icon">+</span> Create New Survey
          </button>
        </div>

        <!-- Status Cards -->
        <div class="status-cards">
          <div class="status-card" v-for="stat in statusStats" :key="stat.label">
            <div class="status-card-content">
              <span class="status-label">{{ stat.label }}</span>
              <span class="status-count">{{ stat.count }}</span>
            </div>
            <span class="status-icon" :class="'icon-' + stat.label.toLowerCase()" v-html="stat.emoji"></span>
          </div>
        </div>

        <!-- Middle Section -->
        <div class="middle-section">

          <!-- Action Required -->
          <div class="panel action-required-panel">
            <h2 class="panel-title">
              <span class="panel-title-icon">&#9432;</span>
              Action Required
            </h2>
            <div class="action-item" v-for="action in actionRequired" :key="action.id">
              <div class="action-item-left">
                <span class="action-doc-icon">&#128196;</span>
                <div>
                  <p class="action-name">{{ action.name }}</p>
                  <p class="action-status">{{ action.status }}</p>
                </div>
              </div>
              <a class="action-edit-link" href="#">Edit &rarr;</a>
            </div>
          </div>

          <!-- Upcoming Schedule -->
          <div class="panel schedule-panel">
            <h2 class="panel-title">
              <span class="panel-title-icon">&#128197;</span>
              Upcoming Schedule
            </h2>
            <div class="schedule-item" v-for="item in upcomingSchedule" :key="item.id">
              <div class="schedule-item-info">
                <p class="schedule-name">{{ item.name }}</p>
                <p class="schedule-date">
                  <span class="clock-icon">&#9202;</span> Ends {{ item.endDate }}
                </p>
              </div>
              <span class="badge-expired" v-if="item.expired">Expired</span>
            </div>
          </div>

        </div>

        <!-- Draft Surveys -->
        <div class="draft-section">
          <h2 class="section-title">Draft Surveys</h2>
          <div class="draft-grid">
            <div class="draft-card" v-for="draft in draftSurveys" :key="draft.id">
              <div class="draft-card-header">
                <span class="tag tag-category">{{ draft.category }}</span>
                <span class="tag tag-status">{{ draft.status }}</span>
              </div>
              <h3 class="draft-name">{{ draft.name }}</h3>
              <p class="draft-description">{{ draft.description }}</p>
              <div class="draft-tags">
                <span class="tag tag-dept" v-for="tag in draft.tags" :key="tag">{{ tag }}</span>
              </div>
              <p class="draft-meta">
                <span class="clock-icon">&#9202;</span> Last edited: {{ draft.lastEdited }}
              </p>
              <div class="draft-actions">
                <button class="btn-edit">&#9998; Edit</button>
                <button class="btn-preview">&#128065; Preview</button>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>

    <!-- ── Create Survey Modal ── -->
    <ShareRespondent
      v-if="showCreateModal"
      @close="showCreateModal = false"
      @continue="showCreateModal = false"
    />
<LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>
</template>

<script setup>
import { ref, defineComponent, h } from 'vue'
import { useRouter } from 'vue-router'  // ← add this
import ShareRespondent from '../views/Sharerespondent.vue'
import LogoutModal from '../views/logout.vue'

const router = useRouter()  // ← add this


function confirmLogout() {
  showLogoutModal.value = false
  router.push('/')
}

// ─── Icon factory ─────────────────────────────────────────────────────────────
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

// ─── Modal State ─────────────────────────────────────────────────────────────
const showCreateModal = ref(false)
const showLogoutModal = ref(false)  // ← add this
// ─── Nav ─────────────────────────────────────────────────────────────────────
const navItems = [
  { label: 'Dashboard',         icon: LayoutDashboardIcon, to: '/designer'          },
  { label: 'Survey Management', icon: ClipboardListIcon,   to: '/survey-management' },
  { label: 'Templates',         icon: LayoutTemplateIcon,  to: '/templates'         },
  { label: 'Archive',           icon: ArchiveIcon,         to: '/archive'           },
  { label: 'Users',             icon: UsersIcon,           to: '/users'             },
  { label: 'Settings',          icon: SettingsIcon,        to: '/designer-settings' },
]

// ─── Data ─────────────────────────────────────────────────────────────────────
const statusStats = ref([
  { label: 'Draft',    count: 1, emoji: '📄' },
  { label: 'Active',   count: 2, emoji: '📗' },
  { label: 'Closed',   count: 1, emoji: '📙' },
  { label: 'Archived', count: 1, emoji: '📄' },
])

const actionRequired = ref([
  { id: 1, name: 'Student Satisfaction Survey - Spring 2025', status: 'Not yet published' },
])

const upcomingSchedule = ref([
  { id: 1, name: 'College of Computer Studies - Faculty Teaching Effectiveness', endDate: 'Feb 5, 2025',  expired: true },
  { id: 2, name: 'Library - Resource & Services Evaluation',                     endDate: 'Feb 15, 2025', expired: true },
])

const draftSurveys = ref([
  {
    id: 1, category: 'Academic', status: 'Draft',
    name: 'Student Satisfaction Survey - Spring 2025',
    description: 'Comprehensive student satisfaction survey',
    tags: ['Student Affairs'], lastEdited: 'Jan 7, 2025, 8:15 AM',
  },
])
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
.nav-item:hover { background: #f1f5fb; color: #2563eb; }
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

/* ── Dashboard Body ── */
.dashboard {
  padding: 32px 40px;
  overflow-y: auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
}

.dashboard-title { font-size: 1.75rem; font-weight: 700; color: #2b6cb0; }
.dashboard-subtitle { font-size: 0.875rem; color: #718096; margin-top: 4px; }

.btn-create {
  display: flex; align-items: center; gap: 8px;
  background: #2b6cb0; color: #fff;
  border: none; border-radius: 8px;
  padding: 10px 20px; font-size: 0.9rem; font-weight: 600;
  cursor: pointer; white-space: nowrap; transition: background 0.2s;
}
.btn-create:hover { background: #2c5282; }

/* ── Status Cards ── */
.status-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.status-card {
  background: #fff; border: 1px solid #e2e8f0;
  border-radius: 10px; padding: 20px 24px;
  display: flex; justify-content: space-between; align-items: center;
}

.status-label { font-size: 0.8rem; color: #718096; display: block; margin-bottom: 4px; }
.status-count { font-size: 2rem; font-weight: 700; color: #1a2233; }
.status-icon  { font-size: 1.5rem; }

/* ── Middle Section ── */
.middle-section {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 20px;
  margin-bottom: 28px;
}

.panel {
  background: #fff; border: 1px solid #e2e8f0;
  border-radius: 10px; padding: 24px;
}

.panel-title {
  font-size: 1rem; font-weight: 600; color: #1a2233;
  display: flex; align-items: center; gap: 8px; margin-bottom: 16px;
}

.panel-title-icon { color: #718096; }

.action-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; border: 1px solid #e2e8f0;
  border-radius: 8px; margin-bottom: 10px;
}

.action-item-left { display: flex; align-items: center; gap: 12px; }
.action-doc-icon  { font-size: 1.1rem; color: #718096; }
.action-name      { font-size: 0.9rem; font-weight: 500; color: #1a2233; }
.action-status    { font-size: 0.78rem; color: #a0aec0; margin-top: 2px; }

.action-edit-link {
  font-size: 0.85rem; color: #2b6cb0;
  text-decoration: none; font-weight: 500; white-space: nowrap;
}
.action-edit-link:hover { text-decoration: underline; }

.schedule-item {
  display: flex; justify-content: space-between; align-items: flex-start;
  padding: 14px 0; border-bottom: 1px solid #f0f4f8;
}
.schedule-item:last-child { border-bottom: none; }

.schedule-name {
  font-size: 0.88rem; font-weight: 500; color: #1a2233;
  max-width: 220px; line-height: 1.4;
}
.schedule-date {
  font-size: 0.78rem; color: #a0aec0; margin-top: 4px;
  display: flex; align-items: center; gap: 4px;
}

.badge-expired {
  background: #e53e3e; color: #fff;
  font-size: 0.72rem; font-weight: 600;
  padding: 3px 9px; border-radius: 4px;
  white-space: nowrap; align-self: center;
}

/* ── Draft Section ── */
.section-title { font-size: 1.05rem; font-weight: 600; color: #1a2233; margin-bottom: 16px; }

.draft-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 340px));
  gap: 20px;
}

.draft-card {
  background: #fff; border: 1px solid #e2e8f0;
  border-radius: 10px; padding: 20px;
  display: flex; flex-direction: column; gap: 10px;
}

.draft-card-header { display: flex; justify-content: space-between; align-items: center; }

.tag { font-size: 0.75rem; font-weight: 500; padding: 3px 10px; border-radius: 20px; }
.tag-category { background: #ebf8ff; color: #2b6cb0; border: 1px solid #bee3f8; }
.tag-status   { background: #f7fafc; color: #718096; border: 1px solid #e2e8f0; }
.tag-dept     { background: #f0fff4; color: #276749; border: 1px solid #c6f6d5; }

.draft-name        { font-size: 1rem; font-weight: 600; color: #1a2233; line-height: 1.4; }
.draft-description { font-size: 0.83rem; color: #718096; }
.draft-tags        { display: flex; flex-wrap: wrap; gap: 6px; }
.draft-meta        { font-size: 0.78rem; color: #a0aec0; display: flex; align-items: center; gap: 4px; }
.draft-actions     { display: flex; gap: 10px; margin-top: 4px; }

.btn-edit, .btn-preview {
  flex: 1; padding: 9px 0; border-radius: 7px;
  font-size: 0.85rem; font-weight: 600; cursor: pointer;
  transition: background 0.18s, color 0.18s;
}
.btn-edit    { background: #fff; color: #1a2233; border: 1px solid #e2e8f0; }
.btn-edit:hover { background: #f7fafc; }
.btn-preview { background: #2b6cb0; color: #fff; border: none; }
.btn-preview:hover { background: #2c5282; }

/* ── Responsive ── */
@media (max-width: 900px) {
  .status-cards   { grid-template-columns: repeat(2, 1fr); }
  .middle-section { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .sidebar          { display: none; }
  .dashboard        { padding: 20px 16px; }
  .dashboard-header { flex-direction: column; gap: 16px; }
  .status-cards     { grid-template-columns: repeat(2, 1fr); }
}
</style>