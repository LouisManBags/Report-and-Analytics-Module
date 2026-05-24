<template>
  <div class="app-layout">

    <!-- ── Sidebar ── -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <img src="../resources/SurvAI.png" alt="SurvAI Logo" class="logo-img" />
        <span class="logo-text">SurvAI</span>
      </div>

      <nav class="sidebar-nav">
        <a
          v-for="item in navItems"
          :key="item.label"
          href="#"
          class="nav-item"
          :class="{ active: item.active }"
          @click.prevent="navigate(item)"
        >
          <component :is="item.icon" class="nav-icon" />
          <span>{{ item.label }}</span>
        </a>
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
          <button class="icon-btn">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Users Body -->
      <main class="page-body">

        <div class="page-header">
          <div class="header-left">
            <h1 class="page-title">User Management</h1>
            <p class="page-subtitle">Manage user accounts and permissions</p>
          </div>
          <button class="btn-add" @click="showAddModal = true">
            <span>+</span> Add User
          </button>
        </div>

        <div class="table-wrapper">
          <div class="table-meta">{{ users.length }} total users</div>
          <table class="users-table">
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
              <tr v-for="user in users" :key="user.id">
                <td class="col-name">{{ user.name }}</td>
                <td class="col-email">{{ user.email }}</td>
                <td>
                  <span class="role-badge" :class="'role-' + user.role">{{ user.role }}</span>
                </td>
                <td class="col-dept">{{ user.department }}</td>
                <td>
                  <span class="status-badge" :class="user.status === 'Active' ? 'status-active' : 'status-inactive'">
                    <span class="status-dot"></span>
                    {{ user.status }}
                  </span>
                </td>
                <td class="col-last">{{ user.lastActive }}</td>
                <td class="col-actions">
                  <button class="action-btn" title="Edit">&#9998;</button>
                  <button
                    class="action-btn"
                    :class="user.status === 'Active' ? 'btn-deactivate' : 'btn-activate'"
                    :title="user.status === 'Active' ? 'Deactivate' : 'Activate'"
                    @click="toggleStatus(user)"
                  >
                    {{ user.status === 'Active' ? '&#10008;' : '&#10004;' }}
                  </button>
                  <button class="action-btn btn-delete" title="Delete" @click="deleteUser(user)">&#128465;</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Add User Modal -->
        <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
          <div class="modal">
            <h2 class="modal-title">Add New User</h2>
            <div class="form-group">
              <label>Name</label>
              <input v-model="newUser.name" type="text" placeholder="Full name" class="form-input" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="newUser.email" type="email" placeholder="email@unc.edu.ph" class="form-input" />
            </div>
            <div class="form-group">
              <label>Role</label>
              <select v-model="newUser.role" class="form-input">
                <option value="admin">admin</option>
                <option value="creator">creator</option>
                <option value="respondent">respondent</option>
              </select>
            </div>
            <div class="form-group">
              <label>Department</label>
              <input v-model="newUser.department" type="text" placeholder="Department" class="form-input" />
            </div>
            <div class="modal-actions">
              <button class="btn-cancel" @click="showAddModal = false">Cancel</button>
              <button class="btn-confirm" @click="addUser">Add User</button>
            </div>
          </div>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, defineComponent, h } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ─── Icon factory ─────────────────────────────────────────────────────────────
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
const navItems = ref([
  { label: 'Dashboard',         icon: LayoutDashboardIcon, active: false, route: '/designer' },
  { label: 'Survey Management', icon: ClipboardListIcon,   active: false, route: '/survey-management' },
  { label: 'Templates',         icon: LayoutTemplateIcon,  active: false, route: '/templates' },
  { label: 'Archive',           icon: ArchiveIcon,         active: false, route: '/archive' },
  { label: 'Users',             icon: UsersIcon,           active: true,  route: '/users' },
  { label: 'Settings',          icon: SettingsIcon,        active: false, route: '/designer-settings' },
])

function navigate(item) {
  navItems.value.forEach(n => (n.active = false))
  item.active = true
  router.push(item.route)
}

// ─── Users Data ──────────────────────────────────────────────────────────────
const users = ref([
  { id: 1, name: 'Admin User',  email: 'admin@unc.edu.ph',       role: 'admin',      department: 'Administration', status: 'Active',   lastActive: '2 hours ago' },
  { id: 2, name: 'John Doe',    email: 'john.doe@unc.edu.ph',    role: 'creator',    department: 'Engineering',    status: 'Active',   lastActive: '1 day ago' },
  { id: 3, name: 'Jane Smith',  email: 'jane.smith@unc.edu.ph',  role: 'creator',    department: 'Business',       status: 'Active',   lastActive: '3 days ago' },
  { id: 4, name: 'Bob Johnson', email: 'bob.johnson@unc.edu.ph', role: 'respondent', department: 'Arts & Sciences',status: 'Inactive', lastActive: '2 weeks ago' },
])

// ─── Modal ────────────────────────────────────────────────────────────────────
const showAddModal = ref(false)
const newUser = ref({ name: '', email: '', role: 'creator', department: '' })

function addUser() {
  if (!newUser.value.name || !newUser.value.email) return
  users.value.push({
    id: Date.now(),
    ...newUser.value,
    status: 'Active',
    lastActive: 'Just now',
  })
  newUser.value = { name: '', email: '', role: 'creator', department: '' }
  showAddModal.value = false
}

function toggleStatus(user) {
  user.status = user.status === 'Active' ? 'Inactive' : 'Active'
}

