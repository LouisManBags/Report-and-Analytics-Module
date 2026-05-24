<template>
  <div class="app-layout">

    <!-- ── Sidebar ── -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img src="../resources/SurvAI.png" alt="SurvAI Logo" class="logo-img" />
        <span class="logo-text">SurvAI</span>
      </div>

      <nav class="sidebar-nav">
        <a
          v-for="item in navItems"
          :key="item.label"
          href="#"
          class="nav-item"
          :class="{ active: item.active }"
          @click.prevent="navigate(item)"
        >
          <component :is="item.icon" class="nav-icon"></component>
          <span>{{ item.label }}</span>
        </a>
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

      <!-- Archive Body -->
      <main class="page-body">

        <div class="page-header">
          <h1 class="page-title">Archive</h1>
          <p class="page-subtitle">Access historical survey data and reports</p>
        </div>

        <!-- Search & Filters -->
        <div class="filter-panel">
          <div class="search-box">
            <span class="search-icon">&#128269;</span>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search archived surveys..."
              class="search-input"
            />
          </div>
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Year</label>
              <select v-model="filterYear" class="filter-select">
                <option value="">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Department</label>
              <select v-model="filterDept" class="filter-select">
                <option value="">All Departments</option>
                <option>Administration</option>
                <option>Academic Affairs</option>
                <option>Student Affairs</option>
                <option>IT Department</option>
                <option>Alumni Relations</option>
                <option>Library</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Survey Type</label>
              <select v-model="filterType" class="filter-select">
                <option value="">All Types</option>
                <option>Feedback</option>
                <option>Evaluation</option>
                <option>Satisfaction</option>
                <option>Research</option>
                <option>Assessment</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Results -->
        <div class="results-meta">
          <span class="archive-icon">&#128450;</span>
          <span>{{ filteredSurveys.length }} archived surveys found</span>
        </div>

        <div class="table-wrapper">
          <table class="archive-table">
            <thead>
              <tr>
                <th>Survey Title</th>
                <th>Department</th>
                <th>Type</th>
                <th>Closed Date</th>
                <th>Responses</th>
                <th>Response Rate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="survey in filteredSurveys" :key="survey.id">
                <td class="col-title">{{ survey.title }}</td>
                <td class="col-dept">{{ survey.department }}</td>
                <td>
                  <span class="badge-type">{{ survey.type }}</span>
                </td>
                <td class="col-date">{{ survey.closedDate }}</td>
                <td class="col-responses">{{ survey.responses }}</td>
                <td class="col-rate">
                  <div class="rate-bar-wrap">
                    <div class="rate-bar">
                      <div class="rate-fill" :style="{ width: survey.responseRate + '%' }"></div>
                    </div>
                    <span class="rate-pct">{{ survey.responseRate }}%</span>
                  </div>
                </td>
                <td class="col-actions">
                  <button class="action-btn" title="View">&#128065;</button>
                  <button class="action-btn" title="Download">&#11123;</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>

    <!-- Logout Modal -->
    <LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>
</template>

<script setup>
import { ref, computed, defineComponent, h } from 'vue'
import { useRouter } from 'vue-router'
import LogoutModal from '../views/logout.vue'

const router = useRouter()

// ─── Logout ───────────────────────────────────────────────────────────────────
const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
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

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = ref([
  { label: 'Dashboard',         icon: LayoutDashboardIcon, active: false, route: '/designer' },
  { label: 'Survey Management', icon: ClipboardListIcon,   active: false, route: '/survey-management' },
  { label: 'Templates',         icon: LayoutTemplateIcon,  active: false, route: '/templates' },
  { label: 'Archive',           icon: ArchiveIcon,         active: true,  route: '/archive' },
  { label: 'Users',             icon: UsersIcon,           active: false, route: '/users' },
  { label: 'Settings',          icon: SettingsIcon,        active: false, route: '/settings' },
])

function navigate(item) {
  navItems.value.forEach(n => (n.active = false))
  item.active = true
  router.push(item.route)
}

// ─── Filters ──────────────────────────────────────────────────────────────────
const searchQuery = ref('')
const filterYear  = ref('')
const filterDept  = ref('')
const filterType  = ref('')

const archivedSurveys = ref([
  { id: 1, title: 'Campus Facilities Feedback',   department: 'Administration',  type: 'Feedback',     closedDate: '12/31/2024', responses: 156, responseRate: 92 },
  { id: 2, title: 'Fall 2024 Course Evaluations', department: 'Academic Affairs', type: 'Evaluation',   closedDate: '12/20/2024', responses: 523, responseRate: 87 },
  { id: 3, title: 'Student Housing Survey',        department: 'Student Affairs',  type: 'Feedback',     closedDate: '11/30/2024', responses: 234, responseRate: 78 },
  { id: 4, title: 'IT Services Satisfaction',      department: 'IT Department',    type: 'Satisfaction', closedDate: '11/15/2024', responses: 189, responseRate: 84 },
  { id: 5, title: 'Spring 2024 Alumni Survey',     department: 'Alumni Relations', type: 'Research',     closedDate: '6/30/2024',  responses: 412, responseRate: 65 },
  { id: 6, title: 'Library Resources Assessment',  department: 'Library',          type: 'Assessment',   closedDate: '5/15/2024',  responses: 367, responseRate: 91 },
])

