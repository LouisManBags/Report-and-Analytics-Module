<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img :src="survAILogo" alt="SurvAI Logo" class="logo-img" />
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
        <div class="user-avatar">RE</div>
        <div class="user-info">
          <span class="user-name">Respondent</span>
          <span class="user-role">Respondent</span>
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
            <span class="notif-badge">2</span>
          </button>
          <button class="icon-btn" @click="showLogoutModal = true">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="dashboard-body">

        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">Archive</h1>
          <p class="page-subtitle">Access historical survey data and reports</p>
        </div>

        <!-- Search + Filters Card -->
        <div class="filter-card">
          <!-- Search -->
          <div class="search-wrap">
            <SearchIcon class="search-icon" />
            <input
              v-model="searchQuery"
              class="search-input"
              placeholder="Search archived surveys..."
            />
          </div>

          <!-- Dropdowns -->
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Year</label>
              <select class="filter-select" v-model="selectedYear">
                <option>All Years</option>
                <option>2025</option>
                <option>2024</option>
                <option>2023</option>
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

        <!-- Results Count -->
        <div class="results-count">
          <ArchiveIcon class="results-icon" />
          <span>{{ filteredSurveys.length }} archived surveys found</span>
        </div>

        <!-- Table -->
        <div class="table-card">
          <table class="survey-table">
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
              <tr v-for="s in filteredSurveys" :key="s.title">
                <td class="td-title">{{ s.title }}</td>
                <td class="td-dept">{{ s.department }}</td>
                <td>
                  <span class="type-badge" :class="typeBadgeClass(s.type)">{{ s.type }}</span>
                </td>
                <td class="td-date">{{ s.closedDate }}</td>
                <td class="td-responses">{{ s.responses }}</td>
                <td class="td-rate">
                  <div class="rate-wrap">
                    <div class="rate-bar-bg">
                      <div class="rate-bar-fill" :style="{ width: s.responseRate + '%' }"></div>
                    </div>
                    <span class="rate-pct">{{ s.responseRate }}%</span>
                  </div>
                </td>
                <td class="td-actions">
                  <button class="action-btn" title="View"><EyeIcon /></button>
                  <button class="action-btn" title="Download"><DownloadIcon /></button>
                </td>
              </tr>
              <tr v-if="filteredSurveys.length === 0">
                <td colspan="7" class="no-results">No archived surveys match your filters.</td>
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
import survAILogo from '@/resources/SurvAI.png'
import LogoutModal from '@/views/logout.vue'

// ─── Icon factory ─────────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
})

