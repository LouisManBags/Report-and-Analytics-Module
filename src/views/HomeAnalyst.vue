<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img :src="survAILogo" alt="SurvAI Logo" class="logo-img" />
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

      <!-- Dashboard Body -->
      <main class="dashboard-body">

        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">Analytics Dashboard</h1>
          <p class="page-subtitle">Comprehensive survey analytics and insights powered by NLP</p>
        </div>

        <!-- Filter Analytics Data -->
        <div class="card">
          <h2 class="section-heading">Filter Analytics Data</h2>
          <div class="filter-row">
            <div class="filter-group">
              <label class="filter-label">Filter by Category</label>
              <select class="filter-select" v-model="selectedCategory">
                <option>All Categories (48 surveys)</option>
                <option>Academic</option>
                <option>Non-Academic</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Filter by Office/Department</label>
              <select class="filter-select" v-model="selectedDept">
                <option>All Offices (48 total)</option>
                <option>Computer Studies</option>
                <option>Engineering</option>
                <option>Business Admin</option>
              </select>
            </div>
          </div>
          <p class="filter-active">
            <strong>Active Filters:</strong>
            <em> None (showing all data)</em>
          </p>
        </div>

        <!-- Export Analytics Data -->
        <div class="card">
          <h2 class="section-heading">Export Analytics Data</h2>
          <div class="export-btns">
            <button class="btn-export"><DownloadIcon /> Export as CSV</button>
            <button class="btn-export"><DownloadIcon /> Export as PDF</button>
            <button class="btn-export"><DownloadIcon /> Export Full Report</button>
          </div>
          <p class="export-note">
            Download comprehensive analytics data including all visualizations, sentiment analysis, and thematic insights in your preferred format.
          </p>
        </div>

        <!-- Stat Cards -->
        <div class="stat-cards">
          <div class="stat-card" v-for="s in statCards" :key="s.label">
            <div class="stat-icon-wrap">
              <component :is="s.icon" class="stat-icon" />
            </div>
            <div class="stat-body">
              <span class="stat-label">{{ s.label }}</span>
              <span class="stat-value">{{ s.value }}</span>
              <span class="stat-sub" :style="{ color: s.subColor }">{{ s.sub }}</span>
            </div>
          </div>
        </div>

        <!-- Sentiment Analysis -->
        <div class="card">
          <h2 class="section-heading">Sentiment Analysis</h2>
          <p class="section-sub">Overall sentiment across all survey responses</p>
          <div class="sentiment-grid">
            <!-- Breakdown -->
            <div class="sentiment-breakdown">
              <p class="breakdown-title">Sentiment Breakdown</p>
              <div v-for="s in sentiments" :key="s.label" class="sentiment-row">
                <div class="sentiment-label-row">
                  <span class="sentiment-dot" :style="{ background: s.color }"></span>
                  <span class="sentiment-name">{{ s.label }}</span>
                  <span class="sentiment-count">{{ s.count }}</span>
                  <span class="sentiment-pct">({{ s.pct }}%)</span>
                </div>
                <div class="sentiment-bar-bg">
                  <div class="sentiment-bar-fill" :style="{ width: s.pct + '%', background: s.color }"></div>
                </div>
              </div>
            </div>
            <!-- Pie Chart (SVG) -->
            <div class="sentiment-pie-wrap">
              <p class="breakdown-title">Visual Distribution</p>
              <div class="pie-container">
                <svg viewBox="0 0 200 200" class="pie-svg">
                  <circle cx="100" cy="100" r="80" fill="#f3f6fb" />
                  <circle cx="100" cy="100" r="60"
                    fill="none" stroke="#22c55e" stroke-width="40"
                    stroke-dasharray="226.19 150.8"
                    stroke-dashoffset="56.55"
                    transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="60"
                    fill="none" stroke="#f97316" stroke-width="40"
                    stroke-dasharray="101.79 275.2"
                    stroke-dashoffset="-169.65"
                    transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="60"
                    fill="none" stroke="#ef4444" stroke-width="40"
                    stroke-dasharray="48.95 328.04"
                    stroke-dashoffset="-271.44"
                    transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="40" fill="white" />
                </svg>
                <div class="pie-legend">
                  <span class="pie-label" style="color:#22c55e">Positive 60%</span>
                  <span class="pie-label" style="color:#f97316">Neutral 27%</span>
                  <span class="pie-label" style="color:#ef4444">Negative 13%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Thematic Analysis -->
        <div class="card">
          <div class="card-header-row">
            <div>
              <h2 class="section-heading">Thematic Analysis</h2>
              <p class="section-sub">Key themes and frequently mentioned keywords from responses</p>
            </div>
            <button class="btn-outline-sm"><DownloadIcon /> Export Themes</button>
          </div>
          <div class="thematic-grid">
            <!-- Bar Chart -->
            <div class="thematic-chart">
              <p class="breakdown-title">Top Themes by Frequency</p>
              <div class="bar-chart">
                <div class="bar-y-labels">
                  <span>600</span><span>450</span><span>300</span><span>150</span><span>0</span>
                </div>
                <div class="bar-chart-inner">
                  <div v-for="t in themes" :key="t.label" class="bar-col">
                    <div class="bar-fill" :style="{ height: (t.count / 600 * 100) + '%' }"></div>
                    <span class="bar-label">{{ t.label }}</span>
                  </div>
                </div>
              </div>
            </div>
            <!-- Theme Details -->
            <div class="theme-details">
              <p class="breakdown-title">Theme Details</p>
              <div class="theme-detail-list">
                <div v-for="t in themes" :key="t.label" class="theme-detail-item">
                  <div class="theme-detail-header">
                    <span class="theme-detail-name">{{ t.label }}</span>
                    <span class="theme-detail-count">{{ t.count }} mentions</span>
                  </div>
                  <div class="theme-tags">
                    <span v-for="kw in t.keywords" :key="kw" class="theme-tag">{{ kw }}</span>
                  </div>
                  <div class="theme-bar-bg">
                    <div class="theme-bar-fill" :style="{ width: (t.count / 500 * 100) + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Department Standings -->
        <div class="card">
          <h2 class="section-heading">Department Standings</h2>
          <div class="dept-charts-row">
            <!-- Responses bar chart -->
            <div class="dept-mini-chart">
              <p class="breakdown-title">Responses by Department</p>
              <div class="mini-bar-chart">
                <div v-for="d in departments" :key="d.name" class="mini-bar-col">
                  <div class="mini-bar-fill green" :style="{ height: (d.responses / 350 * 100) + '%' }"></div>
                  <span class="mini-bar-label">{{ d.name }}</span>
                </div>
              </div>
            </div>
            <!-- Avg score bar chart -->
            <div class="dept-mini-chart">
              <p class="breakdown-title">Avg Score by Department</p>
              <div class="mini-bar-chart">
                <div v-for="d in departments" :key="d.name" class="mini-bar-col">
                  <div class="mini-bar-fill blue" :style="{ height: (d.avgScore / 5 * 100) + '%' }"></div>
                  <span class="mini-bar-label">{{ d.name }}</span>
                </div>
              </div>
            </div>
          </div>
          <!-- Table -->
          <table class="dept-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Responses</th>
                <th>Avg Score</th>
                <th>Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="d in departments" :key="d.name">
                <td>{{ d.name }}</td>
                <td>{{ d.responses }}</td>
                <td>{{ d.avgScore.toFixed(2) }}</td>
                <td>{{ d.satisfaction }}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Response Trends Over Time -->
        <div class="card">
          <h2 class="section-heading">Response Trends Over Time</h2>
          <p class="section-sub">Monthly response rates for Academic and Non-Academic surveys</p>
          <div class="area-chart-wrap">
            <svg viewBox="0 0 900 260" class="area-svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradAcademic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.5"/>
                  <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.05"/>
                </linearGradient>
                <linearGradient id="gradNonAcademic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#5b8fd4" stop-opacity="0.55"/>
                  <stop offset="100%" stop-color="#5b8fd4" stop-opacity="0.05"/>
                </linearGradient>
              </defs>
              <line v-for="g in [0,65,130,195,260]" :key="g" x1="0" :y1="g" x2="900" :y2="g" stroke="#e8edf4" stroke-width="1" stroke-dasharray="4 3"/>
              <path d="M0,100 C112,90 225,70 337,55 C450,40 562,30 675,20 C787,10 843,5 900,2 L900,260 L0,260 Z" fill="url(#gradAcademic)" />
              <path d="M0,100 C112,90 225,70 337,55 C450,40 562,30 675,20 C787,10 843,5 900,2" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <path d="M0,160 C112,150 225,135 337,118 C450,100 562,85 675,70 C787,55 843,48 900,42 L900,260 L0,260 Z" fill="url(#gradNonAcademic)" />
              <path d="M0,160 C112,150 225,135 337,118 C450,100 562,85 675,70 C787,55 843,48 900,42" fill="none" stroke="#5b8fd4" stroke-width="2"/>
              <text v-for="(m, i) in months" :key="m" :x="i * 128 + 10" y="258" font-size="11" fill="#94a3b8" font-family="DM Sans, sans-serif">{{ m }}</text>
              <text x="5" y="15" font-size="10" fill="#94a3b8" font-family="DM Sans, sans-serif">450</text>
              <text x="5" y="80" font-size="10" fill="#94a3b8" font-family="DM Sans, sans-serif">300</text>
              <text x="5" y="145" font-size="10" fill="#94a3b8" font-family="DM Sans, sans-serif">150</text>
              <text x="5" y="248" font-size="10" fill="#94a3b8" font-family="DM Sans, sans-serif">0</text>
            </svg>
            <div class="area-legend">
              <span class="legend-item"><span class="legend-dot" style="background:#5b8fd4"></span> Academic</span>
              <span class="legend-item"><span class="legend-dot" style="background:#94a3b8"></span> Non-Academic</span>
            </div>
          </div>
        </div>

        <!-- Satisfaction by User Type -->
        <div class="card">
          <h2 class="section-heading">Satisfaction by User Type</h2>
          <p class="section-sub">Comparative satisfaction levels across different user groups</p>
          <div class="user-bar-chart-wrap">
            <svg viewBox="0 0 700 280" class="user-bar-svg">
              <line v-for="g in [0,56,112,168,224,280]" :key="g" x1="40" :y1="g" x2="700" :y2="g" stroke="#e8edf4" stroke-width="1" stroke-dasharray="4 3"/>
              <text x="0" y="8" font-size="11" fill="#94a3b8" font-family="DM Sans,sans-serif">100</text>
              <text x="5" y="64" font-size="11" fill="#94a3b8" font-family="DM Sans,sans-serif">75</text>
              <text x="5" y="120" font-size="11" fill="#94a3b8" font-family="DM Sans,sans-serif">50</text>
              <text x="5" y="176" font-size="11" fill="#94a3b8" font-family="DM Sans,sans-serif">25</text>
              <text x="10" y="232" font-size="11" fill="#94a3b8" font-family="DM Sans,sans-serif">0</text>
              <rect x="70" y="63" width="160" height="196" rx="3" fill="#5b8fd4"/>
              <text x="150" y="275" font-size="12" fill="#64748b" text-anchor="middle" font-family="DM Sans,sans-serif">Students</text>
              <rect x="280" y="49" width="160" height="210" rx="3" fill="#5b8fd4"/>
              <text x="360" y="275" font-size="12" fill="#64748b" text-anchor="middle" font-family="DM Sans,sans-serif">Employees</text>
              <rect x="490" y="77" width="160" height="182" rx="3" fill="#5b8fd4"/>
              <text x="570" y="275" font-size="12" fill="#64748b" text-anchor="middle" font-family="DM Sans,sans-serif">Parents</text>
            </svg>
          </div>
          <!-- User Type Summary Cards -->
          <div class="user-type-cards">
            <div v-for="u in userTypes" :key="u.label" class="user-type-card">
              <span class="user-type-label">{{ u.label }}</span>
              <div class="user-type-stats">
                <span class="user-type-pct">{{ u.pct }}%</span>
                <span class="user-type-responses">{{ u.responses }}</span>
              </div>
              <div class="user-type-meta">
                <span class="user-type-meta-label">Satisfaction</span>
                <span class="user-type-meta-label">Responses</span>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
    <LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>  <!-- end app-layout -->
  
