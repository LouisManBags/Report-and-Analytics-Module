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
          <button class="icon-btn" @click="showLogoutModal = true">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="page-body">

        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">Archive</h1>
          <p class="page-subtitle">Access historical survey data and reports</p>
        </div>

        <!-- Search + Filters Card -->
        <div class="filter-card">
          <div class="search-wrap">
            <SearchIcon class="search-icon" />
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search archived surveys..."
            />
          </div>
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Year</label>
              <select class="filter-select" v-model="selectedYear">
                <option>All Years</option>
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Department</label>
              <select class="filter-select" v-model="selectedDept">
                <option>All Departments</option>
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
              <select class="filter-select" v-model="selectedType">
                <option>All Types</option>
                <option>Feedback</option>
                <option>Evaluation</option>
                <option>Satisfaction</option>
                <option>Research</option>
                <option>Assessment</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Result Count -->
        <div class="result-count-row">
          <ArchiveIcon class="result-icon" />
          <span>{{ filteredSurveys.length }} archived surveys found</span>
        </div>

        <!-- Table Card -->
        <div class="table-card">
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
              <tr v-for="s in filteredSurveys" :key="s.id">
                <td class="col-title">{{ s.title }}</td>
                <td class="col-dept">{{ s.department }}</td>
                <td>
                  <span class="type-badge" :class="s.type.toLowerCase()">{{ s.type }}</span>
                </td>
                <td class="col-date">{{ s.closedDate }}</td>
                <td class="col-responses">{{ s.responses }}</td>
                <td class="col-rate">
                  <div class="rate-wrap">
                    <div class="rate-bar-bg">
                      <div
                        class="rate-bar-fill"
                        :style="{ width: s.responseRate + '%' }"
                        :class="rateColor(s.responseRate)"
                      ></div>
                    </div>
                    <span class="rate-pct">{{ s.responseRate }}%</span>
                  </div>
                </td>
                <td class="col-actions">
                  <button class="action-btn" title="View"><EyeIcon /></button>
                  <button class="action-btn" title="Download"><DownloadIcon /></button>
                </td>
              </tr>
              <tr v-if="filteredSurveys.length === 0">
                <td colspan="7" class="empty-row">
                  <div class="empty-state">
                    <ArchiveIcon class="empty-icon" />
                    <span>No archived surveys match your filters.</span>
                  </div>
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
import { useRoute } from 'vue-router'
import LogoutModal from '../views/logout.vue'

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
const EyeIcon             = mk([['path',{d:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'}],['circle',{cx:12,cy:12,r:3}]])
const DownloadIcon        = mk([['path',{d:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'}],['polyline',{points:'7 10 12 15 17 10'}],['line',{x1:12,y1:15,x2:12,y2:3}]])

// ─── Route & Nav ──────────────────────────────────────────────────────────────
const route = useRoute()

const navItems = ref([
  { label: 'Dashboard',            icon: LayoutDashboardIcon, to: '/analyst'            },
  { label: 'Survey Responses',     icon: ClipboardListIcon,   to: '/survey-responses'   },
  { label: 'Department Standings', icon: AwardIcon,           to: '/department-standing' },
  { label: 'Archive',              icon: ArchiveIcon,         to: '/analyst-archive'    },
  { label: 'Users',                icon: UsersIcon,           to: '/analyst-user'       },
  { label: 'Settings',             icon: SettingsIcon,        to: '/analyst-settings'   },
])

function isActive(item) {
  return route.path === item.to
}

// ─── Logout ───────────────────────────────────────────────────────────────────
const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
}

// ─── Filters ──────────────────────────────────────────────────────────────────
const searchQuery  = ref('')
const selectedYear = ref('All Years')
const selectedDept = ref('All Departments')
const selectedType = ref('All Types')

// ─── Surveys Data ─────────────────────────────────────────────────────────────
const surveys = ref([
  { id: 1, title: 'Campus Facilities Feedback',   department: 'Administration',   type: 'Feedback',     closedDate: '12/31/2024', responses: 156, responseRate: 92, year: '2024' },
  { id: 2, title: 'Fall 2024 Course Evaluations', department: 'Academic Affairs', type: 'Evaluation',   closedDate: '12/20/2024', responses: 523, responseRate: 87, year: '2024' },
  { id: 3, title: 'Student Housing Survey',        department: 'Student Affairs',  type: 'Feedback',     closedDate: '11/30/2024', responses: 234, responseRate: 78, year: '2024' },
  { id: 4, title: 'IT Services Satisfaction',      department: 'IT Department',    type: 'Satisfaction', closedDate: '11/15/2024', responses: 189, responseRate: 84, year: '2024' },
  { id: 5, title: 'Spring 2024 Alumni Survey',     department: 'Alumni Relations', type: 'Research',     closedDate: '6/30/2024',  responses: 412, responseRate: 65, year: '2024' },
  { id: 6, title: 'Library Resources Assessment',  department: 'Library',          type: 'Assessment',   closedDate: '5/15/2024',  responses: 367, responseRate: 91, year: '2024' },
  { id: 7, title: 'Faculty Performance Review',    department: 'Academic Affairs', type: 'Evaluation',   closedDate: '12/15/2023', responses: 489, responseRate: 88, year: '2023' },
  { id: 8, title: 'Student Services Feedback',     department: 'Student Affairs',  type: 'Feedback',     closedDate: '10/31/2023', responses: 301, responseRate: 73, year: '2023' },
  { id: 9, title: 'Campus Safety Survey',          department: 'Administration',   type: 'Research',     closedDate: '8/15/2023',  responses: 278, responseRate: 80, year: '2023' },
])

const filteredSurveys = computed(() => {
  return surveys.value.filter(s => {
    const q = searchQuery.value.toLowerCase()
    const matchSearch = !q ||
      s.title.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q) ||
      s.type.toLowerCase().includes(q)
    const matchYear = selectedYear.value === 'All Years' || s.year === selectedYear.value
    const matchDept = selectedDept.value === 'All Departments' || s.department === selectedDept.value
    const matchType = selectedType.value === 'All Types' || s.type === selectedType.value
    return matchSearch && matchYear && matchDept && matchType
  })
})

function rateColor(rate) {
  if (rate >= 85) return 'high'
  if (rate >= 70) return 'mid'
  return 'low'
}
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
  width: 220px; min-width: 220px;
  background: #fff;
  border-right: 1px solid #e8edf4;
  display: flex; flex-direction: column;
  padding: 24px 0 20px;
}
.sidebar-logo {
  display: flex; align-items: center; gap: 10px;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 32px; height: 32px; object-fit: contain; }
.logo-text {
  font-family: 'DM Serif Display', serif;
  font-size: 22px; color: #1e2b3c;
}
.sidebar-nav {
  flex: 1; display: flex; flex-direction: column;
  gap: 2px; padding: 16px 12px;
}
.nav-item {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 8px;
  text-decoration: none; color: #64748b;
  font-size: 13.5px; font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover { background: #f1f5fb; color: #2563eb; }
.nav-item.active {
  background: #2563eb; color: #fff;
  box-shadow: inset 3px 0 0 #93c5fd;
}
.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0; top: 0;
  height: 100%; width: 3px;
  background: #fff;
  border-radius: 0 2px 2px 0;
}
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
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
.main-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar {
  background: #fff; border-bottom: 1px solid #e8edf4;
  height: 52px; display: flex; align-items: center;
  justify-content: space-between; padding: 0 28px; flex-shrink: 0;
}
.topbar-brand {
  font-family: 'DM Serif Display', serif;
  font-size: 20px; color: #1e2b3c;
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
  flex: 1; overflow-y: auto;
  padding: 28px 32px;
  display: flex; flex-direction: column; gap: 18px;
}
.page-body::-webkit-scrollbar { width: 5px; }
.page-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header { margin-bottom: 2px; }
.page-title { font-size: 22px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Filter Card ─────────────────────────────────────────── */
.filter-card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; padding: 18px 22px;
  display: flex; flex-direction: column; gap: 16px;
}
.search-wrap {
  display: flex; align-items: center; gap: 10px;
  border: 1px solid #e8edf4; border-radius: 8px;
  padding: 10px 14px; background: #fff;
  transition: border-color 0.15s;
}
.search-wrap:focus-within { border-color: #2563eb; }
.search-icon { color: #94a3b8; flex-shrink: 0; }
.search-input {
  flex: 1; border: none; background: transparent;
  font-family: 'DM Sans', sans-serif; font-size: 14px;
  color: #1e2b3c; outline: none;
}
.search-input::placeholder { color: #b0bdd0; }
.filter-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.filter-group { display: flex; flex-direction: column; gap: 5px; }
.filter-label { font-size: 12px; font-weight: 600; color: #64748b; }
.filter-select {
  border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 9px 32px 9px 12px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") no-repeat right 10px center;
  appearance: none; cursor: pointer; outline: none;
  transition: border-color 0.15s;
}
.filter-select:focus { border-color: #2563eb; }

/* ─── Result Count ────────────────────────────────────────── */
.result-count-row {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: #64748b; font-weight: 500;
}
.result-icon { color: #94a3b8; width: 16px; height: 16px; }

/* ─── Table Card ──────────────────────────────────────────── */
.table-card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; overflow: hidden;
}
.archive-table { width: 100%; border-collapse: collapse; }
.archive-table thead tr { background: #f8fafd; border-bottom: 2px solid #e8edf4; }
.archive-table th {
  padding: 13px 16px; text-align: left;
  font-size: 12px; font-weight: 700; color: #64748b;
  text-transform: uppercase; letter-spacing: 0.04em; white-space: nowrap;
}
.archive-table tbody tr { border-bottom: 1px solid #f1f5fb; transition: background 0.12s; }
.archive-table tbody tr:last-child { border-bottom: none; }
.archive-table tbody tr:hover { background: #f8fafd; }
.archive-table td { padding: 14px 16px; font-size: 13.5px; color: #1e2b3c; vertical-align: middle; }

.col-title     { font-weight: 600; color: #1e2b3c; }
.col-dept      { color: #5b8fd4; font-weight: 500; }
.col-date      { color: #64748b; white-space: nowrap; }
.col-responses { font-weight: 600; }

.type-badge {
  display: inline-block; padding: 3px 10px;
  border-radius: 5px; font-size: 12px; font-weight: 600; white-space: nowrap;
}
.type-badge.feedback     { background: #dbeafe; color: #1d4ed8; }
.type-badge.evaluation   { background: #fef9c3; color: #a16207; }
.type-badge.satisfaction { background: #d1fae5; color: #065f46; }
.type-badge.research     { background: #ede9fe; color: #6d28d9; }
.type-badge.assessment   { background: #fce7f3; color: #9d174d; }

.col-rate { min-width: 160px; }
.rate-wrap { display: flex; align-items: center; gap: 10px; }
.rate-bar-bg {
  flex: 1; height: 7px; background: #e8edf4;
  border-radius: 99px; overflow: hidden; min-width: 80px;
}
.rate-bar-fill { height: 100%; border-radius: 99px; transition: width 0.5s ease; }
.rate-bar-fill.high { background: #2563eb; }
.rate-bar-fill.mid  { background: #64748b; }
.rate-bar-fill.low  { background: #94a3b8; }
.rate-pct { font-size: 13px; font-weight: 700; color: #1e2b3c; white-space: nowrap; min-width: 34px; }

.col-actions { white-space: nowrap; }
.action-btn {
  background: none; border: none; cursor: pointer;
  padding: 6px 8px; border-radius: 7px; color: #94a3b8;
  transition: background 0.15s, color 0.15s;
  display: inline-flex; align-items: center;
}
.action-btn:hover { background: #f1f5fb; color: #2563eb; }

/* ─── Empty State ─────────────────────────────────────────── */
.empty-row { padding: 0 !important; }
.empty-state {
  display: flex; flex-direction: column; align-items: center;
  gap: 10px; padding: 48px 0; color: #94a3b8; font-size: 14px;
}
.empty-icon { width: 36px; height: 36px; color: #c7d8f8; }
</style>