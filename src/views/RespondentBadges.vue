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
            <span class="badge">2</span>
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
          <h1 class="page-title">Department Badge Standings</h1>
          <p class="page-subtitle">Monitor department achievements and participation</p>
        </div>

        <!-- Stat Cards -->
        <div class="stat-cards">
          <div class="stat-card" v-for="s in statCards" :key="s.label">
            <div class="stat-body">
              <span class="stat-label">{{ s.label }}</span>
              <span class="stat-value">{{ s.value }}</span>
            </div>
            <div class="stat-icon-wrap">
              <component :is="s.icon" class="stat-icon" />
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div class="card filter-card">
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Survey Cycle</label>
              <select class="filter-select" v-model="selectedCycle">
                <option>All Survey Cycles</option>
                <option>CSAT Survey - Fall 2025</option>
                <option>NPS Survey - Spring 2025</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Department</label>
              <select class="filter-select" v-model="selectedDept">
                <option>All Departments</option>
                <option>SCIS</option>
                <option>CCJE</option>
                <option>Engineering</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Department Rankings -->
        <div class="rankings-section">
          <h2 class="rankings-title">Department Rankings</h2>

          <div class="dept-card" v-for="dept in departments" :key="dept.rank">
            <div class="dept-card-header">
              <div class="rank-badge" :class="rankClass(dept.rank)">#{{ dept.rank }}</div>
              <div class="dept-info">
                <span class="dept-name">{{ dept.name }}</span>
                <span class="dept-badges-earned">{{ dept.badges.length }} badge{{ dept.badges.length !== 1 ? 's' : '' }} earned</span>
              </div>
              <div class="dept-summary">
                <span class="summary-pill gold" v-if="dept.goldCount > 0">
                  <AwardIcon class="pill-icon gold-icon" /> {{ dept.goldCount }}
                </span>
                <span class="summary-pill silver" v-if="dept.silverCount > 0">
                  <AwardIcon class="pill-icon silver-icon" /> {{ dept.silverCount }}
                </span>
              </div>
            </div>

            <div class="badge-grid">
              <div
                v-for="badge in dept.badges"
                :key="badge.title"
                class="badge-item"
                :class="badge.type"
              >
                <div class="badge-icon-wrap" :class="badge.type">
                  <component :is="badge.icon" class="badge-icon" />
                </div>
                <div class="badge-detail">
                  <span class="badge-title">{{ badge.title }}</span>
                  <span class="badge-survey">{{ badge.survey }}</span>
                  <span class="badge-basis"><strong>Basis:</strong> {{ badge.basis }}</span>
                  <span class="badge-metric"><strong>Metric:</strong> {{ badge.metric }}</span>
                  <span class="badge-date">{{ badge.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>

    <!-- Logout Modal -->
    <LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>
</template>

<script setup>
import { ref, defineComponent, h } from 'vue'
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

const GridIcon      = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const AwardIcon     = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const CheckIcon     = mk([['polyline',{points:'20 6 9 17 4 12'}]])
const HelpIcon      = mk([['circle',{cx:12,cy:12,r:10}],['path',{d:'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'}],['line',{x1:12,y1:17,x2:'12.01',y2:17}]])
const UserIcon      = mk([['path',{d:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'}],['circle',{cx:12,cy:7,r:4}]])
const MoonIcon      = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon      = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon    = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const BuildingIcon  = mk([['rect',{x:2,y:3,width:20,height:18,rx:2}],['line',{x1:8,y1:21,x2:8,y2:3}],['line',{x1:16,y1:21,x2:16,y2:3}]])
const ZapIcon       = mk([['polygon',{points:'13 2 3 14 12 14 11 22 21 10 12 10 13 2'}]])
const StarIcon      = mk([['polygon',{points:'12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'}]])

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
const selectedCycle = ref('All Survey Cycles')
const selectedDept  = ref('All Departments')

// ─── Stat Cards ───────────────────────────────────────────────────────────────
const statCards = ref([
  { label: 'Total Badges Awarded', value: '24',  icon: AwardIcon    },
  { label: 'Active Departments',   value: '6',   icon: BuildingIcon },
  { label: 'Survey Cycles',        value: '4',   icon: StarIcon     },
])

// ─── Rank class ───────────────────────────────────────────────────────────────
function rankClass(rank) {
  if (rank === 1) return 'rank-gold'
  if (rank === 2) return 'rank-silver'
  if (rank === 3) return 'rank-bronze'
  return 'rank-default'
}

// ─── Departments ──────────────────────────────────────────────────────────────
const departments = ref([
  {
    rank: 1,
    name: 'School of Computer and Information Sciences (SCIS)',
    goldCount: 2,
    silverCount: 1,
    badges: [
      {
        type: 'gold',
        icon: AwardIcon,
        title: 'Most Responsive Department',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Highest response rate percentage across all departments',
        metric: '98.5% response rate',
        date: '12/1/2025',
      },
      {
        type: 'blue',
        icon: ZapIcon,
        title: 'Early Responders',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Department completed surveys within 24–48 hours of distribution',
        metric: '18 hours',
        date: '12/1/2025',
      },
    ],
  },
  {
    rank: 2,
    name: 'College of Criminal Justice Education (CCJE)',
    goldCount: 0,
    silverCount: 1,
    badges: [
      {
        type: 'blue',
        icon: ZapIcon,
        title: 'Early Responders',
        survey: 'NPS Survey - Spring 2025',
        basis: 'Department completed surveys within 24–48 hours of distribution',
        metric: '22 hours',
        date: '6/15/2025',
      },
    ],
  },
  {
    rank: 3,
    name: 'College of Engineering (COE)',
    goldCount: 1,
    silverCount: 0,
    badges: [
      {
        type: 'gold',
        icon: StarIcon,
        title: 'Perfect Score Department',
        survey: 'HI Survey - Fall 2025',
        basis: 'Highest average satisfaction score across all departments',
        metric: '4.95 / 5.00',
        date: '12/1/2025',
      },
    ],
  },
  {
    rank: 4,
    name: 'College of Business Administration (CBA)',
    goldCount: 0,
    silverCount: 1,
    badges: [
      {
        type: 'blue',
        icon: ZapIcon,
        title: 'Early Responders',
        survey: 'CSAT Survey - Fall 2025',
        basis: 'Department completed surveys within 24–48 hours of distribution',
        metric: '36 hours',
        date: '12/1/2025',
      },
    ],
  },
])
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
  justify-content: center;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 48px; height: 48px; object-fit: contain; }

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
.nav-item.active { background: #2563eb; color: #fff; }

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
.main-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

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

/* ─── Body ────────────────────────────────────────────────── */
.dashboard-body {
  flex: 1; overflow-y: auto;
  padding: 28px 32px;
  display: flex; flex-direction: column; gap: 20px;
}
.dashboard-body::-webkit-scrollbar { width: 5px; }
.dashboard-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header { margin-bottom: 4px; }
.page-title { font-size: 22px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Stat Cards ──────────────────────────────────────────── */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.stat-card {
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 20px 24px;
  display: flex; align-items: center; justify-content: space-between;
}
.stat-body { display: flex; flex-direction: column; gap: 4px; }
.stat-label { font-size: 13px; color: #64748b; font-weight: 500; }
.stat-value { font-size: 32px; font-weight: 700; color: #1e2b3c; }
.stat-icon-wrap {
  width: 44px; height: 44px; background: #f1f5fb; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #94a3b8;
}

/* ─── Filter Card ─────────────────────────────────────────── */
.card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 20px 24px;
}
.filter-card { padding: 20px 24px; }
.filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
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

/* ─── Rankings ────────────────────────────────────────────── */
.rankings-section { display: flex; flex-direction: column; gap: 16px; }
.rankings-title { font-size: 16px; font-weight: 700; color: #1e2b3c; }

.dept-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dept-card-header {
  display: flex;
  align-items: center;
  gap: 14px;
}

.rank-badge {
  width: 42px; height: 42px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 800; flex-shrink: 0;
}
.rank-gold   { background: #fef9c3; color: #b45309; }
.rank-silver { background: #f1f5fb; color: #64748b; }
.rank-bronze { background: #fff7ed; color: #c2410c; }
.rank-default{ background: #f1f5fb; color: #94a3b8; }

.dept-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.dept-name { font-size: 15px; font-weight: 700; color: #1e2b3c; }
.dept-badges-earned { font-size: 12.5px; color: #94a3b8; }

.dept-summary { display: flex; gap: 8px; }
.summary-pill {
  display: flex; align-items: center; gap: 5px;
  padding: 4px 12px; border-radius: 99px;
  font-size: 13px; font-weight: 700;
}
.summary-pill.gold   { background: #fef9c3; color: #b45309; }
.summary-pill.silver { background: #f1f5fb; color: #64748b; }
.pill-icon { width: 14px; height: 14px; }

/* ─── Badge Grid ──────────────────────────────────────────── */
.badge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 14px;
}

.badge-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  border-radius: 10px;
  padding: 16px;
  border: 1px solid transparent;
}
.badge-item.gold { background: #fffbeb; border-color: #fde68a; }
.badge-item.blue { background: #eff6ff; border-color: #bfdbfe; }
.badge-item.silver { background: #f8fafc; border-color: #e2e8f0; }

.badge-icon-wrap {
  width: 38px; height: 38px; border-radius: 9px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.badge-icon-wrap.gold   { background: #f59e0b; color: #fff; }
.badge-icon-wrap.blue   { background: #2563eb; color: #fff; }
.badge-icon-wrap.silver { background: #94a3b8; color: #fff; }

.badge-detail { display: flex; flex-direction: column; gap: 3px; }
.badge-title  { font-size: 14px; font-weight: 700; color: #1e2b3c; }
.badge-survey { font-size: 12px; color: #64748b; margin-bottom: 4px; }
.badge-basis, .badge-metric { font-size: 12.5px; color: #475569; }
.badge-date   { font-size: 11.5px; color: #94a3b8; margin-top: 2px; }
</style>