const GridIcon     = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const AwardIcon    = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const CheckIcon    = mk([['polyline',{points:'20 6 9 17 4 12'}]])
const HelpIcon     = mk([['circle',{cx:12,cy:12,r:10}],['path',{d:'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'}],['line',{x1:12,y1:17,x2:'12.01',y2:17}]])
const UserIcon     = mk([['path',{d:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'}],['circle',{cx:12,cy:7,r:4}]])
const MoonIcon     = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon     = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon   = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const SearchIcon   = mk([['circle',{cx:11,cy:11,r:8}],['line',{x1:21,y1:21,x2:'16.65',y2:'16.65'}]])
const ArchiveIcon  = mk([['polyline',{points:'21 8 21 21 3 21 3 8'}],['rect',{x:1,y:3,width:22,height:5}],['line',{x1:10,y1:12,x2:14,y2:12}]])
const EyeIcon      = mk([['path',{d:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'}],['circle',{cx:12,cy:12,r:3}]])
const DownloadIcon = mk([['path',{d:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'}],['polyline',{points:'7 10 12 15 17 10'}],['line',{x1:12,y1:15,x2:12,y2:3}]])

// ─── Route ────────────────────────────────────────────────────────────────────
const route = useRoute()

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = ref([
  { label: 'My Surveys',      icon: GridIcon,  to: '/home'           },
  { label: 'My Badges',       icon: AwardIcon, to: '/mybadges'       },
  { label: 'Completed',       icon: CheckIcon, to: '/completed'      },
  { label: 'Help & Guidance', icon: HelpIcon,  to: '/helpandguidance'},
  { label: 'My Profile',      icon: UserIcon,  to: '/myprofile'      },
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
  { title: 'Campus Facilities Feedback',  department: 'Administration',   type: 'Feedback',    closedDate: '12/31/2024', responses: 156, responseRate: 92 },
  { title: 'Fall 2024 Course Evaluations',department: 'Academic Affairs', type: 'Evaluation',  closedDate: '12/20/2024', responses: 523, responseRate: 87 },
  { title: 'Student Housing Survey',      department: 'Student Affairs',  type: 'Feedback',    closedDate: '11/30/2024', responses: 234, responseRate: 78 },
  { title: 'IT Services Satisfaction',    department: 'IT Department',    type: 'Satisfaction',closedDate: '11/15/2024', responses: 189, responseRate: 84 },
  { title: 'Spring 2024 Alumni Survey',   department: 'Alumni Relations', type: 'Research',    closedDate: '6/30/2024',  responses: 412, responseRate: 65 },
  { title: 'Library Resources Assessment',department: 'Library',          type: 'Assessment',  closedDate: '5/15/2024',  responses: 367, responseRate: 91 },
])

// ─── Filtered ─────────────────────────────────────────────────────────────────
const filteredSurveys = computed(() => {
  return surveys.value.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchDept   = selectedDept.value === 'All Departments' || s.department === selectedDept.value
    const matchType   = selectedType.value === 'All Types'       || s.type === selectedType.value
    const matchYear   = selectedYear.value === 'All Years'       || s.closedDate.includes(selectedYear.value)
    return matchSearch && matchDept && matchType && matchYear
  })
})

// ─── Type badge class ─────────────────────────────────────────────────────────
function typeBadgeClass(type) {
  const map = {
    Feedback:    'badge-feedback',
    Evaluation:  'badge-evaluation',
    Satisfaction:'badge-satisfaction',
    Research:    'badge-research',
    Assessment:  'badge-assessment',
  }
  return map[type] || ''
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
  display: flex; align-items: center; justify-content: center;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 48px; height: 48px; object-fit: contain; }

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
.nav-item.active { background: #2563eb; color: #fff; }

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
.topbar-brand { font-family: 'DM Serif Display', serif; font-size: 20px; color: #1e2b3c; }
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

/* ─── Body ────────────────────────────────────────────────── */
.dashboard-body {
  flex: 1; overflow-y: auto;
  padding: 28px 32px;
  display: flex; flex-direction: column; gap: 16px;
}
.dashboard-body::-webkit-scrollbar { width: 5px; }
.dashboard-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header { margin-bottom: 4px; }
.page-title { font-size: 24px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Filter Card ─────────────────────────────────────────── */
.filter-card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; padding: 20px 24px;
  display: flex; flex-direction: column; gap: 16px;
}

.search-wrap {
  display: flex; align-items: center; gap: 10px;
  border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 10px 14px; background: #fff;
  transition: border-color 0.15s;
}
.search-wrap:focus-within { border-color: #2563eb; }
.search-icon { color: #94a3b8; flex-shrink: 0; }
.search-input {
  border: none; outline: none; flex: 1;
  font-size: 14px; font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  background: transparent;
}
.search-input::placeholder { color: #94a3b8; }

.filter-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
.filter-group { display: flex; flex-direction: column; gap: 6px; }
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

/* ─── Results Count ───────────────────────────────────────── */
.results-count {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: #64748b; font-weight: 500;
}
.results-icon { color: #94a3b8; }

/* ─── Table Card ──────────────────────────────────────────── */
.table-card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; overflow: hidden;
}

.survey-table { width: 100%; border-collapse: collapse; }
.survey-table thead tr {
  background: #f8fafd;
  border-bottom: 1px solid #e8edf4;
}
.survey-table th {
  padding: 12px 16px;
  font-size: 12px; font-weight: 700; color: #64748b;
  text-align: left; white-space: nowrap;
}
.survey-table td {
  padding: 14px 16px;
  font-size: 13.5px; color: #1e2b3c;
  border-bottom: 1px solid #f1f5fb;
  vertical-align: middle;
}
.survey-table tbody tr:last-child td { border-bottom: none; }
.survey-table tbody tr:hover td { background: #f8fafd; }

.td-title { font-weight: 600; color: #1e2b3c; }
.td-dept  { color: #64748b; font-size: 13px; }
.td-date  { color: #64748b; white-space: nowrap; }
.td-responses { font-weight: 600; }

/* ─── Type Badge ──────────────────────────────────────────── */
.type-badge {
  display: inline-block; padding: 3px 10px; border-radius: 5px;
  font-size: 11.5px; font-weight: 600; white-space: nowrap;
}
.badge-feedback    { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
.badge-evaluation  { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }
.badge-satisfaction{ background: #faf5ff; color: #7c3aed; border: 1px solid #ddd6fe; }
.badge-research    { background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; }
.badge-assessment  { background: #f0f9ff; color: #0369a1; border: 1px solid #bae6fd; }

/* ─── Response Rate ───────────────────────────────────────── */
.td-rate { min-width: 140px; }
.rate-wrap { display: flex; align-items: center; gap: 10px; }
.rate-bar-bg {
  flex: 1; height: 7px; background: #e8edf4;
  border-radius: 99px; overflow: hidden;
}
.rate-bar-fill {
  height: 100%; background: #2563eb;
  border-radius: 99px; transition: width 0.4s ease;
}
.rate-pct { font-size: 13px; font-weight: 600; color: #1e2b3c; white-space: nowrap; }

/* ─── Actions ─────────────────────────────────────────────── */
.td-actions { display: flex; align-items: center; gap: 8px; }
.action-btn {
  display: flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; border-radius: 7px;
  border: none; background: none; cursor: pointer;
  color: #64748b; transition: background 0.15s, color 0.15s;
}
.action-btn:hover { background: #f1f5fb; color: #2563eb; }

/* ─── No Results ──────────────────────────────────────────── */
.no-results {
  text-align: center; color: #94a3b8;
  font-size: 14px; padding: 40px !important;
}
</style>