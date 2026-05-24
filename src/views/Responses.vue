<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-placeholder">S</div>
        <span class="logo-text">SurvAI</span>
      </div>
      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="nav-item"
          :class="{ active: item.label === 'Survey Responses' }"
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
        <!-- Back + Header -->
        <div class="page-header-row">
          <button class="back-btn" @click="$router.back()">
            <ArrowLeftIcon /> Back to Dashboard
          </button>
        </div>

        <div class="page-header">
          <div class="header-left">
            <h1 class="page-title">{{ survey.title }}</h1>
            <p class="page-subtitle">Survey Response Summary</p>
          </div>
          <button class="export-btn">
            <DownloadIcon /> Export Report
          </button>
        </div>

        <!-- Stats Row -->
        <div class="stats-row">
          <div class="stat-card" v-for="stat in surveyStats" :key="stat.label">
            <div class="stat-icon-wrap">
              <component :is="stat.icon" class="stat-icon" />
            </div>
            <div class="stat-info">
              <span class="stat-label">{{ stat.label }}</span>
              <span class="stat-value">{{ stat.value }}</span>
            </div>
          </div>
        </div>

        <!-- Questions -->
        <div class="questions-list">
          <div
            v-for="(question, idx) in survey.questions"
            :key="question.id"
            class="question-card"
          >
            <!-- Card Header -->
            <div class="question-header">
              <div class="question-tags">
                <span class="q-tag q-num">Question {{ idx + 1 }}</span>
                <span class="q-tag q-type">{{ question.type }}</span>
              </div>
              <div class="response-rate-badge">
                <span class="rr-label">Response Rate</span>
                <span class="rr-value">100%</span>
              </div>
            </div>

            <h3 class="question-text">{{ question.text }}</h3>
            <p class="response-count">{{ survey.totalResponses }} responses</p>

            <!-- ── Ranking Scale ── -->
            <template v-if="question.type === 'ranking scale'">
              <div class="avg-chip">Average: {{ question.average }}</div>
              <div class="bar-list">
                <div v-for="item in question.data" :key="item.label" class="bar-row">
                  <span class="bar-label">{{ item.label }}</span>
                  <div class="bar-track">
                    <div class="bar-fill" :style="{ width: item.pct + '%' }"></div>
                  </div>
                  <span class="bar-count">{{ item.count }} ({{ item.pct }}%)</span>
                </div>
              </div>
              <div class="chart-wrap">
                <svg :viewBox="`0 0 ${question.data.length * 120} 200`" class="bar-chart-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient :id="`grad-${question.id}`" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#e02446" />
                      <stop offset="100%" stop-color="#b91c3c" />
                    </linearGradient>
                  </defs>
                  <!-- Grid lines -->
                  <line v-for="n in 5" :key="n"
                    :x1="0" :y1="n * 32" :x2="question.data.length * 120" :y2="n * 32"
                    stroke="#e8edf4" stroke-width="1" stroke-dasharray="4,4"
                  />
                  <text v-for="n in 5" :key="'l'+n" :x="4" :y="n * 32 - 4" font-size="10" fill="#94a3b8">{{ 5 - n + 1 }}</text>
                  <!-- Bars -->
                  <g v-for="(item, i) in question.data" :key="item.label">
                    <rect
                      :x="i * 120 + 30"
                      :y="160 - (item.count / maxCount(question.data)) * 140"
                      :width="60"
                      :height="(item.count / maxCount(question.data)) * 140"
                      :fill="`url(#grad-${question.id})`"
                      rx="4"
                    />
                    <text
                      :x="i * 120 + 60"
                      y="178"
                      text-anchor="middle"
                      font-size="12"
                      fill="#64748b"
                    >{{ item.label }}</text>
                  </g>
                </svg>
              </div>
            </template>

            <!-- ── Single Select Dropdown ── -->
            <template v-else-if="question.type === 'single select dropdown'">
              <div class="bar-list">
                <div v-for="item in question.data" :key="item.label" class="bar-row">
                  <span class="bar-label">{{ item.label }}</span>
                  <div class="bar-track">
                    <div class="bar-fill" :style="{ width: item.pct + '%' }"></div>
                  </div>
                  <span class="bar-count">{{ item.count }} ({{ item.pct }}%)</span>
                </div>
              </div>
              <div class="chart-wrap">
                <svg :viewBox="`0 0 ${question.data.length * 140} 220`" class="bar-chart-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient :id="`grad2-${question.id}`" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#e02446" />
                      <stop offset="100%" stop-color="#b91c3c" />
                    </linearGradient>
                  </defs>
                  <line v-for="n in 4" :key="n"
                    :x1="0" :y1="n * 36" :x2="question.data.length * 140" :y2="n * 36"
                    stroke="#e8edf4" stroke-width="1" stroke-dasharray="4,4"
                  />
                  <g v-for="(item, i) in question.data" :key="item.label">
                    <rect
                      :x="i * 140 + 35"
                      :y="144 - (item.count / maxCount(question.data)) * 130"
                      :width="70"
                      :height="(item.count / maxCount(question.data)) * 130"
                      :fill="`url(#grad2-${question.id})`"
                      rx="4"
                    />
                    <text
                      :x="i * 140 + 70"
                      y="165"
                      text-anchor="middle"
                      font-size="11"
                      fill="#64748b"
                      class="x-label"
                    >{{ item.label }}</text>
                  </g>
                </svg>
              </div>
            </template>

            <!-- ── Yes/No ── -->
            <template v-else-if="question.type === 'yes no'">
              <div class="yesno-layout">
                <div class="bar-list yesno-bars">
                  <div v-for="item in question.data" :key="item.label" class="bar-row">
                    <span class="bar-label">{{ item.label }}</span>
                    <div class="bar-track">
                      <div class="bar-fill" :style="{ width: item.pct + '%' }"></div>
                    </div>
                    <span class="bar-count">{{ item.count }} ({{ item.pct }}%)</span>
                  </div>
                </div>
                <div class="pie-wrap">
                  <svg viewBox="0 0 200 200" class="pie-svg">
                    <circle cx="100" cy="100" r="80" fill="#e02446" />
                    <!-- Yes slice (87.5% = 315 degrees) -->
                    <path
                      v-for="item in question.data.filter(d => d.label === 'No')"
                      :key="item.label"
                      :d="pieSlicePath(100, 100, 80, 0, (item.pct / 100) * 360)"
                      fill="#fca5a5"
                    />
                    <line x1="100" y1="100" x2="100" y2="20" stroke="white" stroke-width="1.5" />
                    <line x1="100" y1="100"
                      :x2="100 + 80 * Math.sin(2 * Math.PI * question.data.find(d=>d.label==='No').pct / 100)"
                      :y2="100 - 80 * Math.cos(2 * Math.PI * question.data.find(d=>d.label==='No').pct / 100)"
                      stroke="white" stroke-width="1.5"
                    />
                  </svg>
                  <div class="pie-legend">
                    <div v-for="item in question.data" :key="item.label" class="legend-item">
                      <span class="legend-dot" :class="item.label.toLowerCase()"></span>
                      <span class="legend-text">{{ item.label }}: {{ item.pct }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </template>

            <!-- ── Long Text ── -->
            <template v-else-if="question.type === 'long text'">
              <div class="text-responses">
                <div v-for="(resp, i) in question.responses" :key="i" class="text-response-item">
                  {{ resp }}
                </div>
              </div>
            </template>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineComponent, h, markRaw } from 'vue'