const filteredSurveys = computed(() => {
  return archivedSurveys.value.filter(s => {
    const q = searchQuery.value.toLowerCase()
    const matchQ    = !q || s.title.toLowerCase().includes(q) || s.department.toLowerCase().includes(q)
    const matchDept = !filterDept.value || s.department === filterDept.value
    const matchType = !filterType.value || s.type === filterType.value
    const matchYear = !filterYear.value || s.closedDate.includes(filterYear.value)
    return matchQ && matchDept && matchType && matchYear
  })
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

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
  display: flex; align-items: center; gap: 10px;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 36px; height: 36px; object-fit: contain; }
.logo-text { font-family: 'DM Serif Display', serif; font-size: 22px; color: #1e2b3c; }
.sidebar-nav { flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 16px 12px; }
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 8px;
  text-decoration: none; color: #64748b;
  font-size: 13.5px; font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover  { background: #f1f5fb; color: #2563eb; }
.nav-item.active { background: #2563eb; color: #fff; }
.nav-icon { flex-shrink: 0; }
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px 0;
  border-top: 1px solid #e8edf4;
}
.user-avatar {
  width: 34px; height: 34px; background: #2563eb; color: #fff;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.user-info { display: flex; flex-direction: column; }
.user-name { font-size: 13px; font-weight: 600; color: #1e2b3c; }
.user-role { font-size: 11px; color: #94a3b8; }

/* ── Main Wrapper ── */
.main-wrapper { flex: 1; display: flex; flex-direction: column; min-width: 0; }

/* ── Top Bar ── */
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 28px; height: 52px;
  background: #fff; border-bottom: 1px solid #e8edf4; flex-shrink: 0;
}
.topbar-brand { font-family: 'DM Serif Display', serif; font-size: 20px; color: #1e2b3c; }
.topbar-actions { display: flex; align-items: center; gap: 4px; }
.icon-btn {
  display: flex; align-items: center; gap: 6px;
  background: none; border: none; cursor: pointer;
  padding: 7px 10px; border-radius: 7px;
  color: #64748b; font-size: 13px; font-weight: 500;
  font-family: 'DM Sans', sans-serif; position: relative;
  transition: background 0.15s, color 0.15s;
}
.icon-btn:hover { background: #f1f5fb; color: #2563eb; }
.notif-badge {
  position: absolute; top: 4px; right: 4px;
  background: #ef4444; color: #fff; font-size: 10px; font-weight: 700;
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}

/* ── Page Body ── */
.page-body { padding: 32px 40px; overflow-y: auto; }

.page-header { margin-bottom: 24px; }
.page-title { font-size: 1.75rem; font-weight: 700; color: #2b6cb0; }
.page-subtitle { font-size: 0.875rem; color: #718096; margin-top: 4px; }

/* ── Filter Panel ── */
.filter-panel {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 10px;
  padding: 20px 24px; margin-bottom: 20px;
  display: flex; flex-direction: column; gap: 16px;
}
.search-box {
  display: flex; align-items: center; gap: 10px;
  border: 1px solid #e2e8f0; border-radius: 8px;
  padding: 0 14px; background: #f8fafc;
}
.search-icon { color: #a0aec0; font-size: 1rem; }
.search-input {
  flex: 1; border: none; background: transparent;
  padding: 10px 0; font-size: 0.9rem; color: #1a2233;
  font-family: 'DM Sans', sans-serif; outline: none;
}
.search-input::placeholder { color: #a0aec0; }
.filter-row { display: flex; gap: 16px; }
.filter-group { display: flex; flex-direction: column; gap: 4px; flex: 1; }
.filter-label { font-size: 0.78rem; color: #718096; font-weight: 500; }
.filter-select {
  border: 1px solid #e2e8f0; border-radius: 7px;
  padding: 8px 12px; font-size: 0.875rem;
  color: #1a2233; background: #fff;
  font-family: 'DM Sans', sans-serif; cursor: pointer; outline: none;
}

/* ── Results Meta ── */
.results-meta {
  display: flex; align-items: center; gap: 8px;
  font-size: 0.85rem; color: #718096; margin-bottom: 16px;
}
.archive-icon { font-size: 1rem; }

/* ── Table ── */
.table-wrapper {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;
}
.archive-table { width: 100%; border-collapse: collapse; }
.archive-table thead tr {
  background: #f8fafc; border-bottom: 1px solid #e2e8f0;
}
.archive-table th {
  padding: 12px 16px; text-align: left;
  font-size: 0.8rem; font-weight: 600; color: #64748b; white-space: nowrap;
}
.archive-table tbody tr { border-bottom: 1px solid #f0f4f8; }
.archive-table tbody tr:last-child { border-bottom: none; }
.archive-table tbody tr:hover { background: #f8fafc; }
.archive-table td { padding: 14px 16px; font-size: 0.875rem; color: #1a2233; }

.col-title { font-weight: 500; }
.col-dept  { color: #718096; }
.col-date  { color: #718096; white-space: nowrap; }
.col-responses { font-weight: 500; }

.badge-type {
  font-size: 0.75rem; font-weight: 500;
  padding: 3px 10px; border-radius: 4px;
  background: #f0f4f8; color: #64748b;
  border: 1px solid #e2e8f0;
}

.rate-bar-wrap { display: flex; align-items: center; gap: 10px; }
.rate-bar {
  width: 80px; height: 6px; background: #e2e8f0; border-radius: 3px; overflow: hidden;
}
.rate-fill { height: 100%; background: #2b6cb0; border-radius: 3px; }
.rate-pct { font-size: 0.82rem; color: #64748b; white-space: nowrap; }

.col-actions { display: flex; gap: 8px; }
.action-btn {
  background: none; border: none; cursor: pointer;
  font-size: 1rem; color: #718096; padding: 4px;
  border-radius: 5px; transition: color 0.15s, background 0.15s;
}
.action-btn:hover { color: #2b6cb0; background: #ebf8ff; }

@media (max-width: 900px) {
  .filter-row { flex-direction: column; }
}
@media (max-width: 600px) {
  .sidebar    { display: none; }
  .page-body  { padding: 20px 16px; }
}
</style>