function deleteUser(user) {
  users.value = users.value.filter(u => u.id !== user.id)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.app-layout {
  font-family: 'DM Sans', sans-serif;
  display: flex; min-height: 100vh;
  background: #f4f6fa; color: #1a2233;
}

/* ── Sidebar ── */
.sidebar {
  width: 220px; min-width: 220px; background: #fff;
  border-right: 1px solid #e8edf4;
  display: flex; flex-direction: column; padding: 24px 0 20px;
}
.sidebar-logo {
  display: flex; align-items: center; gap: 10px;
  padding: 0 20px 24px; border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 36px; height: 36px; object-fit: contain; }
.logo-text { font-family: 'DM Serif Display', serif; font-size: 22px; color: #1e2b3c; }
.sidebar-nav { flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 16px 12px; }
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 8px;
  text-decoration: none; color: #64748b;
  font-size: 13.5px; font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover  { background: #f1f5fb; color: #2563eb; }
.nav-item.active { background: #2563eb; color: #fff; }
.nav-icon { flex-shrink: 0; }
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px 0; border-top: 1px solid #e8edf4;
}
.user-avatar {
  width: 34px; height: 34px; background: #2563eb; color: #fff;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.user-info { display: flex; flex-direction: column; }
.user-name { font-size: 13px; font-weight: 600; color: #1e2b3c; }
.user-role { font-size: 11px; color: #94a3b8; }

/* ── Main ── */
.main-wrapper { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 28px; height: 52px;
  background: #fff; border-bottom: 1px solid #e8edf4; flex-shrink: 0;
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
.notif-badge {
  position: absolute; top: 4px; right: 4px;
  background: #ef4444; color: #fff; font-size: 10px; font-weight: 700;
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}

/* ── Page Body ── */
.page-body { padding: 32px 40px; overflow-y: auto; }
.page-header {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 24px;
}
.page-title { font-size: 1.75rem; font-weight: 700; color: #2b6cb0; }
.page-subtitle { font-size: 0.875rem; color: #718096; margin-top: 4px; }

.btn-add {
  display: flex; align-items: center; gap: 6px;
  background: #2b6cb0; color: #fff; border: none;
  border-radius: 8px; padding: 10px 20px;
  font-size: 0.9rem; font-weight: 600; cursor: pointer;
  transition: background 0.2s; font-family: 'DM Sans', sans-serif;
}
.btn-add:hover { background: #2c5282; }

/* ── Table ── */
.table-wrapper {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;
}
.table-meta {
  padding: 14px 20px; font-size: 0.85rem; color: #718096;
  border-bottom: 1px solid #e2e8f0;
}
.users-table { width: 100%; border-collapse: collapse; }
.users-table thead tr { background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
.users-table th {
  padding: 12px 16px; text-align: left;
  font-size: 0.8rem; font-weight: 600; color: #64748b; white-space: nowrap;
}
.users-table tbody tr { border-bottom: 1px solid #f0f4f8; }
.users-table tbody tr:last-child { border-bottom: none; }
.users-table tbody tr:hover { background: #f8fafc; }
.users-table td { padding: 14px 16px; font-size: 0.875rem; color: #1a2233; }

.col-name  { font-weight: 500; }
.col-email { color: #64748b; }
.col-dept  { color: #718096; }
.col-last  { color: #a0aec0; white-space: nowrap; }

.role-badge {
  display: inline-block; font-size: 0.75rem; font-weight: 600;
  padding: 3px 12px; border-radius: 20px;
}
.role-admin     { background: #2b6cb0; color: #fff; }
.role-creator   { background: #2d7d6b; color: #fff; }
.role-respondent{ background: #f0f4f8; color: #64748b; border: 1px solid #e2e8f0; }

.status-badge {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 0.82rem; font-weight: 500;
}
.status-active  { color: #276749; }
.status-inactive{ color: #a0aec0; }
.status-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: currentColor;
}

.col-actions { display: flex; gap: 6px; }
.action-btn {
  background: none; border: none; cursor: pointer;
  font-size: 1rem; color: #718096; padding: 5px;
  border-radius: 5px; transition: color 0.15s, background 0.15s;
}
.action-btn:hover { background: #f0f4f8; }
.btn-deactivate { color: #e53e3e; }
.btn-deactivate:hover { background: #fff5f5; }
.btn-activate { color: #38a169; }
.btn-activate:hover { background: #f0fff4; }
.btn-delete { color: #e53e3e; }
.btn-delete:hover { background: #fff5f5; }

/* ── Modal ── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center; z-index: 100;
}
.modal {
  background: #fff; border-radius: 12px; padding: 32px;
  width: 400px; max-width: 95vw; box-shadow: 0 20px 60px rgba(0,0,0,0.15);
}
.modal-title { font-size: 1.2rem; font-weight: 700; color: #1a2233; margin-bottom: 20px; }
.form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 16px; }
.form-group label { font-size: 0.8rem; font-weight: 600; color: #64748b; }
.form-input {
  border: 1px solid #e2e8f0; border-radius: 7px; padding: 9px 12px;
  font-size: 0.875rem; color: #1a2233;
  font-family: 'DM Sans', sans-serif; outline: none;
  transition: border-color 0.15s;
}
.form-input:focus { border-color: #2b6cb0; }
.modal-actions { display: flex; gap: 12px; margin-top: 24px; justify-content: flex-end; }
.btn-cancel {
  padding: 9px 20px; border: 1px solid #e2e8f0; border-radius: 7px;
  background: #fff; color: #64748b; cursor: pointer; font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif; font-weight: 500;
}
.btn-cancel:hover { background: #f7fafc; }
.btn-confirm {
  padding: 9px 20px; border: none; border-radius: 7px;
  background: #2b6cb0; color: #fff; cursor: pointer; font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif; font-weight: 600;
}
.btn-confirm:hover { background: #2c5282; }

@media (max-width: 600px) {
  .sidebar   { display: none; }
  .page-body { padding: 20px 16px; }
}
</style>