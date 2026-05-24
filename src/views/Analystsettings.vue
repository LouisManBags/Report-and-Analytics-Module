<template>
  <div class="app-wrapper">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-circle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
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

      <!-- Body -->
      <main class="dashboard-body">
        <div class="page-header">
          <h1 class="page-title">System Preferences</h1>
          <p class="page-subtitle">Configure application settings and preferences</p>
        </div>

        <!-- Notifications -->
        <div class="card">
          <div class="section-header">
            <p class="section-heading">Notifications</p>
            <p class="section-sub">Configure notification preferences</p>
          </div>
          <div class="setting-row no-border">
            <div class="setting-info">
              <p class="setting-label">Email Notifications</p>
              <p class="setting-desc">Send email alerts for important events</p>
            </div>
            <div class="toggle" :class="{ on: emailNotif }" @click="emailNotif = !emailNotif">
              <div class="toggle-thumb"></div>
            </div>
          </div>
        </div>

        <!-- Survey Settings -->
        <div class="card">
          <div class="section-header">
            <p class="section-heading">Survey Settings</p>
            <p class="section-sub">Configure default survey behavior</p>
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <p class="setting-label">Auto-archive Closed Surveys</p>
              <p class="setting-desc">Automatically move closed surveys to archive after 30 days</p>
            </div>
            <div class="toggle" :class="{ on: autoArchive }" @click="autoArchive = !autoArchive">
              <div class="toggle-thumb"></div>
            </div>
          </div>
          <div class="setting-row no-border">
            <div class="setting-info">
              <p class="setting-label">Require Survey Approval</p>
              <p class="setting-desc">Survey creators must get admin approval before publishing</p>
            </div>
            <div class="toggle" :class="{ on: requireApproval }" @click="requireApproval = !requireApproval">
              <div class="toggle-thumb"></div>
            </div>
          </div>
        </div>

        <!-- System Information -->
        <div class="card">
          <div class="section-header">
            <p class="section-heading">System Information</p>
            <p class="section-sub">Application details and version</p>
          </div>
          <div class="info-row">
            <span class="info-label">Version</span>
            <span class="info-value">2.1.0</span>
          </div>
          <div class="info-row">
            <span class="info-label">Last Updated</span>
            <span class="info-value">January 10, 2025</span>
          </div>
          <div class="info-row no-border">
            <span class="info-label">Environment</span>
            <span class="info-tag">Production</span>
          </div>
        </div>

      </main>
    </div>

    <!-- Logout Confirm Modal -->
    <div v-if="showLogoutModal" class="overlay" @click.self="showLogoutModal = false">
      <div class="modal modal-sm">
        <div class="modal-header">
          <h2 class="modal-title">Confirm Logout</h2>
          <button class="close-btn" @click="showLogoutModal = false"><XIcon /></button>
        </div>
        <div class="modal-body">
          <p class="modal-msg">Are you sure you want to log out of SurvAI?</p>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" @click="showLogoutModal = false">Cancel</button>
          <button class="btn-danger" @click="confirmLogout">Logout</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, defineComponent, h } from 'vue'
import { useRoute } from 'vue-router'

// ─── Icon factory ─────────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: 18, height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
})

const LayoutDashboardIcon = mk([
  ['rect', { x: 3,  y: 3,  width: 7, height: 7 }],
  ['rect', { x: 14, y: 3,  width: 7, height: 7 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7 }],
  ['rect', { x: 3,  y: 14, width: 7, height: 7 }],
])
const ClipboardListIcon = mk([
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
  ['line', { x1: 16, y1: 13, x2: 8, y2: 13 }],
  ['line', { x1: 16, y1: 17, x2: 8, y2: 17 }],
])
const AwardIcon = mk([
  ['circle', { cx: 12, cy: 8, r: 6 }],
  ['path',   { d: 'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11' }],
])
const ArchiveIcon = mk([
  ['polyline', { points: '21 8 21 21 3 21 3 8' }],
  ['rect',     { x: 1, y: 3, width: 22, height: 5 }],
  ['line',     { x1: 10, y1: 12, x2: 14, y2: 12 }],
])
const UsersIcon = mk([
  ['path',   { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }],
  ['circle', { cx: 9, cy: 7, r: 4 }],
  ['path',   { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }],
  ['path',   { d: 'M16 3.13a4 4 0 0 1 0 7.75' }],
])
const SettingsIcon = mk([
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path',   { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' }],
])
const MoonIcon = mk([
  ['path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' }],
])
const BellIcon = mk([
  ['path', { d: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' }],
  ['path', { d: 'M13.73 21a2 2 0 0 1-3.46 0' }],
])
const LogOutIcon = mk([
  ['path',     { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }],
  ['polyline', { points: '16 17 21 12 16 7' }],
  ['line',     { x1: 11, y1: 12, x2: 21, y2: 12 }],
])
const XIcon = mk([
  ['line', { x1: 18, y1: 6,  x2: 6,  y2: 18 }],
  ['line', { x1: 6,  y1: 6,  x2: 18, y2: 18 }],
])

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
  if (item.label === 'Department Standings') return false
  return route.path === item.to
}

// ─── Logout ───────────────────────────────────────────────────────────────────
const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
}