import { useRoute } from 'vue-router'

// ─── Icon Factory ──────────────────────────────────────────────────────────────
// markRaw prevents Vue from making component definitions reactive (perf warning fix)
const mk = (paths) => markRaw(defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
}))

const LayoutDashboardIcon = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const ClipboardListIcon   = mk([['path',{d:'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2'}],['rect',{x:9,y:3,width:6,height:4,rx:1}]])
const AwardIcon           = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const ArchiveIcon         = mk([['polyline',{points:'21 8 21 21 3 21 3 8'}],['rect',{x:1,y:3,width:22,height:5}],['line',{x1:10,y1:12,x2:14,y2:12}]])
const UsersIcon           = mk([['path',{d:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'}],['circle',{cx:9,cy:7,r:4}],['path',{d:'M23 21v-2a4 4 0 0 0-3-3.87'}],['path',{d:'M16 3.13a4 4 0 0 1 0 7.75'}]])
const SettingsIcon        = mk([['circle',{cx:12,cy:12,r:3}],['path',{d:'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'}]])
const MoonIcon            = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon            = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon          = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const ArrowLeftIcon       = mk([['line',{x1:19,y1:12,x2:5,y2:12}],['polyline',{points:'12 19 5 12 12 5'}]])
const DownloadIcon        = mk([['path',{d:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'}],['polyline',{points:'7 10 12 15 17 10'}],['line',{x1:12,y1:15,x2:12,y2:3}]])
const UsersStatIcon       = mk([['path',{d:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'}],['circle',{cx:9,cy:7,r:4}]])
const FileTextIcon        = mk([['path',{d:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'}],['polyline',{points:'14 2 14 8 20 8'}],['line',{x1:16,y1:13,x2:8,y2:13}],['line',{x1:16,y1:17,x2:8,y2:17}],['polyline',{points:'10 9 9 9 8 9'}]])
const TrendingUpIcon      = mk([['polyline',{points:'23 6 13.5 15.5 8.5 10.5 1 18'}],['polyline',{points:'17 6 23 6 23 12'}]])
const CalendarIcon        = mk([['rect',{x:3,y:4,width:18,height:18,rx:2,ry:2}],['line',{x1:16,y1:2,x2:16,y2:6}],['line',{x1:8,y1:2,x2:8,y2:6}],['line',{x1:3,y1:10,x2:21,y2:10}]])

// ─── Route & Survey ID ────────────────────────────────────────────────────────
const route = useRoute()
const surveyId = computed(() => Number(route.params.id) || 1)

// ─── Nav ──────────────────────────────────────────────────────────────────────
const navItems = ref([
  { label: 'Dashboard',            icon: LayoutDashboardIcon, to: '/analyst'            },
  { label: 'Survey Responses',     icon: ClipboardListIcon,   to: '/survey-responses'   },
  { label: 'Department Standings', icon: AwardIcon,           to: '/department-standing' },
  { label: 'Archive',              icon: ArchiveIcon,         to: '/analyst-archive'    },
  { label: 'Users',                icon: UsersIcon,           to: '/analyst-user'       },
  { label: 'Settings',             icon: SettingsIcon,        to: '/analyst-settings'   },
])

// ─── All Surveys Data ─────────────────────────────────────────────────────────
const allSurveys = {
  1: {
    title: 'College of Computer Studies - Faculty Teaching Effectiveness',
    totalResponses: 8,
    completionRate: '100%',
    lastResponse: '1/6/2025',
    questions: [
      {
        id: 'q1-1', type: 'ranking scale', average: '4.38',
        text: 'How would you rate the overall quality of this survey?',
        data: [
          { label: '3', count: 1, pct: 12.5 },
          { label: '4', count: 3, pct: 37.5 },
          { label: '5', count: 4, pct: 50.0 },
        ]
      },
      {
        id: 'q1-2', type: 'single select dropdown',
        text: 'Which aspect did you find most valuable?',
        data: [
          { label: 'Content Quality',    count: 3, pct: 37.5 },
          { label: 'Easy to Use',        count: 2, pct: 25.0 },
          { label: 'Relevant Questions', count: 2, pct: 25.0 },
          { label: 'Quick to Complete',  count: 1, pct: 12.5 },
        ]
      },
      {
        id: 'q1-3', type: 'yes no',
        text: 'Would you recommend this survey to others?',
        data: [
          { label: 'Yes', count: 7, pct: 87.5 },
          { label: 'No',  count: 1, pct: 12.5 },
        ]
      },
      {
        id: 'q1-4', type: 'long text',
        text: 'Please provide any additional comments or suggestions:',
        responses: [
          'Excellent survey! Very comprehensive and easy to understand.',
          'Good survey, but could use more specific questions.',
          'Well-structured and relevant questions.',
          'Appreciated the brevity and clarity.',
          'Some questions could be more clear.',
          'Very informative and well-organized.',
          'User-friendly interface and good questions.',
          'All questions were pertinent and well-phrased.',
        ]
      },
    ]
  },
  2: {
    title: 'College of Engineering - Course Content Evaluation',
    totalResponses: 12,
    completionRate: '96%',
    lastResponse: '2/14/2025',
    questions: [
      {
        id: 'q2-1', type: 'ranking scale', average: '3.92',
        text: 'How relevant was the course content to your program?',
        data: [
          { label: '2', count: 1, pct: 8.3 },
          { label: '3', count: 3, pct: 25.0 },
          { label: '4', count: 5, pct: 41.7 },
          { label: '5', count: 3, pct: 25.0 },
        ]
      },
      {
        id: 'q2-2', type: 'single select dropdown',
        text: 'Which course component needs the most improvement?',
        data: [
          { label: 'Lab Work',      count: 5, pct: 41.7 },
          { label: 'Lectures',      count: 3, pct: 25.0 },
          { label: 'Assessments',   count: 3, pct: 25.0 },
          { label: 'References',    count: 1, pct: 8.3  },
        ]
      },
      {
        id: 'q2-3', type: 'yes no',
        text: 'Did the course meet your learning expectations?',
        data: [
          { label: 'Yes', count: 9,  pct: 75.0 },
          { label: 'No',  count: 3,  pct: 25.0 },
        ]
      },
      {
        id: 'q2-4', type: 'long text',
        text: 'What specific improvements would you suggest for the course?',
        responses: [
          'More hands-on laboratory exercises would be beneficial.',
          'The lecture pace could be slowed down for complex topics.',
          'Industry guest speakers would add real-world perspective.',
          'Additional reference materials should be provided.',
          'Group projects were very effective for learning.',
          'More frequent quizzes to help track progress.',
          'The assessment criteria should be clearer.',
          'Online resources and recordings of lectures would help.',
          'More time for Q&A during lectures.',
          'Update the course syllabus with current industry trends.',
          'Collaborative coding sessions were very effective.',
          'Peer review sessions should be included.',
        ]
      },
    ]
  },
  3: {
    title: 'Registrar Office - Registration Process Feedback',
    totalResponses: 6,
    completionRate: '100%',
    lastResponse: '3/2/2025',
    questions: [
      {
        id: 'q3-1', type: 'ranking scale', average: '3.17',
        text: 'How satisfied are you with the registration process?',
        data: [
          { label: '2', count: 1, pct: 16.7 },
          { label: '3', count: 3, pct: 50.0 },
          { label: '4', count: 2, pct: 33.3 },
        ]
      },
      {
        id: 'q3-2', type: 'single select dropdown',
        text: 'What was the biggest challenge during registration?',
        data: [
          { label: 'Long Queues',       count: 3, pct: 50.0 },
          { label: 'Online System',     count: 2, pct: 33.3 },
          { label: 'Document Issues',   count: 1, pct: 16.7 },
        ]
      },
      {
        id: 'q3-3', type: 'yes no',
        text: 'Was the staff helpful during the registration process?',
        data: [
          { label: 'Yes', count: 4, pct: 66.7 },
          { label: 'No',  count: 2, pct: 33.3 },
        ]
      },
      {
        id: 'q3-4', type: 'long text',
        text: 'Please share your registration experience or suggestions:',
        responses: [
          'The online portal was confusing and slow.',
          'Staff were polite but the process took too long.',
          'A better queuing system would help greatly.',
          'Forms should be available digitally in advance.',
          'Clear signage in the registrar office is needed.',
          'The pre-registration webinar was very helpful.',
        ]
      },
    ]
  },
  4: {
    title: 'Library - Resource & Services Evaluation',
    totalResponses: 10,
    completionRate: '98%',
    lastResponse: '1/28/2025',
    questions: [
      {
        id: 'q4-1', type: 'ranking scale', average: '4.10',
        text: 'How would you rate the availability of library resources?',
        data: [
          { label: '3', count: 2, pct: 20.0 },
          { label: '4', count: 4, pct: 40.0 },
          { label: '5', count: 4, pct: 40.0 },
        ]
      },
      {
        id: 'q4-2', type: 'single select dropdown',
        text: 'Which library service do you use most?',
        data: [
          { label: 'Digital Catalog', count: 4, pct: 40.0 },
          { label: 'Study Rooms',     count: 3, pct: 30.0 },
          { label: 'Book Loans',      count: 2, pct: 20.0 },
          { label: 'Research Help',   count: 1, pct: 10.0 },
        ]
      },
      {
        id: 'q4-3', type: 'yes no',
        text: 'Is the library open at convenient hours for you?',
        data: [
          { label: 'Yes', count: 7, pct: 70.0 },
          { label: 'No',  count: 3, pct: 30.0 },
        ]
      },
      {
        id: 'q4-4', type: 'long text',
        text: 'Any suggestions to improve library services?',
        responses: [
          'Extend library hours during exam season.',
          'More digital journal subscriptions would be great.',
          'The study rooms need better ventilation.',
          'Wi-Fi connectivity inside the library is poor.',
          'More quiet reading areas are needed.',
          'Mobile app for book reservations would be convenient.',
          'The digital catalog search needs improvement.',
          'More electrical outlets for laptop charging.',
          'Weekend hours should be extended.',
          'Add more international research publications.',
        ]
      },
    ]
  },
  5: {
    title: 'College of Business Admin - Program Satisfaction Survey',
    totalResponses: 15,
    completionRate: '94%',
    lastResponse: '2/20/2025',
    questions: [
      {
        id: 'q5-1', type: 'ranking scale', average: '4.27',
        text: 'How satisfied are you with the Business Administration program?',
        data: [
          { label: '3', count: 2, pct: 13.3 },
          { label: '4', count: 6, pct: 40.0 },
          { label: '5', count: 7, pct: 46.7 },
        ]
      },
      {
        id: 'q5-2', type: 'single select dropdown',
        text: 'Which program aspect do you value most?',
        data: [
          { label: 'Curriculum',       count: 6, pct: 40.0 },
          { label: 'Faculty',          count: 5, pct: 33.3 },
          { label: 'Internships',      count: 3, pct: 20.0 },
          { label: 'Networking',       count: 1, pct: 6.7  },
        ]
      },
      {
        id: 'q5-3', type: 'yes no',
        text: 'Would you recommend this program to others?',
        data: [
          { label: 'Yes', count: 13, pct: 86.7 },
          { label: 'No',  count: 2,  pct: 13.3 },
        ]
      },
      {
        id: 'q5-4', type: 'long text',
        text: 'What would make this program even better?',
        responses: [
          'More industry partnerships and internship opportunities.',
          'Guest lectures from successful business leaders.',
          'Entrepreneurship workshops should be mandatory.',
          'Stronger alumni network and mentoring programs.',
          'More case study-based learning activities.',
          'Updated curriculum reflecting current business trends.',
          'Financial modeling software access for all students.',
          'International exchange program opportunities.',
          'Stronger emphasis on digital marketing skills.',
          'More group projects to develop teamwork.',
          'Business simulation exercises are very effective.',
          'Evening classes for working students.',
          'Better career placement support services.',
          'More accounting software training.',
          'Ethics in business should be a core subject.',
        ]
      },
    ]
  },
  6: {
    title: 'Guidance Office - Student Wellness Assessment',
    totalResponses: 9,
    completionRate: '100%',
    lastResponse: '3/10/2025',
    questions: [
      {
        id: 'q6-1', type: 'ranking scale', average: '3.56',
        text: 'How would you rate your overall well-being this semester?',
        data: [
          { label: '2', count: 1, pct: 11.1 },
          { label: '3', count: 3, pct: 33.3 },
          { label: '4', count: 4, pct: 44.4 },
          { label: '5', count: 1, pct: 11.1 },
        ]
      },
      {
        id: 'q6-2', type: 'single select dropdown',
        text: 'What is your biggest source of stress?',
        data: [
          { label: 'Academics',      count: 5, pct: 55.6 },
          { label: 'Finances',       count: 2, pct: 22.2 },
          { label: 'Social Life',    count: 1, pct: 11.1 },
          { label: 'Family',         count: 1, pct: 11.1 },
        ]
      },
      {
        id: 'q6-3', type: 'yes no',
        text: 'Have you used guidance counseling services this semester?',
        data: [
          { label: 'Yes', count: 4, pct: 44.4 },
          { label: 'No',  count: 5, pct: 55.6 },
        ]
      },
      {
        id: 'q6-4', type: 'long text',
        text: 'Please share any wellness concerns or suggestions:',
        responses: [
          'More mental health awareness activities are needed.',
          'Anonymous counseling sessions would encourage more participation.',
          'Stress management workshops would be very helpful.',
          'Flexible academic deadlines during high-stress periods.',
          'Peer support groups should be established.',
          'Quiet spaces for meditation or relaxation on campus.',
          'Regular mental health check-ins with advisors.',
          'Better communication about available wellness resources.',
          'Online counseling option would help shy students.',
        ]
      },
    ]
  },
  7: {
    title: 'College of Nursing - Clinical Training Feedback',
    totalResponses: 11,
    completionRate: '97%',
    lastResponse: '2/5/2025',
    questions: [
      {
        id: 'q7-1', type: 'ranking scale', average: '4.45',
        text: 'How effective was your clinical training experience?',
        data: [
          { label: '3', count: 1, pct: 9.1 },
          { label: '4', count: 4, pct: 36.4 },
          { label: '5', count: 6, pct: 54.5 },
        ]
      },
      {
        id: 'q7-2', type: 'single select dropdown',
        text: 'Which clinical area did you find most challenging?',
        data: [
          { label: 'ICU',            count: 4, pct: 36.4 },
          { label: 'Emergency',      count: 3, pct: 27.3 },
          { label: 'Pediatrics',     count: 3, pct: 27.3 },
          { label: 'Geriatrics',     count: 1, pct: 9.1  },
        ]
      },
      {
        id: 'q7-3', type: 'yes no',
        text: 'Did clinical supervisors provide adequate guidance?',
        data: [
          { label: 'Yes', count: 9, pct: 81.8 },
          { label: 'No',  count: 2, pct: 18.2 },
        ]
      },
      {
        id: 'q7-4', type: 'long text',
        text: 'Please share your clinical training experience:',
        responses: [
          'Simulation labs before actual clinical placement were very helpful.',
          'More exposure to diverse patient cases is needed.',
          'Supervisors were knowledgeable and supportive.',
          'Better orientation before starting clinical rotations.',
          'Communication between clinical sites and school needs improvement.',
          'More time in specialized units like ICU would be beneficial.',
          'Documentation training should be more thorough.',
          'Team-based care experience was very valuable.',
          'Night shift rotations provided great learning opportunities.',
          'More feedback sessions with clinical supervisors needed.',
          'Emergency response drills should be more frequent.',
        ]
      },
    ]
  },
  8: {
    title: 'College of Architecture - Design Studio Evaluation',
    totalResponses: 7,
    completionRate: '92%',
    lastResponse: '1/20/2025',
    questions: [
      {
        id: 'q8-1', type: 'ranking scale', average: '3.71',
        text: 'How would you rate the design studio facilities?',
        data: [
          { label: '2', count: 1, pct: 14.3 },
          { label: '3', count: 2, pct: 28.6 },
          { label: '4', count: 3, pct: 42.9 },
          { label: '5', count: 1, pct: 14.3 },
        ]
      },
      {
        id: 'q8-2', type: 'single select dropdown',
        text: 'Which studio resource needs the most upgrade?',
        data: [
          { label: 'Equipment',    count: 3, pct: 42.9 },
          { label: 'Software',     count: 2, pct: 28.6 },
          { label: 'Space',        count: 2, pct: 28.6 },
        ]
      },
      {
        id: 'q8-3', type: 'yes no',
        text: 'Do studio hours accommodate your project workload?',
        data: [
          { label: 'Yes', count: 4, pct: 57.1 },
          { label: 'No',  count: 3, pct: 42.9 },
        ]
      },
      {
        id: 'q8-4', type: 'long text',
        text: 'What improvements would enhance the design studio experience?',
        responses: [
          '24/7 access to the design studio is essential.',
          'More advanced 3D printing facilities are needed.',
          'Better lighting in the studio affects design quality.',
          'Updated CAD and BIM software licenses required.',
          'More collaboration spaces for group critiques.',
          'Material library should be expanded significantly.',
          'Air conditioning in the studio must be fixed.',
        ]
      },
    ]
  },
  9: {
    title: 'Finance Office - Scholarship Process Feedback',
    totalResponses: 5,
    completionRate: '100%',
    lastResponse: '3/15/2025',
    questions: [
      {
        id: 'q9-1', type: 'ranking scale', average: '3.40',
        text: 'How clear was the scholarship application process?',
        data: [
          { label: '2', count: 1, pct: 20.0 },
          { label: '3', count: 2, pct: 40.0 },
          { label: '4', count: 2, pct: 40.0 },
        ]
      },
      {
        id: 'q9-2', type: 'single select dropdown',
        text: 'What was most difficult about the scholarship process?',
        data: [
          { label: 'Requirements',   count: 2, pct: 40.0 },
          { label: 'Timeline',       count: 2, pct: 40.0 },
          { label: 'Documentation',  count: 1, pct: 20.0 },
        ]
      },
      {
        id: 'q9-3', type: 'yes no',
        text: 'Was scholarship disbursement timely and accurate?',
        data: [
          { label: 'Yes', count: 3, pct: 60.0 },
          { label: 'No',  count: 2, pct: 40.0 },
        ]
      },
      {
        id: 'q9-4', type: 'long text',
        text: 'Please share your scholarship process experience:',
        responses: [
          'The online application portal needs to be more intuitive.',
          'Earlier announcement of scholarship requirements would help.',
          'Payment delays caused financial stress for some students.',
          'A dedicated scholarship officer would be very helpful.',
          'Clearer guidelines on required documents are needed.',
        ]
      },
    ]
  },
}

const survey = computed(() => allSurveys[surveyId.value] || allSurveys[1])

const surveyStats = computed(() => [
  { label: 'Total Responses', value: survey.value.totalResponses, icon: UsersStatIcon },
  { label: 'Questions',       value: survey.value.questions.length, icon: FileTextIcon  },
  { label: 'Completion Rate', value: survey.value.completionRate,  icon: TrendingUpIcon },
  { label: 'Last Response',   value: survey.value.lastResponse,    icon: CalendarIcon   },
])

// ─── Helpers ──────────────────────────────────────────────────────────────────
function maxCount(data) {
  return Math.max(...data.map(d => d.count))
}

function pieSlicePath(cx, cy, r, startDeg, endDeg) {
  const toRad = (d) => (d - 90) * (Math.PI / 180)
  const x1 = cx + r * Math.cos(toRad(startDeg))
  const y1 = cy + r * Math.sin(toRad(startDeg))
  const x2 = cx + r * Math.cos(toRad(endDeg))
  const y2 = cy + r * Math.sin(toRad(endDeg))
  const large = endDeg - startDeg > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`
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

/* ── Sidebar ── */
.sidebar {
  width: 220px; min-width: 220px;
  background: #fff; border-right: 1px solid #e8edf4;
  display: flex; flex-direction: column;
  padding: 24px 0 20px;
}
.sidebar-logo {
  display: flex; align-items: center; gap: 10px;
  padding: 0 20px 24px; border-bottom: 1px solid #e8edf4;
}
.logo-placeholder {
  width: 32px; height: 32px; background: #2563eb; color: #fff;
  border-radius: 8px; display: flex; align-items: center;
  justify-content: center; font-weight: 700; font-size: 16px;
}
.logo-text { font-family: 'DM Serif Display', serif; font-size: 22px; color: #1e2b3c; }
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
  height: 100%; width: 3px; background: #fff; border-radius: 0 2px 2px 0;
}
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px 0; border-top: 1px solid #e8edf4;
}
.user-avatar {
  width: 34px; height: 34px; background: #2563eb; color: #fff;
  border-radius: 50%; display: flex; align-items: center;
  justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.user-info { display: flex; flex-direction: column; }
.user-name { font-size: 13px; font-weight: 600; color: #1e2b3c; }
.user-role { font-size: 11px; color: #94a3b8; }

/* ── Main ── */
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
  font-family: 'DM Sans', sans-serif; position: relative;
  transition: background 0.15s, color 0.15s;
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
  flex: 1; overflow-y: auto; padding: 28px 32px;
  display: flex; flex-direction: column; gap: 22px;
}
.page-body::-webkit-scrollbar { width: 5px; }
.page-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

/* ── Back Button ── */
.page-header-row { display: flex; align-items: center; }
.back-btn {
  display: flex; align-items: center; gap: 6px;
  background: none; border: none; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 13.5px; font-weight: 500; color: #64748b;
  padding: 6px 10px; border-radius: 7px;
  transition: background 0.15s, color 0.15s;
}
.back-btn:hover { background: #f1f5fb; color: #2563eb; }

/* ── Page Header ── */
.page-header {
  display: flex; align-items: flex-start;
  justify-content: space-between; gap: 16px;
}
.header-left { display: flex; flex-direction: column; gap: 4px; }
.page-title {
  font-family: 'DM Serif Display', serif;
  font-size: 24px; color: #2563eb; font-weight: 400;
  line-height: 1.3;
}
.page-subtitle { font-size: 13px; color: #94a3b8; }
.export-btn {
  display: flex; align-items: center; gap: 7px;
  padding: 9px 18px; border-radius: 9px;
  border: 1.5px solid #d1d9e6; background: #fff;
  font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
  color: #2563eb; cursor: pointer; white-space: nowrap; flex-shrink: 0;
  transition: all 0.15s;
}
.export-btn:hover { border-color: #2563eb; background: #f0f5ff; }

/* ── Stats Row ── */
.stats-row {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
}
.stat-card {
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 16px 20px; display: flex; align-items: center; gap: 14px;
}
.stat-icon-wrap {
  width: 40px; height: 40px; background: #eff6ff; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #2563eb; flex-shrink: 0;
}
.stat-info { display: flex; flex-direction: column; gap: 2px; }
.stat-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.stat-value { font-size: 18px; font-weight: 700; color: #1e2b3c; }

/* ── Questions List ── */
.questions-list { display: flex; flex-direction: column; gap: 20px; }
.question-card {
  background: #fff; border: 1px solid #e8edf4; border-radius: 14px;
  padding: 24px 28px; display: flex; flex-direction: column; gap: 14px;
}

/* ── Question Header ── */
.question-header {
  display: flex; align-items: center;
  justify-content: space-between; gap: 12px;
}
.question-tags { display: flex; align-items: center; gap: 8px; }
.q-tag {
  font-size: 12px; font-weight: 600; padding: 4px 12px;
  border-radius: 6px; border: 1px solid #e8edf4;
}
.q-num { background: #eff6ff; color: #2563eb; border-color: #bfdbfe; }
.q-type { background: #f8fafd; color: #64748b; }
.response-rate-badge { display: flex; flex-direction: column; align-items: flex-end; }
.rr-label { font-size: 11px; color: #94a3b8; }
.rr-value { font-size: 15px; font-weight: 700; color: #1e2b3c; }

.question-text { font-size: 15px; font-weight: 600; color: #1e2b3c; line-height: 1.4; }
.response-count { font-size: 12.5px; color: #94a3b8; margin-top: -6px; }

/* ── Average Chip ── */
.avg-chip {
  align-self: flex-end;
  font-size: 12px; font-weight: 600;
  background: #eff6ff; color: #2563eb;
  padding: 4px 14px; border-radius: 999px;
  border: 1px solid #bfdbfe;
}

/* ── Bar List ── */
.bar-list { display: flex; flex-direction: column; gap: 10px; }
.bar-row {
  display: grid;
  grid-template-columns: 140px 1fr 100px;
  align-items: center; gap: 12px;
}
.bar-label { font-size: 13px; color: #1e2b3c; font-weight: 500; }
.bar-track {
  height: 8px; background: #f1f5fb; border-radius: 99px; overflow: hidden;
}
.bar-fill {
  height: 100%; background: #2563eb; border-radius: 99px;
  transition: width 0.4s ease;
}
.bar-count { font-size: 12.5px; color: #64748b; text-align: right; }

/* ── SVG Charts ── */
.chart-wrap {
  width: 100%; overflow-x: auto; margin-top: 8px;
}
.bar-chart-svg {
  width: 100%; max-width: 600px; height: 200px; display: block;
}

/* ── Yes/No ── */
.yesno-layout { display: flex; align-items: center; gap: 32px; }
.yesno-bars { flex: 1; }
.pie-wrap { display: flex; align-items: center; gap: 20px; flex-shrink: 0; }
.pie-svg { width: 140px; height: 140px; }
.pie-legend { display: flex; flex-direction: column; gap: 8px; }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #1e2b3c; font-weight: 600; }
.legend-dot {
  width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;
}
.legend-dot.yes { background: #e02446; }
.legend-dot.no  { background: #fca5a5; }

/* ── Long Text Responses ── */
.text-responses {
  display: flex; flex-direction: column; gap: 8px;
  max-height: 320px; overflow-y: auto; padding-right: 4px;
}
.text-responses::-webkit-scrollbar { width: 4px; }
.text-responses::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }
.text-response-item {
  background: #64748b; color: #fff;
  border-radius: 8px; padding: 12px 16px;
  font-size: 13.5px; line-height: 1.5;
}
</style>