</template>

<script setup>
import { ref, defineComponent, h } from 'vue'
import { useRoute } from 'vue-router'
import LogoutModal from '../views/logout.vue'
// ─── Logo Import (fix: use Vite asset import instead of relative string path) ──
import survAILogo from '../resources/SurvAI.png'

const router = useRoute()
const showLogoutModal = ref(false)  // ← add this


function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
}
// ─── Icon Components ──────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, paths.map(p => h(...p)))
})

const LayoutDashboardIcon = mk([['rect', { x: 3, y: 3, width: 7, height: 7 }], ['rect', { x: 14, y: 3, width: 7, height: 7 }], ['rect', { x: 14, y: 14, width: 7, height: 7 }], ['rect', { x: 3, y: 14, width: 7, height: 7 }]])
const ClipboardListIcon   = mk([['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }], ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }]])
const AwardIcon           = mk([['circle', { cx: 12, cy: 8, r: 6 }], ['path', { d: 'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11' }]])
const ArchiveIcon         = mk([['polyline', { points: '21 8 21 21 3 21 3 8' }], ['rect', { x: 1, y: 3, width: 22, height: 5 }], ['line', { x1: 10, y1: 12, x2: 14, y2: 12 }]])
const UsersIcon           = mk([['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }], ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }]])
const SettingsIcon        = mk([['circle', { cx: 12, cy: 12, r: 3 }], ['path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' }]])
const MoonIcon            = mk([['path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' }]])
const BellIcon            = mk([['path', { d: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' }], ['path', { d: 'M13.73 21a2 2 0 0 1-3.46 0' }]])
const LogOutIcon          = mk([['path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }], ['polyline', { points: '16 17 21 12 16 7' }], ['line', { x1: 11, y1: 12, x2: 21, y2: 12 }]])
const DownloadIcon        = mk([['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['polyline', { points: '7 10 12 15 17 10' }], ['line', { x1: 12, y1: 15, x2: 12, y2: 3 }]])
const FileTextIcon        = mk([['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }], ['polyline', { points: '14 2 14 8 20 8' }], ['line', { x1: 16, y1: 13, x2: 8, y2: 13 }], ['line', { x1: 16, y1: 17, x2: 8, y2: 17 }]])
const UsersStatIcon       = mk([['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }]])
const BuildingIcon        = mk([['rect', { x: 2, y: 3, width: 20, height: 18, rx: 2 }], ['line', { x1: 8, y1: 21, x2: 8, y2: 3 }], ['line', { x1: 16, y1: 21, x2: 16, y2: 3 }]])
const BarChartIcon        = mk([['line', { x1: 12, y1: 20, x2: 12, y2: 10 }], ['line', { x1: 18, y1: 20, x2: 18, y2: 4 }], ['line', { x1: 6, y1: 20, x2: 6, y2: 16 }]])

// ─── Route ────────────────────────────────────────────────────────────────────
const route = useRoute()

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = ref([
  { label: 'Dashboard',            icon: LayoutDashboardIcon, to: '/analyst'            },
  { label: 'Survey Responses',     icon: ClipboardListIcon,   to: '/survey-responses'   },
  { label: 'Department Standings', icon: AwardIcon,           to: '/department-standing' },
  { label: 'Archive',              icon: ArchiveIcon,         to: '/analyst-archive'    },
  { label: 'Users',                icon: UsersIcon,           to: '/analyst-user'       },
  { label: 'Settings',             icon: SettingsIcon,        to: '/analyst-settings'   },
])

function isActive(item) {
  if (item.label === 'Department Standings') return false
  return route.path === item.to
}

// ─── Filters ──────────────────────────────────────────────────────────────────
const selectedCategory = ref('All Categories (48 surveys)')
const selectedDept     = ref('All Offices (48 total)')

// ─── Stat Cards ───────────────────────────────────────────────────────────────
const statCards = ref([
  { label: 'Total Surveys',      value: '48',    sub: '32 active',               subColor: '#64748b', icon: FileTextIcon   },
  { label: 'Total Responses',    value: '2,847', sub: '+12% this month',         subColor: '#22c55e', icon: UsersStatIcon  },
  { label: 'Departments',        value: '11',    sub: 'Academic & Non-Academic',  subColor: '#64748b', icon: BuildingIcon   },
  { label: 'Avg Response Rate',  value: '89%',   sub: 'Excellent engagement',    subColor: '#22c55e', icon: BarChartIcon   },
])

// ─── Sentiment ────────────────────────────────────────────────────────────────
const sentiments = ref([
  { label: 'Positive', count: 1708, pct: 60, color: '#22c55e' },
  { label: 'Neutral',  count: 769,  pct: 27, color: '#f97316' },
  { label: 'Negative', count: 370,  pct: 13, color: '#ef4444' },
])

// ─── Themes ───────────────────────────────────────────────────────────────────
const themes = ref([
  { label: 'Teaching Quality',       count: 487, keywords: ['excellent','knowledgeable','helpful','clear','engaging'] },
  { label: 'Course Content',         count: 423, keywords: ['relevant','practical','comprehensive','updated','useful'] },
  { label: 'Facilities & Equipment', count: 356, keywords: ['modern','equipment','classroom','laboratory','technology'] },
  { label: 'Support Services',       count: 312, keywords: ['responsive','helpful','accessible','guidance','support'] },
  { label: 'Communication',          count: 305, keywords: ['clear','timely','transparent','feedback','updates'] },
  { label: 'Campus Environment',     count: 284, keywords: ['safe','clean','comfortable','welcoming','organized'] },
])

// ─── Departments ──────────────────────────────────────────────────────────────
const departments = ref([
  { name: 'Computer Studies', responses: 342, avgScore: 4.50, satisfaction: 90 },
  { name: 'Engineering',      responses: 318, avgScore: 4.30, satisfaction: 86 },
  { name: 'Business Admin',   responses: 287, avgScore: 4.40, satisfaction: 88 },
  { name: 'Education',        responses: 264, avgScore: 4.20, satisfaction: 84 },
  { name: 'Arts & Sciences',  responses: 245, avgScore: 4.10, satisfaction: 82 },
  { name: 'Nursing',          responses: 231, avgScore: 4.30, satisfaction: 86 },
  { name: 'Accountancy',      responses: 218, avgScore: 4.20, satisfaction: 84 },
  { name: 'Architecture',     responses: 197, avgScore: 4.00, satisfaction: 80 },
  { name: 'Law',              responses: 186, avgScore: 4.10, satisfaction: 82 },
  { name: 'Medicine',         responses: 174, avgScore: 4.40, satisfaction: 88 },
  { name: 'Tourism',          responses: 165, avgScore: 3.90, satisfaction: 78 },
])

// ─── Months ───────────────────────────────────────────────────────────────────
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug']

// ─── User Types ───────────────────────────────────────────────────────────────
const userTypes = ref([
  { label: 'Students',  pct: 85, responses: 1624 },
  { label: 'Employees', pct: 88, responses: 854  },
  { label: 'Parents',   pct: 82, responses: 369  },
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
  gap: 10px;
  padding: 0 20px 24px;
  border-bottom: 1px solid #e8edf4;
}

.logo-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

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
  box-shadow: inset 3px 0 0 #93c5fd;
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
.page-title {
  font-family: 'DM Serif Display', serif;
  font-size: 26px; color: #2563eb; font-weight: 400;
}
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Card ────────────────────────────────────────────────── */
.card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  padding: 22px 24px;
}
.section-heading { font-size: 16px; font-weight: 700; color: #1e2b3c; margin-bottom: 4px; }
.section-sub { font-size: 13px; color: #94a3b8; margin-bottom: 16px; }

/* ─── Filters ─────────────────────────────────────────────── */
.filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 12px; }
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
.filter-active { font-size: 12.5px; color: #64748b; }
.filter-active strong { color: #1e2b3c; }
.filter-active em { color: #94a3b8; font-style: normal; }

/* ─── Export ──────────────────────────────────────────────── */
.export-btns { display: flex; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
.btn-export {
  flex: 1; min-width: 160px;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  border: 1.5px solid #d1d9e6; background: #fff;
  border-radius: 9px; padding: 11px 16px;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
  color: #2563eb; cursor: pointer; transition: border-color 0.15s, background 0.15s;
}
.btn-export:hover { border-color: #2563eb; background: #f0f5ff; }
.export-note { font-size: 12.5px; color: #94a3b8; }

/* ─── Stat Cards ──────────────────────────────────────────── */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.stat-card {
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 18px 20px; display: flex; align-items: center; gap: 14px;
  transition: box-shadow 0.2s;
}
.stat-card:hover { box-shadow: 0 4px 16px rgba(37,99,235,0.08); }
.stat-icon-wrap {
  width: 42px; height: 42px; background: #eef2fb; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  color: #5b8fd4;
}
.stat-body { display: flex; flex-direction: column; gap: 2px; }
.stat-label { font-size: 11.5px; color: #94a3b8; font-weight: 500; }
.stat-value { font-size: 26px; font-weight: 700; color: #1e2b3c; line-height: 1.1; }
.stat-sub { font-size: 12px; font-weight: 500; }

/* ─── Sentiment ───────────────────────────────────────────── */
.sentiment-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
  align-items: start;
}
.breakdown-title { font-size: 13px; font-weight: 600; color: #64748b; margin-bottom: 14px; }

.sentiment-row { margin-bottom: 14px; }
.sentiment-label-row {
  display: flex; align-items: center; gap: 8px; margin-bottom: 6px;
}
.sentiment-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.sentiment-name { flex: 1; font-size: 13.5px; font-weight: 500; color: #1e2b3c; }
.sentiment-count { font-size: 14px; font-weight: 700; color: #1e2b3c; }
.sentiment-pct { font-size: 13px; color: #94a3b8; }
.sentiment-bar-bg { height: 8px; background: #f1f5fb; border-radius: 99px; overflow: hidden; }
.sentiment-bar-fill { height: 100%; border-radius: 99px; transition: width 0.6s ease; }

.sentiment-pie-wrap { display: flex; flex-direction: column; }
.pie-container { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.pie-svg { width: 180px; height: 180px; }
.pie-legend { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.pie-label { font-size: 13px; font-weight: 700; }

/* ─── Thematic ────────────────────────────────────────────── */
.card-header-row {
  display: flex; align-items: flex-start; justify-content: space-between;
  gap: 12px; margin-bottom: 16px;
}
.card-header-row .section-heading { margin-bottom: 2px; }
.btn-outline-sm {
  display: flex; align-items: center; gap: 6px;
  border: 1.5px solid #d1d9e6; background: #fff; border-radius: 8px;
  padding: 7px 14px; font-size: 13px; font-weight: 600; color: #2563eb;
  cursor: pointer; white-space: nowrap; transition: border-color 0.15s;
  font-family: 'DM Sans', sans-serif;
}
.btn-outline-sm:hover { border-color: #2563eb; background: #f0f5ff; }

.thematic-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }

.bar-chart { display: flex; gap: 0; align-items: flex-end; height: 220px; }
.bar-y-labels {
  display: flex; flex-direction: column; justify-content: space-between;
  font-size: 11px; color: #94a3b8; height: 100%; padding-bottom: 20px;
  text-align: right; padding-right: 6px;
}
.bar-chart-inner {
  flex: 1; display: flex; align-items: flex-end; gap: 8px;
  border-left: 1px solid #e8edf4; border-bottom: 1px solid #e8edf4;
  padding: 0 6px 0 8px; height: 100%;
}
.bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
.bar-fill { width: 100%; background: #5b8fd4; border-radius: 4px 4px 0 0; transition: height 0.5s ease; }
.bar-label {
  font-size: 10px; color: #94a3b8; text-align: center;
  writing-mode: vertical-rl; transform: rotate(180deg); height: 60px;
  overflow: hidden; white-space: nowrap;
}

.theme-details { overflow-y: auto; max-height: 320px; }
.theme-detail-list { display: flex; flex-direction: column; gap: 0; }
.theme-detail-item {
  padding: 12px 0;
  border-bottom: 1px solid #f1f5fb;
}
.theme-detail-item:last-child { border-bottom: none; }
.theme-detail-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 8px;
}
.theme-detail-name { font-size: 14px; font-weight: 700; color: #1e2b3c; }
.theme-detail-count { font-size: 12px; color: #94a3b8; }
.theme-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
.theme-tag {
  font-size: 11.5px; background: #f1f5fb; color: #64748b;
  border: 1px solid #e2e8f0; border-radius: 4px; padding: 2px 8px;
}
.theme-bar-bg { height: 5px; background: #f1f5fb; border-radius: 99px; overflow: hidden; }
.theme-bar-fill { height: 100%; background: #2563eb; border-radius: 99px; }

/* ─── Departments ─────────────────────────────────────────── */
.dept-charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 20px; }
.mini-bar-chart {
  display: flex; align-items: flex-end; gap: 5px; height: 80px;
  border-bottom: 1px solid #e8edf4;
}
.mini-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; height: 100%; justify-content: flex-end; }
.mini-bar-fill { width: 100%; border-radius: 3px 3px 0 0; }
.mini-bar-fill.green { background: #22c55e; }
.mini-bar-fill.blue  { background: #5b8fd4; }
.mini-bar-label {
  font-size: 9px; color: #94a3b8; text-align: center;
  writing-mode: vertical-rl; transform: rotate(180deg); height: 40px;
  overflow: hidden; white-space: nowrap;
}

.dept-table { width: 100%; border-collapse: collapse; }
.dept-table th {
  text-align: left; padding: 10px 14px;
  font-size: 12px; font-weight: 700; color: #64748b;
  border-bottom: 2px solid #e8edf4; text-transform: uppercase; letter-spacing: 0.04em;
}
.dept-table td {
  padding: 11px 14px; font-size: 13.5px; color: #1e2b3c;
  border-bottom: 1px solid #f1f5fb;
}
.dept-table tr:last-child td { border-bottom: none; }
.dept-table tr:hover td { background: #f8fafd; }

/* ─── Area Chart ──────────────────────────────────────────── */
.area-svg { width: 100%; height: 220px; display: block; }
.area-legend { display: flex; gap: 20px; justify-content: center; margin-top: 10px; }
.legend-item { display: flex; align-items: center; gap: 7px; font-size: 13px; color: #64748b; font-weight: 500; }
.legend-dot { width: 12px; height: 12px; border-radius: 50%; }

/* ─── User Type Chart ─────────────────────────────────────── */
.user-bar-chart-wrap { margin-bottom: 16px; }
.user-bar-svg { width: 100%; height: 200px; display: block; }
.user-type-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.user-type-card {
  background: #f8fafd; border: 1px solid #e8edf4; border-radius: 10px;
  padding: 14px 18px;
}
.user-type-label { font-size: 14px; font-weight: 700; color: #1e2b3c; display: block; margin-bottom: 8px; }
.user-type-stats { display: flex; align-items: baseline; gap: 14px; margin-bottom: 2px; }
.user-type-pct { font-size: 26px; font-weight: 800; color: #2563eb; }
.user-type-responses { font-size: 20px; font-weight: 700; color: #1e2b3c; }
.user-type-meta { display: flex; gap: 14px; }
.user-type-meta-label { font-size: 11px; color: #94a3b8; }
</style>