// ─── Settings state ───────────────────────────────────────────────────────────
const emailNotif      = ref(true)
const autoArchive     = ref(true)
const requireApproval = ref(false)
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
  overflow: hidden;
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
.logo-circle {
  width: 32px; height: 32px;
  background: #eef2fb; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
}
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
.nav-item.active .nav-icon { color: #fff; }
.nav-icon { color: inherit; }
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
.notif-btn { position: relative; }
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
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; overflow: hidden;
}
.section-header {
  padding: 20px 24px;
  border-bottom: 1px solid #e8edf4;
}
.section-heading { font-size: 16px; font-weight: 700; color: #1e2b3c; margin-bottom: 3px; }
.section-sub { font-size: 13px; color: #94a3b8; }

/* ─── Setting Row ─────────────────────────────────────────── */
.setting-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px; gap: 24px;
  border-bottom: 1px solid #f1f5fb;
}
.setting-row.no-border { border-bottom: none; }
.setting-info { display: flex; flex-direction: column; gap: 3px; }
.setting-label { font-size: 14.5px; font-weight: 600; color: #1e2b3c; }
.setting-desc  { font-size: 13px; color: #94a3b8; }

/* ─── Toggle ──────────────────────────────────────────────── */
.toggle {
  width: 48px; height: 26px; border-radius: 99px;
  background: #cbd5e1; position: relative;
  cursor: pointer; transition: background 0.2s; flex-shrink: 0;
}
.toggle.on { background: #2563eb; }
.toggle-thumb {
  position: absolute; top: 3px; left: 3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.18);
  transition: left 0.2s;
}
.toggle.on .toggle-thumb { left: 25px; }

/* ─── Info Row ────────────────────────────────────────────── */
.info-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 24px; border-bottom: 1px solid #f1f5fb;
}
.info-row.no-border { border-bottom: none; }
.info-label { font-size: 14px; color: #64748b; }
.info-value { font-size: 14px; color: #1e2b3c; font-weight: 500; }
.info-tag {
  background: #16a34a; color: #fff;
  font-size: 12px; font-weight: 700;
  padding: 3px 12px; border-radius: 20px;
}

/* ─── Modal ───────────────────────────────────────────────── */
.overlay {
  position: fixed; inset: 0;
  background: rgba(15, 23, 42, 0.35);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
}
.modal {
  background: #fff; border-radius: 14px;
  width: 100%; max-width: 480px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  overflow: hidden;
}
.modal-sm { max-width: 380px; }
.modal-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px; border-bottom: 1px solid #e8edf4;
}
.modal-title { font-size: 17px; font-weight: 700; color: #1e2b3c; }
.close-btn {
  background: none; border: none; cursor: pointer;
  color: #94a3b8; padding: 4px; border-radius: 6px;
  display: flex; align-items: center;
}
.modal-body {
  padding: 20px 24px;
  display: flex; flex-direction: column; gap: 16px;
}
.modal-footer {
  display: flex; justify-content: flex-end; gap: 10px;
  padding: 16px 24px; border-top: 1px solid #e8edf4;
}
.modal-msg { font-size: 14px; color: #64748b; line-height: 1.6; }

.btn-secondary {
  display: flex; align-items: center; gap: 6px;
  background: #f1f5f9; color: #64748b;
  border: 1px solid #e2e8f0; border-radius: 9px;
  padding: 10px 18px; font-size: 14px; font-weight: 600;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;
}
.btn-secondary:hover { background: #e2e8f0; }

.btn-danger {
  display: flex; align-items: center; gap: 6px;
  background: #ef4444; color: #fff;
  border: none; border-radius: 9px;
  padding: 10px 18px; font-size: 14px; font-weight: 600;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;
}
.btn-danger:hover { background: #dc2626; }
</style>