<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">
          <SearchIcon class="logo-search" />
        </div>
      </div>

      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="nav-item"
          active-class="active"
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
      <main class="page-body">
        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">Survey Dashboard</h1>
          <p class="page-subtitle">Manage and respond to assigned surveys</p>
        </div>

        <!-- Stats Row -->
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-left">
              <span class="stat-label">Total Surveys</span>
              <span class="stat-value">16</span>
            </div>
            <div class="stat-icon-wrap neutral">
              <FileTextIcon />
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-left">
              <span class="stat-label">Completed</span>
              <span class="stat-value">2</span>
            </div>
            <div class="stat-icon-wrap green">
              <CheckCircleIcon />
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-left">
              <span class="stat-label">In Progress</span>
              <span class="stat-value">1</span>
            </div>
            <div class="stat-icon-wrap yellow">
              <PlayCircleIcon />
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-left">
              <span class="stat-label">Pending</span>
              <span class="stat-value">13</span>
            </div>
            <div class="stat-icon-wrap gray">
              <ClockIcon />
            </div>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button
            v-for="tab in filterTabs"
            :key="tab.label"
            class="filter-tab"
            :class="{ active: activeTab === tab.label }"
            @click="activeTab = tab.label"
          >
            <component :is="tab.icon" class="tab-icon" />
            {{ tab.label }}
          </button>
        </div>

        <!-- Survey List -->
        <div class="survey-list">
          <div
            v-for="survey in filteredSurveys"
            :key="survey.id"
            class="survey-row"
          >
            <div class="survey-row-left">
              <div class="survey-dept-icon" :class="survey.type">
                <component :is="survey.type === 'academic' ? GraduationCapIcon : BuildingIcon" />
              </div>
              <div class="survey-info">
                <div class="survey-top-line">
                  <h3 class="survey-name">{{ survey.title }}</h3>
                  <span class="survey-status" :class="statusClass(survey.status)">
                    {{ survey.status }}
                  </span>
                </div>
                <div class="survey-dept-line">
                  <BuildingSmIcon class="dept-icon-sm" />
                  <span class="survey-dept">{{ survey.department }}</span>
                </div>
                <p class="survey-desc">{{ survey.description }}</p>
                <div class="survey-meta">
                  <span class="meta-item">
                    <ClockIcon class="meta-icon" /> {{ survey.duration }}
                  </span>
                  <span class="meta-item">
                    <CalendarIcon class="meta-icon" /> Due: {{ survey.due }}
                  </span>
                </div>
              </div>
            </div>
            <div class="survey-row-right">
              <button
                class="start-btn"
                :class="{
                  'continue-btn': survey.status === 'In Progress',
                  'view-btn': survey.status === 'Completed'
                }"
                @click="handleSurveyAction(survey)"
              >
                {{ survey.status === 'Completed' ? 'View Results' : survey.status === 'In Progress' ? 'Continue' : 'Start Survey' }}
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredSurveys.length === 0" class="empty-state">
            <FileTextIcon class="empty-icon" />
            <p>No surveys in this category.</p>
          </div>
        </div>
      </main>
    </div>

    <!-- Logout Confirm Modal -->
   <LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>
</template>

<script setup>
import { ref, computed, defineComponent, h, markRaw } from 'vue'
import { useRouter } from 'vue-router'
import LogoutModal from '../views/logout.vue'

const router = useRouter()

// ─── Icon Factory ─────────────────────────────────────────────────────────────
const mk = (paths) => markRaw(defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
}))

