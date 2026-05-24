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

      <!-- Page Body -->
      <main class="page-body">

        <div class="page-header">
          <div>
            <h1 class="page-title">System Preferences</h1>
            <p class="page-subtitle">Configure application settings and preferences</p>
          </div>
        </div>

        <!-- Notifications -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h2 class="settings-section-title">Notifications</h2>
            <p class="settings-section-sub">Configure notification preferences</p>
          </div>
          <div class="settings-row">
            <div>
              <p class="settings-row-title">Email Notifications</p>
              <p class="settings-row-sub">Send email alerts for important events</p>
            </div>
            <label class="toggle">
              <input type="checkbox" v-model="emailNotifs" />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <div>
              <p class="settings-row-title">In-App Notifications</p>
              <p class="settings-row-sub">Show notifications within the application</p>
            </div>
            <label class="toggle">
              <input type="checkbox" v-model="inAppNotifs" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>

        <!-- Survey Settings -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h2 class="settings-section-title">Survey Settings</h2>
            <p class="settings-section-sub">Configure default survey behavior</p>
          </div>
          <div class="settings-row">
            <div>
              <p class="settings-row-title">Auto-archive Closed Surveys</p>
              <p class="settings-row-sub">Automatically move closed surveys to archive after 30 days</p>
            </div>
            <label class="toggle">
              <input type="checkbox" v-model="autoArchive" />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <div>
              <p class="settings-row-title">Require Survey Approval</p>
              <p class="settings-row-sub">Survey creators must get admin approval before publishing</p>
            </div>
            <label class="toggle">
              <input type="checkbox" v-model="requireApproval" />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <div>
              <p class="settings-row-title">Allow Anonymous Responses</p>
              <p class="settings-row-sub">Permit respondents to submit surveys without identification</p>
            </div>
            <label class="toggle">
              <input type="checkbox" v-model="allowAnonymous" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>

        <!-- System Information -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h2 class="settings-section-title">System Information</h2>
            <p class="settings-section-sub">Application details and version</p>
          </div>
          <div class="sysinfo-row">
            <span class="sysinfo-label">Version</span>
            <span class="sysinfo-val">2.1.0</span>
          </div>
          <div class="sysinfo-row">
            <span class="sysinfo-label">Last Updated</span>
            <span class="sysinfo-val">January 10, 2025</span>
          </div>
          <div class="sysinfo-row">
            <span class="sysinfo-label">Environment</span>
            <span class="badge-prod">Production</span>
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
import { useRouter } from 'vue-router'
import LogoutModal from '../views/Logout.vue'

const router = useRouter()

const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
}

// ─── Icon factory ──────────────────────────────────────────────────────────────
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
const navItems = [
  { label: 'Dashboard',         icon: LayoutDashboardIcon, to: '/designer'          },
  { label: 'Survey Management', icon: ClipboardListIcon,   to: '/survey-management' },
  { label: 'Templates',         icon: LayoutTemplateIcon,  to: '/templates'         },
  { label: 'Archive',           icon: ArchiveIcon,         to: '/archive'           },
  { label: 'Users',             icon: UsersIcon,           to: '/users'             },
  { label: 'Settings',          icon: SettingsIcon,        to: '/designer-settings' },
]

// ─── Settings State ───────────────────────────────────────────────────────────
const emailNotifs     = ref(true)
const inAppNotifs     = ref(true)
const autoArchive     = ref(true)
const requireApproval = ref(false)
const allowAnonymous  = ref(false)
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
  background: #ffffff;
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

.logo-img  { width: 36px; height: 36px; object-fit: contain; }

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
.nav-item:hover  { background: #f1f5fb; color: #2563eb; }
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
  background: #ffffff;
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

/* ── Page Body ── */
.page-body {
  padding: 32px 40px;
  overflow-y: auto;
  flex: 1;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.page-title    { font-size: 1.75rem; font-weight: 700; color: #2b6cb0; }
.page-subtitle { font-size: 0.875rem; color: #718096; margin-top: 4px; }

/* ── Settings Sections ── */
.settings-section {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 24px;
  margin-bottom: 20px;
}

.settings-section-header { margin-bottom: 4px; }
.settings-section-title  { font-size: 1rem; font-weight: 600; color: #1a2233; }
.settings-section-sub    { font-size: 0.83rem; color: #718096; margin-top: 2px; }

.settings-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border-top: 1px solid #f0f4f8;
  margin-top: 8px;
}

.settings-row-title { font-size: 0.9rem; font-weight: 500; color: #1a2233; }
.settings-row-sub   { font-size: 0.78rem; color: #a0aec0; margin-top: 3px; }

/* ── Toggle Switch ── */
.toggle {
  position: relative;
  display: inline-block;
  width: 44px; height: 24px;
  flex-shrink: 0; cursor: pointer;
}
.toggle input { opacity: 0; width: 0; height: 0; }

.toggle-slider {
  position: absolute;
  inset: 0;
  background: #cbd5e0;
  border-radius: 24px;
  transition: background 0.2s;
}
.toggle-slider::before {
  content: '';
  position: absolute;
  width: 18px; height: 18px;
  left: 3px; bottom: 3px;
  background: #ffffff;
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}
.toggle input:checked + .toggle-slider           { background: #2563eb; }
.toggle input:checked + .toggle-slider::before  { transform: translateX(20px); }

/* ── System Info ── */
.sysinfo-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-top: 1px solid #f0f4f8;
  font-size: 0.88rem;
}
.sysinfo-label { color: #718096; }
.sysinfo-val   { color: #1a2233; font-weight: 500; }

.badge-prod {
  background: #276749;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 6px;
}

/* ── Responsive ── */
@media (max-width: 600px) {
  .sidebar   { display: none; }
  .page-body { padding: 20px 16px; }
}
</style>