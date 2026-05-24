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

        <!-- Page Header -->
        <div class="page-header-row">
          <div>
            <h1 class="page-title">User Management</h1>
            <p class="page-subtitle">Manage user accounts and permissions</p>
          </div>
          <button class="btn-primary" @click="openAdd">
            <PlusIcon /> Add User
          </button>
        </div>

        <p class="count-label">{{ users.length }} total users</p>

        <!-- Table -->
        <div class="card">
          <table class="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Last Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(user, i) in users" :key="user.id" :class="{ 'row-alt': i % 2 !== 0 }">
                <td>
                  <div class="name-cell">
                    <div class="mini-avatar" :class="user.status === 'Active' ? 'avatar-active' : 'avatar-inactive'">
                      {{ initials(user.name) }}
                    </div>
                    <span class="user-name-cell">{{ user.name }}</span>
                  </div>
                </td>
                <td class="muted">{{ user.email }}</td>
                <td>
                  <span class="role-badge" :class="'role-' + user.role">{{ user.role }}</span>
                </td>
                <td class="muted">{{ user.department }}</td>
                <td>
                  <span class="status-cell" :class="user.status === 'Active' ? 'status-active' : 'status-inactive'">
                    <CheckIcon v-if="user.status === 'Active'" />
                    <XCircleIcon v-else />
                    {{ user.status }}
                  </span>
                </td>
                <td class="muted">{{ user.lastActive }}</td>
                <td>
                  <div class="action-btns">
                    <button class="action-btn edit-btn" title="Edit" @click="openEdit(user)">
                      <EditIcon />
                    </button>
                    <button class="action-btn ban-btn" :title="user.status === 'Active' ? 'Deactivate' : 'Activate'" @click="toggleStatus(user.id)">
                      <BanIcon />
                    </button>
                    <button class="action-btn delete-btn" title="Delete" @click="deleteId = user.id">
                      <TrashIcon />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showModal" class="overlay" @click.self="showModal = false">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">{{ editUser ? 'Edit User' : 'Add User' }}</h2>
          <button class="close-btn" @click="showModal = false"><XIcon /></button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Name</label>
            <input class="form-input" type="text" placeholder="Full name" v-model="form.name" />
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input class="form-input" type="email" placeholder="email@unc.edu.ph" v-model="form.email" />
          </div>
          <div class="form-group">
            <label class="form-label">Department</label>
            <input class="form-input" type="text" placeholder="e.g. Engineering" v-model="form.department" />
          </div>
          <div class="form-two-col">
            <div class="form-group">
              <label class="form-label">Role</label>
              <select class="form-select" v-model="form.role">
                <option value="admin">Admin</option>
                <option value="creator">Creator</option>
                <option value="respondent">Respondent</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Status</label>
              <select class="form-select" v-model="form.status">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" @click="showModal = false">Cancel</button>
          <button class="btn-primary" @click="saveUser">{{ editUser ? 'Save Changes' : 'Add User' }}</button>
        </div>
      </div>
    </div>

    <!-- Delete Confirm Modal -->
    <div v-if="deleteId" class="overlay" @click.self="deleteId = null">
      <div class="modal modal-sm">
        <div class="modal-header">
          <h2 class="modal-title danger">Delete User</h2>
          <button class="close-btn" @click="deleteId = null"><XIcon /></button>
        </div>
        <div class="modal-body">
          <p class="delete-msg">
            Are you sure you want to delete
            <strong>{{ users.find(u => u.id === deleteId)?.name }}</strong>?
            This action cannot be undone.
          </p>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" @click="deleteId = null">Cancel</button>
          <button class="btn-danger" @click="deleteUser(deleteId)">Delete</button>
        </div>
      </div>
    </div>

    <!-- Logout Confirm Modal -->
    <div v-if="showLogoutModal" class="overlay" @click.self="showLogoutModal = false">
      <div class="modal modal-sm">
        <div class="modal-header">
          <h2 class="modal-title">Confirm Logout</h2>
          <button class="close-btn" @click="showLogoutModal = false"><XIcon /></button>
        </div>
        <div class="modal-body">
          <p class="delete-msg">Are you sure you want to log out of SurvAI?</p>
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
import { ref, reactive, defineComponent, h } from 'vue'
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
const EditIcon = mk([
  ['path', { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }],
  ['path', { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }],
])
const BanIcon = mk([
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['line',   { x1: 4.93, y1: 4.93, x2: 19.07, y2: 19.07 }],
])
const TrashIcon = mk([
  ['polyline', { points: '3 6 5 6 21 6' }],
  ['path',     { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }],
  ['path',     { d: 'M10 11v6' }],
  ['path',     { d: 'M14 11v6' }],
  ['path',     { d: 'M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }],
])
const CheckIcon = mk([
  ['circle',   { cx: 12, cy: 12, r: 10 }],
  ['polyline', { points: '9 12 11 14 15 10' }],
])
const XCircleIcon = mk([
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['line',   { x1: 15, y1: 9,  x2: 9,  y2: 15 }],
  ['line',   { x1: 9,  y1: 9,  x2: 15, y2: 15 }],
])
const PlusIcon = mk([
  ['line', { x1: 12, y1: 5,  x2: 12, y2: 19 }],
  ['line', { x1: 5,  y1: 12, x2: 19, y2: 12 }],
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

// ─── Users state ──────────────────────────────────────────────────────────────
const users = ref([
  { id: 1, name: 'Admin User',  email: 'admin@unc.edu.ph',       role: 'admin',      department: 'Administration',  status: 'Active',   lastActive: '2 hours ago' },
  { id: 2, name: 'John Doe',    email: 'john.doe@unc.edu.ph',    role: 'creator',    department: 'Engineering',     status: 'Active',   lastActive: '1 day ago'   },
  { id: 3, name: 'Jane Smith',  email: 'jane.smith@unc.edu.ph',  role: 'creator',    department: 'Business',        status: 'Active',   lastActive: '3 days ago'  },
  { id: 4, name: 'Bob Johnson', email: 'bob.johnson@unc.edu.ph', role: 'respondent', department: 'Arts & Sciences', status: 'Inactive', lastActive: '2 weeks ago' },
])

const showModal = ref(false)
const editUser  = ref(null)
const deleteId  = ref(null)

const form = reactive({ name: '', email: '', role: 'respondent', department: '', status: 'Active' })

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

function openAdd() {
  editUser.value = null
  Object.assign(form, { name: '', email: '', role: 'respondent', department: '', status: 'Active' })
  showModal.value = true
}

function openEdit(user) {
  editUser.value = user
  Object.assign(form, { name: user.name, email: user.email, role: user.role, department: user.department, status: user.status })
  showModal.value = true
}

function saveUser() {
  if (!form.name || !form.email) return
  if (editUser.value) {
    const idx = users.value.findIndex(u => u.id === editUser.value.id)
    if (idx !== -1) Object.assign(users.value[idx], { ...form })
  } else {
    users.value.push({ id: Date.now(), ...form, lastActive: 'Just now' })
  }
  showModal.value = false
}

function toggleStatus(id) {
  const user = users.value.find(u => u.id === id)
  if (user) user.status = user.status === 'Active' ? 'Inactive' : 'Active'
}

function deleteUser(id) {
  users.value = users.value.filter(u => u.id !== id)
  deleteId.value = null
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
  display: flex; flex-direction: column; gap: 16px;
}
.dashboard-body::-webkit-scrollbar { width: 5px; }
.dashboard-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

.page-header-row {
  display: flex; align-items: flex-start;
  justify-content: space-between; gap: 16px;
}
.page-title {
  font-family: 'DM Serif Display', serif;
  font-size: 26px; color: #2563eb; font-weight: 400;
}
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }
.count-label { font-size: 13px; color: #64748b; }

/* ─── Card / Table ────────────────────────────────────────── */
.card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; overflow: hidden;
}
.user-table { width: 100%; border-collapse: collapse; }
.user-table th {
  text-align: left; padding: 12px 16px;
  font-size: 12px; font-weight: 700; color: #64748b;
  border-bottom: 2px solid #e8edf4;
  text-transform: uppercase; letter-spacing: 0.04em;
  background: #f8fafd;
}
.user-table td {
  padding: 13px 16px; font-size: 13.5px; color: #1e2b3c;
  border-bottom: 1px solid #f1f5fb;
  vertical-align: middle;
}
.user-table tr:last-child td { border-bottom: none; }
.row-alt td { background: #fafbfd; }
.user-table tr:hover td { background: #f0f5ff; }

.name-cell { display: flex; align-items: center; gap: 10px; }
.mini-avatar {
  width: 30px; height: 30px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; flex-shrink: 0;
}
.avatar-active   { background: #dbeafe; color: #2563eb; }
.avatar-inactive { background: #f1f5f9; color: #94a3b8; }
.user-name-cell  { font-weight: 600; color: #1e2b3c; }
.muted { color: #64748b; }

/* Role badges */
.role-badge {
  font-size: 12px; font-weight: 600;
  padding: 3px 10px; border-radius: 20px;
  display: inline-block;
}
.role-admin      { background: #dbeafe; color: #1d4ed8; border: 1px solid #bfdbfe; }
.role-creator    { background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
.role-respondent { background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }

/* Status */
.status-cell {
  display: flex; align-items: center; gap: 5px; font-weight: 500;
}
.status-active   { color: #16a34a; }
.status-inactive { color: #94a3b8; }

/* Action buttons */
.action-btns { display: flex; gap: 6px; }
.action-btn {
  background: none; border: none; cursor: pointer;
  padding: 5px 6px; border-radius: 6px;
  display: flex; align-items: center;
  transition: background 0.15s;
}
.action-btn:hover { background: #f1f5fb; }
.edit-btn   { color: #2563eb; }
.ban-btn    { color: #f97316; }
.delete-btn { color: #ef4444; }

/* ─── Buttons ─────────────────────────────────────────────── */
.btn-primary {
  display: flex; align-items: center; gap: 6px;
  background: #2563eb; color: #fff;
  border: none; border-radius: 9px;
  padding: 10px 18px; font-size: 14px; font-weight: 600;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;
}
.btn-primary:hover { background: #1d4ed8; }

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
.modal-title.danger { color: #ef4444; }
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
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 12px; font-weight: 600; color: #64748b; }
.form-input {
  border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 9px 12px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  outline: none; width: 100%;
  transition: border-color 0.15s;
}
.form-input:focus { border-color: #2563eb; }
.form-select {
  border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 9px 12px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  outline: none; width: 100%; background: #fff;
  transition: border-color 0.15s;
}
.form-select:focus { border-color: #2563eb; }
.form-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.delete-msg { font-size: 14px; color: #64748b; line-height: 1.6; }
.delete-msg strong { color: #1e2b3c; }
</style>