const SearchIcon        = mk([['circle',{cx:11,cy:11,r:8}],['line',{x1:21,y1:21,x2:16.65,y2:16.65}]])
const LayoutIcon        = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const AwardIcon         = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const CheckSquareIcon   = mk([['polyline',{points:'9 11 12 14 22 4'}],['path',{d:'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'}]])
const HelpCircleIcon    = mk([['circle',{cx:12,cy:12,r:10}],['path',{d:'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'}],['line',{x1:12,y1:17,x2:12.01,y2:17}]])
const UserIcon          = mk([['path',{d:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'}],['circle',{cx:12,cy:7,r:4}]])
const MoonIcon          = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon          = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon        = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const FileTextIcon      = mk([['path',{d:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'}],['polyline',{points:'14 2 14 8 20 8'}],['line',{x1:16,y1:13,x2:8,y2:13}],['line',{x1:16,y1:17,x2:8,y2:17}]])
const CheckCircleIcon   = mk([['path',{d:'M22 11.08V12a10 10 0 1 1-5.93-9.14'}],['polyline',{points:'22 4 12 14.01 9 11.01'}]])
const PlayCircleIcon    = mk([['circle',{cx:12,cy:12,r:10}],['polygon',{points:'10 8 16 12 10 16 10 8'}]])
const ClockIcon         = mk([['circle',{cx:12,cy:12,r:10}],['polyline',{points:'12 6 12 12 16 14'}]])
const CalendarIcon      = mk([['rect',{x:3,y:4,width:18,height:18,rx:2,ry:2}],['line',{x1:16,y1:2,x2:16,y2:6}],['line',{x1:8,y1:2,x2:8,y2:6}],['line',{x1:3,y1:10,x2:21,y2:10}]])
const GraduationCapIcon = mk([['path',{d:'M22 10v6M2 10l10-5 10 5-10 5z'}],['path',{d:'M6 12v5c3 3 9 3 12 0v-5'}]])
const BuildingIcon      = mk([['rect',{x:2,y:3,width:20,height:14,rx:2}],['path',{d:'M8 21h8M12 17v4'}]])
const BuildingSmIcon    = mk([['rect',{x:2,y:3,width:20,height:14,rx:2}],['path',{d:'M8 21h8M12 17v4'}]])
const GridIcon          = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = ref([
  { label: 'My Surveys',      icon: LayoutIcon,      to: '/home'            },
  { label: 'My Badges',       icon: AwardIcon,       to: '/mybadges'        },
  { label: 'Completed',       icon: CheckSquareIcon, to: '/completed'       },
  { label: 'Help & Guidance', icon: HelpCircleIcon,  to: '/helpandguidance' },
  { label: 'My Profile',      icon: UserIcon,        to: '/myprofile'       },
])

// ─── Filter Tabs ──────────────────────────────────────────────────────────────
const filterTabs = [
  { label: 'All Surveys',          icon: GridIcon          },
  { label: 'Academic Surveys',     icon: GraduationCapIcon },
  { label: 'Non-Academic Surveys', icon: BuildingIcon      },
]
const activeTab = ref('All Surveys')

// ─── Logout ───────────────────────────────────────────────────────────────────
const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  router.push('/')
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function statusClass(status) {
  if (status === 'Not Started') return 'not-started'
  if (status === 'In Progress') return 'in-progress'
  if (status === 'Completed')   return 'completed'
  return ''
}

// ─── Surveys Data ─────────────────────────────────────────────────────────────
const surveys = ref([
  { id:1,  type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Computer and Information Sciences', department:'College of Computer and Information Sciences', description:'Institutional survey for the College of Computer and Information Sciences. Help us enhance your learning experience.', duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
  { id:2,  type:'nonacademic', title:'CSAT/NPS/HI Survey - University Registrar',                                        department:"University Registrar's Office",                  description:'Non-academic office survey. Rate your satisfaction with facilities, services, and staff attitude.',              duration:'12-15 minutes', due:'12/31/2025', status:'Not Started' },
  { id:3,  type:'nonacademic', title:'CSAT/NPS/HI Survey - Library',                                                     department:'Library',                                        description:'Non-academic office survey. Rate your satisfaction with library facilities and services.',                        duration:'12-15 minutes', due:'12/31/2025', status:'Not Started' },
  { id:4,  type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Engineering',                        department:'College of Engineering',                         description:'Evaluate faculty, curriculum, and facilities for the College of Engineering.',                                  duration:'15-20 minutes', due:'12/31/2025', status:'In Progress' },
  { id:5,  type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Business Administration',            department:'College of Business Administration',             description:'Share your learning experience and satisfaction with the Business Administration program.',                     duration:'15-20 minutes', due:'12/31/2025', status:'Completed'   },
  { id:6,  type:'nonacademic', title:'CSAT/NPS/HI Survey - Guidance Office',                                             department:'Guidance Office',                                description:'Rate your satisfaction with the guidance and counseling services offered.',                                      duration:'10-12 minutes', due:'12/31/2025', status:'Completed'   },
  { id:7,  type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Nursing',                            department:'College of Nursing',                             description:'Evaluate clinical training, faculty, and program quality for the College of Nursing.',                           duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
  { id:8,  type:'nonacademic', title:'CSAT/NPS/HI Survey - Finance Office',                                              department:'Finance Office',                                 description:'Share your experience with scholarship processing, payment, and financial services.',                            duration:'8-10 minutes',  due:'12/31/2025', status:'Not Started' },
  { id:9,  type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Architecture',                       department:'College of Architecture',                        description:'Evaluate design studios, faculty, and facilities in the College of Architecture.',                              duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
  { id:10, type:'nonacademic', title:'CSAT/NPS/HI Survey - Health Services',                                             department:'University Health Services',                     description:'Rate your satisfaction with campus health facilities, staff, and medical services.',                            duration:'10-12 minutes', due:'12/31/2025', status:'Not Started' },
  { id:11, type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Education',                          department:'College of Education',                           description:'Help improve teacher education programs by sharing your academic experience.',                                  duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
  { id:12, type:'nonacademic', title:'CSAT/NPS/HI Survey - Student Affairs',                                             department:'Office of Student Affairs',                      description:'Rate student programs, activities, and services provided by the Student Affairs office.',                      duration:'10-12 minutes', due:'12/31/2025', status:'Not Started' },
  { id:13, type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Arts and Sciences',                  department:'College of Arts and Sciences',                   description:'Share your satisfaction with programs, faculty, and resources in Arts and Sciences.',                           duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
  { id:14, type:'nonacademic', title:'CSAT/NPS/HI Survey - IT Services',                                                 department:'Information Technology Services',                description:'Evaluate the quality, availability, and support of university IT systems and services.',                        duration:'8-10 minutes',  due:'12/31/2025', status:'Not Started' },
  { id:15, type:'nonacademic', title:'CSAT/NPS/HI Survey - Canteen & Facilities',                                        department:'Campus Facilities Management',                   description:'Share your experience with campus facilities, canteen services, and maintenance.',                              duration:'8-10 minutes',  due:'12/31/2025', status:'Not Started' },
  { id:16, type:'academic',    title:'Institutional CSAT/NPS/HI Survey - College of Law',                                department:'College of Law',                                 description:'Evaluate faculty competence, curriculum, and legal clinic opportunities.',                                       duration:'15-20 minutes', due:'12/31/2025', status:'Not Started' },
])

const filteredSurveys = computed(() => {
  if (activeTab.value === 'Academic Surveys')     return surveys.value.filter(s => s.type === 'academic')
  if (activeTab.value === 'Non-Academic Surveys') return surveys.value.filter(s => s.type === 'nonacademic')
  return surveys.value
})

function handleSurveyAction(survey) {
  router.push(`/survey/${survey.id}`)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.app-wrapper {
  display: flex;
  height: 100vh;
  min-height: 100vh;
  width: 100%;
  background: #f3f6fb;
  font-family: 'DM Sans', sans-serif;
  color: #1e2b3c;
}

/* ── Sidebar ── */
.sidebar {
  width: 220px; min-width: 220px;
  background: #fff;
  border-right: 1px solid #e8edf4;
  display: flex; flex-direction: column;
  padding: 20px 0;
}
.sidebar-logo {
  display: flex; align-items: center; justify-content: center;
  padding: 0 20px 20px;
  border-bottom: 1px solid #e8edf4;
}
.logo-icon {
  width: 48px; height: 48px;
  background: #eff6ff;
  border: 2px solid #bfdbfe;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: #2563eb;
}
.logo-search { width: 22px; height: 22px; }

.sidebar-nav {
  flex: 1; display: flex; flex-direction: column;
  gap: 2px; padding: 16px 12px;
}
.nav-item {
  position: relative; display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 8px; text-decoration: none;
  color: #64748b; font-size: 13.5px; font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover { background: #f1f5fb; color: #2563eb; }
.nav-item.active { background: #2563eb; color: #fff; }
.nav-item.active::before {
  content: ''; position: absolute; left: 0; top: 0;
  height: 100%; width: 3px; background: #fff;
  border-radius: 0 2px 2px 0;
}

.sidebar-user {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px 0; border-top: 1px solid #e8edf4;
}
.user-avatar {
  width: 34px; height: 34px;
  background: #64748b; color: #fff;
  border-radius: 50%; display: flex; align-items: center;
  justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0;
}
.user-info { display: flex; flex-direction: column; }
.user-name { font-size: 13px; font-weight: 600; color: #1e2b3c; }
.user-role { font-size: 11px; color: #94a3b8; }

/* ── Main Content ── */
.main-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

/* ── Topbar ── */
.topbar {
  background: #fff; border-bottom: 1px solid #e8edf4;
  height: 52px; display: flex; align-items: center;
  justify-content: space-between; padding: 0 28px; flex-shrink: 0;
}
.topbar-brand {
  font-family: 'DM Serif Display', serif;
  font-size: 20px; color: #2563eb; font-weight: 400;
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

/* ── Page Body ── */
.page-body {
  flex: 1; overflow-y: auto;
  padding: 28px 32px;
  display: flex; flex-direction: column; gap: 20px;
}
.page-body::-webkit-scrollbar { width: 5px; }
.page-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header { margin-bottom: 4px; }
.page-title { font-size: 22px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ── Stats Row ── */
.stats-row {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
}
.stat-card {
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 18px 20px;
  display: flex; align-items: center; justify-content: space-between;
}
.stat-left { display: flex; flex-direction: column; gap: 4px; }
.stat-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.stat-value { font-size: 28px; font-weight: 700; color: #1e2b3c; line-height: 1; }

.stat-icon-wrap {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.stat-icon-wrap.neutral { background: #f1f5fb; color: #64748b; }
.stat-icon-wrap.green   { background: #dcfce7; color: #16a34a; }
.stat-icon-wrap.yellow  { background: #fef9c3; color: #ca8a04; }
.stat-icon-wrap.gray    { background: #f1f5fb; color: #94a3b8; }

/* ── Filter Tabs ── */
.filter-tabs { display: flex; gap: 10px; flex-wrap: wrap; }
.filter-tab {
  display: flex; align-items: center; gap: 7px;
  padding: 9px 18px; border-radius: 8px;
  border: 1.5px solid #e8edf4; background: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 13.5px; font-weight: 500; color: #64748b;
  cursor: pointer; transition: all 0.15s;
}
.filter-tab:hover { border-color: #2563eb; color: #2563eb; }
.filter-tab.active { background: #2563eb; border-color: #2563eb; color: #fff; font-weight: 600; }
.tab-icon { width: 15px; height: 15px; }

/* ── Survey List ── */
.survey-list { display: flex; flex-direction: column; gap: 12px; }

.survey-row {
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 20px 24px;
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  transition: box-shadow 0.2s, border-color 0.2s;
}
.survey-row:hover {
  box-shadow: 0 4px 18px rgba(37,99,235,0.07);
  border-color: #c7d8f8;
}
.survey-row-left {
  display: flex; align-items: flex-start; gap: 16px; flex: 1; min-width: 0;
}
.survey-dept-icon {
  width: 42px; height: 42px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; margin-top: 2px;
}
.survey-dept-icon.academic    { background: #eff6ff; color: #2563eb; }
.survey-dept-icon.nonacademic { background: #f0fdf4; color: #16a34a; }

.survey-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.survey-top-line {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
}
.survey-name { font-size: 14px; font-weight: 600; color: #1e2b3c; line-height: 1.4; flex: 1; }
.survey-status {
  font-size: 11.5px; font-weight: 600;
  padding: 3px 10px; border-radius: 5px;
  white-space: nowrap; flex-shrink: 0;
}
.survey-status.not-started { background: #f1f5fb; color: #64748b; }
.survey-status.in-progress  { background: #fef9c3; color: #a16207; }
.survey-status.completed    { background: #dcfce7; color: #15803d; }

.survey-dept-line { display: flex; align-items: center; gap: 5px; }
.dept-icon-sm { width: 13px; height: 13px; color: #94a3b8; }
.survey-dept { font-size: 12.5px; color: #64748b; font-weight: 500; }
.survey-desc { font-size: 13px; color: #94a3b8; line-height: 1.5; }
.survey-meta { display: flex; align-items: center; gap: 18px; margin-top: 2px; }
.meta-item { display: flex; align-items: center; gap: 5px; font-size: 12.5px; color: #94a3b8; }
.meta-icon { width: 13px; height: 13px; }

/* ── Action Button ── */
.survey-row-right { flex-shrink: 0; }
.start-btn {
  padding: 9px 22px; border-radius: 8px;
  background: #2563eb; color: #fff;
  border: none; font-family: 'DM Sans', sans-serif;
  font-size: 13px; font-weight: 600;
  cursor: pointer; white-space: nowrap;
  transition: background 0.15s;
}
.start-btn:hover    { background: #1d4ed8; }
.continue-btn       { background: #ca8a04; }
.continue-btn:hover { background: #a16207; }
.view-btn           { background: #16a34a; }
.view-btn:hover     { background: #15803d; }

/* ── Empty State ── */
.empty-state {
  display: flex; flex-direction: column;
  align-items: center; gap: 12px;
  padding: 60px 0; color: #94a3b8; font-size: 14px;
}
.empty-icon { width: 40px; height: 40px; color: #c7d8f8; }


</style>