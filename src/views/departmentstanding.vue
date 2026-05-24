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
          <h1 class="page-title">Department Badge Standings</h1>
          <p class="page-subtitle">Monitor department achievements and participation</p>
        </div>

        <!-- Stat Cards Row -->
        <div class="stat-cards">
          <div class="stat-card">
            <div class="stat-body">
              <span class="stat-label">Total Surveys</span>
              <span class="stat-value">48</span>
            </div>
            <div class="stat-icon-wrap">
              <FileTextIcon />
            </div>
          </div>
          <div class="stat-card highlight">
            <div class="stat-body">
              <span class="stat-label">Active Departments</span>
              <span class="stat-value">6</span>
            </div>
            <div class="stat-icon-wrap">
              <BuildingIcon />
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-body">
              <span class="stat-label">Total Badges Awarded</span>
              <span class="stat-value">14</span>
            </div>
            <div class="stat-icon-wrap">
              <AwardStatIcon />
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div class="filter-card">
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Survey Cycle</label>
              <select class="filter-select" v-model="selectedCycle">
                <option>All Survey Cycles</option>
                <option>CSAT Survey - Fall 2025</option>
                <option>NPS Survey - Spring 2025</option>
                <option>NPS Survey - Fall 2025</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Department</label>
              <select class="filter-select" v-model="selectedDept">
                <option>All Departments</option>
                <option>SCIS</option>
                <option>CCJE</option>
                <option>CEA</option>
                <option>CAS</option>
                <option>CON</option>
                <option>CBA</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Department Rankings -->
        <h2 class="rankings-heading">Department Rankings</h2>

        <div class="rankings-list">
          <div
            v-for="dept in filteredDepartments"
            :key="dept.rank"
            class="dept-card"
          >
            <!-- Rank + Name Row -->
            <div class="dept-header">
              <div class="rank-badge" :class="'rank-' + dept.rank">
                #{{ dept.rank }}
              </div>
              <div class="dept-info">
                <span class="dept-name">{{ dept.name }}</span>
                <span class="dept-badge-count">{{ dept.badges.length }} badge{{ dept.badges.length !== 1 ? 's' : '' }} earned</span>
              </div>
              <div class="dept-badge-icons">
                <span
                  v-for="(icon, i) in dept.badgeIconCounts"
                  :key="i"
                  class="badge-icon-count"
                  :class="icon.type"
                >
                  <component :is="icon.icon" class="bic-icon" />
                  {{ icon.count }}
                </span>
              </div>
            </div>

            <!-- Badge Cards Grid -->
            <div class="badge-grid">
              <div
                v-for="badge in dept.badges"
                :key="badge.title"
                class="badge-card"
                :class="badge.color"
              >
                <div class="badge-card-icon" :class="badge.color + '-icon'">
                  <component :is="badge.icon" class="bc-icon" />
                </div>
                <div class="badge-card-body">
                  <p class="badge-title">{{ badge.title }}</p>
                  <p class="badge-survey">{{ badge.survey }}</p>
                  <p class="badge-detail"><strong>Basis:</strong> {{ badge.basis }}</p>
                  <p class="badge-detail"><strong>Metric:</strong> {{ badge.metric }}</p>
                  <p class="badge-date">{{ badge.date }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty state -->
        <div v-if="filteredDepartments.length === 0" class="empty-state">
          <AwardStatIcon class="empty-icon" />
          <p>No departments match the selected filters.</p>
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
const FileTextIcon        = mk([['path',{d:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'}],['polyline',{points:'14 2 14 8 20 8'}],['line',{x1:16,y1:13,x2:8,y2:13}],['line',{x1:16,y1:17,x2:8,y2:17}]])
const BuildingIcon        = mk([['rect',{x:2,y:3,width:20,height:18,rx:2}],['line',{x1:8,y1:21,x2:8,y2:3}],['line',{x1:16,y1:21,x2:16,y2:3}]])
const AwardStatIcon       = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const TrophyIcon          = mk([['path',{d:'M6 9H4.5a2.5 2.5 0 0 1 0-5H6'}],['path',{d:'M18 9h1.5a2.5 2.5 0 0 0 0-5H18'}],['path',{d:'M4 22h16'}],['path',{d:'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22'}],['path',{d:'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22'}],['path',{d:'M18 2H6v7a6 6 0 0 0 12 0V2z'}]])
const ZapIcon             = mk([['polygon',{points:'13 2 3 14 12 14 11 22 21 10 12 10 13 2'}]])
const TrendingUpIcon      = mk([['polyline',{points:'23 6 13.5 15.5 8.5 10.5 1 18'}],['polyline',{points:'17 6 23 6 23 12'}]])
const UserCheckIcon       = mk([['path',{d:'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'}],['circle',{cx:8.5,cy:7,r:4}],['polyline',{points:'17 11 19 13 23 9'}]])

// ─── Route & Nav ──────────────────────────────────────────────────────────────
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
  return route.path === item.to
}

// ─── Filters ──────────────────────────────────────────────────────────────────
const selectedCycle = ref('All Survey Cycles')
const selectedDept  = ref('All Departments')

// ─── Data ─────────────────────────────────────────────────────────────────────
const departments = ref([
  {
    rank: 1,
    name: 'School of Computer and Information Sciences (SCIS)',
    abbr: 'SCIS',
    badgeIconCounts: [
      { type: 'gold',   icon: TrophyIcon,   count: 2 },
      { type: 'silver', icon: UserCheckIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Most Responsive Department',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Highest response rate percentage across all departments',
        metric: '98.5% response rate',
        date: '12/1/2025',
        icon: TrophyIcon,
        color: 'yellow',
      },
      {
        title: 'Early Responders',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Department completed surveys within 24-48 hours of distribution',
        metric: '18 hours',
        date: '12/1/2025',
        icon: ZapIcon,
        color: 'blue',
      },
    ],
  },
  {
    rank: 2,
    name: 'College of Criminal Justice Education (CCJE)',
    abbr: 'CCJE',
    badgeIconCounts: [
      { type: 'gold', icon: TrophyIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Early Responders',
        survey: 'NPS Survey - Spring 2025',
        basis: 'Department completed surveys within 24-48 hours of distribution',
        metric: '22 hours',
        date: '05/10/2025',
        icon: ZapIcon,
        color: 'blue',
      },
    ],
  },
  {
    rank: 3,
    name: 'College of Engineering and Architecture (CEA)',
    abbr: 'CEA',
    badgeIconCounts: [
      { type: 'gold', icon: TrophyIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Improvement Champion',
        survey: 'NPS Survey - Fall 2025',
        basis: '20% or greater increase in response rate vs. previous survey cycle',
        metric: '+28.5% improvement',
        date: '11/15/2025',
        icon: TrendingUpIcon,
        color: 'red',
      },
    ],
  },
  {
    rank: 4,
    name: 'College of Arts and Sciences (CAS)',
    abbr: 'CAS',
    badgeIconCounts: [
      { type: 'gold', icon: TrophyIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Most Responsive Department',
        survey: 'NPS Survey - Spring 2025',
        basis: 'Highest response rate percentage across all departments',
        metric: '95.2% response rate',
        date: '05/10/2025',
        icon: TrophyIcon,
        color: 'yellow',
      },
    ],
  },
  {
    rank: 5,
    name: 'College of Nursing (CON)',
    abbr: 'CON',
    badgeIconCounts: [
      { type: 'silver', icon: UserCheckIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Early Responders',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Department completed surveys within 24-48 hours of distribution',
        metric: '20 hours',
        date: '12/1/2025',
        icon: ZapIcon,
        color: 'blue',
      },
    ],
  },
  {
    rank: 6,
    name: 'College of Business Administration (CBA)',
    abbr: 'CBA',
    badgeIconCounts: [
      { type: 'gold', icon: TrophyIcon, count: 1 },
    ],
    badges: [
      {
        title: 'Improvement Champion',
        survey: 'CSAT Survey - Fall 2025',
        basis: '20% or greater increase in response rate vs. previous survey cycle',
        metric: '+22.1% improvement',
        date: '12/1/2025',
        icon: TrendingUpIcon,
        color: 'red',
      },
    ],
  },
])

const filteredDepartments = computed(() => {
  return departments.value.filter(d => {
    const deptMatch = selectedDept.value === 'All Departments' || d.abbr === selectedDept.value
    const cycleMatch = selectedCycle.value === 'All Survey Cycles' ||
      d.badges.some(b => b.survey === selectedCycle.value)
    return deptMatch && cycleMatch
  })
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

/* Optional: colored left border on the sidebar edge */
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
  font-size: 22px;
  font-weight: 700;
  color: #1e2b3c;
}
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Stat Cards ──────────────────────────────────────────── */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.stat-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: box-shadow 0.2s;
}
.stat-card:hover { box-shadow: 0 4px 16px rgba(37,99,235,0.07); }
.stat-card.highlight {
  border-color: #c7d8f8;
}
.stat-body { display: flex; flex-direction: column; gap: 4px; }
.stat-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.stat-value { font-size: 32px; font-weight: 700; color: #1e2b3c; line-height: 1.1; }
.stat-icon-wrap {
  width: 48px; height: 48px;
  background: #f1f5fb;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: #94a3b8;
  flex-shrink: 0;
}

/* ─── Filter Card ─────────────────────────────────────────── */
.filter-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 20px 24px;
}
.filter-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.filter-group { display: flex; flex-direction: column; gap: 6px; }
.filter-label { font-size: 12px; font-weight: 600; color: #64748b; }
.filter-select {
  border: 1px solid #d1d9e6;
  border-radius: 8px;
  padding: 9px 32px 9px 12px;
  font-size: 14px;
  font-family: 'DM Sans', sans-serif;
  color: #1e2b3c;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") no-repeat right 10px center;
  appearance: none;
  cursor: pointer;
  outline: none;
  transition: border-color 0.15s;
}
.filter-select:focus { border-color: #2563eb; }

/* ─── Rankings Heading ────────────────────────────────────── */
.rankings-heading {
  font-size: 17px;
  font-weight: 700;
  color: #1e2b3c;
  margin-bottom: -6px;
}

/* ─── Rankings List ───────────────────────────────────────── */
.rankings-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ─── Dept Card ───────────────────────────────────────────── */
.dept-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: box-shadow 0.2s;
}
.dept-card:hover { box-shadow: 0 4px 16px rgba(37,99,235,0.07); }

.dept-header {
  display: flex;
  align-items: center;
  gap: 14px;
}

/* Rank badge */
.rank-badge {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 800;
  flex-shrink: 0;
}
.rank-1 { background: #fef9c3; color: #a16207; }
.rank-2 { background: #f1f5f9; color: #475569; }
.rank-3 { background: #fff1e6; color: #c2410c; }
.rank-4 { background: #f0fdf4; color: #15803d; }
.rank-5 { background: #f0f5ff; color: #2563eb; }
.rank-6 { background: #fdf4ff; color: #7e22ce; }

.dept-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dept-name { font-size: 15px; font-weight: 700; color: #1e2b3c; }
.dept-badge-count { font-size: 12.5px; color: #94a3b8; }

/* Badge icon counts on the right */
.dept-badge-icons {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.badge-icon-count {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
}
.badge-icon-count.gold   { background: #fef9c3; color: #a16207; }
.badge-icon-count.silver { background: #f1f5f9; color: #475569; }
.bic-icon { width: 14px; height: 14px; }

/* ─── Badge Grid ──────────────────────────────────────────── */
.badge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 12px;
}

.badge-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  border-radius: 10px;
  padding: 16px 18px;
  border: 1px solid transparent;
}

/* Badge color variants */
.badge-card.yellow {
  background: #fffbeb;
  border-color: #fde68a;
}
.badge-card.blue {
  background: #eff6ff;
  border-color: #bfdbfe;
}
.badge-card.red {
  background: #fff5f5;
  border-color: #fecaca;
}
.badge-card.green {
  background: #f0fdf4;
  border-color: #bbf7d0;
}

/* Badge icon circle */
.badge-card-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.yellow-icon { background: #f59e0b; color: #fff; }
.blue-icon   { background: #3b82f6; color: #fff; }
.red-icon    { background: #ef4444; color: #fff; }
.green-icon  { background: #22c55e; color: #fff; }
.bc-icon { width: 18px; height: 18px; }

/* Badge card body */
.badge-card-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;
}
.badge-title {
  font-size: 14px;
  font-weight: 700;
  color: #1e2b3c;
}
.badge-survey {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 4px;
}
.badge-detail {
  font-size: 12.5px;
  color: #475569;
  line-height: 1.5;
}
.badge-detail strong {
  font-weight: 700;
  color: #1e2b3c;
}
.badge-date {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 2px;
}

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