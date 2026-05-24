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
          <button class="icon-btn">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="dashboard-body">

        <!-- Page Header -->
        <div class="page-header">
          <h1 class="page-title">My Profile</h1>
          <p class="page-subtitle">View and manage your account information</p>
        </div>

        <!-- Profile Card -->
        <div class="card">
          <!-- Name + Role + Edit -->
          <div class="profile-top">
            <div class="profile-avatar-wrap">
              <div class="profile-avatar"><UserIcon /></div>
            </div>
            <div class="profile-identity">
              <h2 class="profile-name">{{ profile.fullName }}</h2>
              <span class="role-badge">{{ profile.role }}</span>
            </div>
            <button class="edit-btn" @click="toggleEdit">
              <EditIcon />
              {{ isEditing ? 'Cancel' : 'Edit Profile' }}
            </button>
          </div>

          <hr class="divider" />

          <!-- Personal Information -->
          <div class="section">
            <h3 class="section-title">Personal Information</h3>

            <!-- View Mode -->
            <div v-if="!isEditing" class="info-list">
              <div class="info-item">
                <div class="info-icon-wrap"><UserIcon /></div>
                <div class="info-text">
                  <span class="info-label">Full Name</span>
                  <span class="info-value">{{ profile.fullName }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon-wrap"><MailIcon /></div>
                <div class="info-text">
                  <span class="info-label">Email Address</span>
                  <span class="info-value">{{ profile.email }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon-wrap"><BuildingIcon /></div>
                <div class="info-text">
                  <span class="info-label">Department</span>
                  <span class="info-value">{{ profile.department }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon-wrap"><CalendarIcon /></div>
                <div class="info-text">
                  <span class="info-label">Member Since</span>
                  <span class="info-value">{{ profile.memberSince }}</span>
                </div>
              </div>
            </div>

            <!-- Edit Mode -->
            <div v-else class="edit-form">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input v-model="editForm.fullName" class="form-input" type="text" placeholder="Full Name" />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input v-model="editForm.email" class="form-input" type="email" placeholder="Email Address" />
              </div>
              <div class="form-group">
                <label class="form-label">Department</label>
                <select v-model="editForm.department" class="form-input">
                  <option>College of Computer Studies</option>
                  <option>College of Engineering</option>
                  <option>College of Business Administration</option>
                  <option>College of Education</option>
                  <option>College of Arts & Sciences</option>
                  <option>College of Nursing</option>
                </select>
              </div>
              <div class="form-actions">
                <button class="btn-save" @click="saveProfile">Save Changes</button>
                <button class="btn-cancel" @click="toggleEdit">Cancel</button>
              </div>
            </div>
          </div>

          <hr class="divider" />

          <!-- Account Statistics -->
          <div class="section">
            <h3 class="section-title">Account Statistics</h3>
            <div class="stats-row">
              <div class="stat-item" v-for="s in stats" :key="s.label">
                <span class="stat-label">{{ s.label }}</span>
                <span class="stat-value">{{ s.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Security Settings Card -->
        <div class="card">
          <h3 class="section-title">Security Settings</h3>
          <p class="section-sub">Manage your account security</p>

          <div class="security-actions">
            <button class="btn-outline" @click="showPasswordModal = true">
              <LockIcon /> Change Password
            </button>
            <button class="btn-outline danger">
              <ShieldIcon /> Enable Two-Factor Authentication
            </button>
          </div>

          <div class="security-info">
            <div class="security-row">
              <div class="security-left">
                <span class="security-label">Last Login</span>
                <span class="security-value">Today at {{ lastLogin }}</span>
              </div>
              <span class="security-status safe">Secure</span>
            </div>
            <div class="security-row">
              <div class="security-left">
                <span class="security-label">Password Strength</span>
                <span class="security-value">Strong</span>
              </div>
              <div class="password-strength-bar">
                <div class="strength-fill strong"></div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>

    <!-- Change Password Modal -->
    <div v-if="showPasswordModal" class="modal-overlay" @click.self="showPasswordModal = false">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">Change Password</h3>
          <button class="modal-close" @click="showPasswordModal = false"><XIcon /></button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Current Password</label>
            <input v-model="passwordForm.current" class="form-input" type="password" placeholder="Current password" />
          </div>
          <div class="form-group">
            <label class="form-label">New Password</label>
            <input v-model="passwordForm.newPass" class="form-input" type="password" placeholder="New password" />
          </div>
          <div class="form-group">
            <label class="form-label">Confirm New Password</label>
            <input v-model="passwordForm.confirm" class="form-input" type="password" placeholder="Confirm new password" />
          </div>
          <p v-if="passwordError" class="password-error">{{ passwordError }}</p>
        </div>
        <div class="modal-footer">
          <button class="btn-save" @click="changePassword">Update Password</button>
          <button class="btn-cancel" @click="showPasswordModal = false">Cancel</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, defineComponent, h } from 'vue'
import { useRoute } from 'vue-router'
import survAILogo from '@/resources/SurvAI.png'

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
const MailIcon     = mk([['path',{d:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z'}],['polyline',{points:'22,6 12,13 2,6'}]])
const BuildingIcon = mk([['rect',{x:2,y:3,width:20,height:18,rx:2}],['line',{x1:8,y1:21,x2:8,y2:3}],['line',{x1:16,y1:21,x2:16,y2:3}]])
const CalendarIcon = mk([['rect',{x:3,y:4,width:18,height:18,rx:2,ry:2}],['line',{x1:16,y1:2,x2:16,y2:6}],['line',{x1:8,y1:2,x2:8,y2:6}],['line',{x1:3,y1:10,x2:21,y2:10}]])
const EditIcon     = mk([['path',{d:'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'}],['path',{d:'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z'}]])
const LockIcon     = mk([['rect',{x:3,y:11,width:18,height:11,rx:2,ry:2}],['path',{d:'M7 11V7a5 5 0 0 1 10 0v4'}]])
const ShieldIcon   = mk([['path',{d:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'}]])
const XIcon        = mk([['line',{x1:18,y1:6,x2:6,y2:18}],['line',{x1:6,y1:6,x2:18,y2:18}]])

// ─── Route ────────────────────────────────────────────────────────────────────
const route = useRoute()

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

// ─── Profile Data ─────────────────────────────────────────────────────────────
const profile = reactive({
  fullName:    'John Doe',
  email:       'john.doe@unc.edu.ph',
  department:  'College of Computer Studies',
  memberSince: 'January 2025',
  role:        'Student',
})

const stats = ref([
  { label: 'Surveys Completed', value: '24'     },
  { label: 'Current Streak',    value: '7 days' },
  { label: 'Badges Earned',     value: '5'      },
])

const lastLogin = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

// ─── Edit Mode ────────────────────────────────────────────────────────────────
const isEditing = ref(false)
const editForm  = reactive({ ...profile })

function toggleEdit() {
  if (!isEditing.value) {
    Object.assign(editForm, profile)
  }
  isEditing.value = !isEditing.value
}

function saveProfile() {
  Object.assign(profile, editForm)
  isEditing.value = false
}

// ─── Password Modal ───────────────────────────────────────────────────────────
const showPasswordModal = ref(false)
const passwordError     = ref('')
const passwordForm      = reactive({ current: '', newPass: '', confirm: '' })

function changePassword() {
  passwordError.value = ''
  if (!passwordForm.current || !passwordForm.newPass || !passwordForm.confirm) {
    passwordError.value = 'Please fill in all fields.'
    return
  }
  if (passwordForm.newPass !== passwordForm.confirm) {
    passwordError.value = 'New passwords do not match.'
    return
  }
  if (passwordForm.newPass.length < 8) {
    passwordError.value = 'Password must be at least 8 characters.'
    return
  }
  // Success
  showPasswordModal.value = false
  passwordForm.current = ''
  passwordForm.newPass = ''
  passwordForm.confirm = ''
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.app-wrapper {
  display: flex; height: 100vh;
  background: #f3f6fb;
  font-family: 'DM Sans', sans-serif;
  color: #1e2b3c;
}

/* ─── Sidebar ─────────────────────────────────────────────── */
.sidebar {
  width: 220px; min-width: 220px;
  background: #fff; border-right: 1px solid #e8edf4;
  display: flex; flex-direction: column; padding: 24px 0 20px;
}
.sidebar-logo {
  display: flex; align-items: center; justify-content: center;
  padding: 0 20px 24px; border-bottom: 1px solid #e8edf4;
}
.logo-img { width: 48px; height: 48px; object-fit: contain; }

.sidebar-nav {
  flex: 1; display: flex; flex-direction: column;
  gap: 2px; padding: 16px 12px;
}
.nav-item {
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
  background: #ef4444; color: #fff; font-size: 10px; font-weight: 700;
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
.page-title { font-size: 24px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Card ────────────────────────────────────────────────── */
.card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; padding: 28px 32px;
  display: flex; flex-direction: column; gap: 20px;
}

.divider { border: none; border-top: 1px solid #e8edf4; }

/* ─── Profile Top ─────────────────────────────────────────── */
.profile-top {
  display: flex; align-items: center; gap: 18px;
}
.profile-avatar-wrap {
  width: 64px; height: 64px; border-radius: 50%;
  background: #eef2fb; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; color: #5b8fd4;
}
.profile-avatar { display: flex; }
.profile-identity { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.profile-name { font-size: 20px; font-weight: 700; color: #1e2b3c; }
.role-badge {
  display: inline-block; background: #16a34a; color: #fff;
  font-size: 12px; font-weight: 600; padding: 3px 12px; border-radius: 99px;
  width: fit-content;
}
.edit-btn {
  display: flex; align-items: center; gap: 7px;
  border: 1.5px solid #d1d9e6; background: #fff; border-radius: 8px;
  padding: 9px 18px; font-size: 13.5px; font-weight: 600; color: #1e2b3c;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: border-color 0.15s, background 0.15s;
}
.edit-btn:hover { border-color: #2563eb; background: #f0f5ff; color: #2563eb; }

/* ─── Section ─────────────────────────────────────────────── */
.section { display: flex; flex-direction: column; gap: 14px; }
.section-title { font-size: 15px; font-weight: 700; color: #1e2b3c; }
.section-sub { font-size: 13px; color: #94a3b8; margin-top: -10px; }

/* ─── Info List ───────────────────────────────────────────── */
.info-list { display: flex; flex-direction: column; gap: 4px; }
.info-item {
  display: flex; align-items: center; gap: 16px;
  padding: 12px 0; border-bottom: 1px solid #f1f5fb;
}
.info-item:last-child { border-bottom: none; }
.info-icon-wrap {
  width: 38px; height: 38px; background: #eef2fb; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  color: #5b8fd4; flex-shrink: 0;
}
.info-text { display: flex; flex-direction: column; gap: 2px; }
.info-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.info-value { font-size: 14.5px; font-weight: 600; color: #1e2b3c; }

/* ─── Edit Form ───────────────────────────────────────────── */
.edit-form { display: flex; flex-direction: column; gap: 14px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 12px; font-weight: 600; color: #64748b; }
.form-input {
  border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 10px 14px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  outline: none; transition: border-color 0.15s;
  background: #fff;
}
.form-input:focus { border-color: #2563eb; }
.form-actions { display: flex; gap: 10px; margin-top: 4px; }

/* ─── Stats ───────────────────────────────────────────────── */
.stats-row {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 0; border: 1px solid #e8edf4; border-radius: 10px; overflow: hidden;
}
.stat-item {
  display: flex; flex-direction: column; gap: 6px;
  padding: 20px 24px; border-right: 1px solid #e8edf4;
}
.stat-item:last-child { border-right: none; }
.stat-label { font-size: 13px; color: #64748b; font-weight: 500; }
.stat-value { font-size: 28px; font-weight: 800; color: #2563eb; }

/* ─── Security ────────────────────────────────────────────── */
.security-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.btn-outline {
  display: flex; align-items: center; gap: 8px;
  border: 1.5px solid #d1d9e6; background: #fff; border-radius: 8px;
  padding: 10px 18px; font-size: 13.5px; font-weight: 600; color: #1e2b3c;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: border-color 0.15s, background 0.15s;
}
.btn-outline:hover { border-color: #2563eb; background: #f0f5ff; color: #2563eb; }
.btn-outline.danger:hover { border-color: #ef4444; background: #fef2f2; color: #ef4444; }

.security-info { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }
.security-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0; border-bottom: 1px solid #f1f5fb;
}
.security-row:last-child { border-bottom: none; }
.security-left { display: flex; flex-direction: column; gap: 2px; }
.security-label { font-size: 12px; color: #94a3b8; font-weight: 500; }
.security-value { font-size: 14px; font-weight: 600; color: #1e2b3c; }
.security-status {
  font-size: 12px; font-weight: 700; padding: 4px 12px;
  border-radius: 99px;
}
.security-status.safe { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }

.password-strength-bar {
  width: 120px; height: 7px; background: #e8edf4;
  border-radius: 99px; overflow: hidden;
}
.strength-fill { height: 100%; border-radius: 99px; }
.strength-fill.strong { width: 85%; background: #22c55e; }

/* ─── Buttons ─────────────────────────────────────────────── */
.btn-save {
  background: #2563eb; color: #fff; border: none; border-radius: 8px;
  padding: 10px 20px; font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: background 0.15s;
}
.btn-save:hover { background: #1d4ed8; }
.btn-cancel {
  background: #fff; color: #64748b; border: 1.5px solid #d1d9e6;
  border-radius: 8px; padding: 10px 20px; font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: border-color 0.15s;
}
.btn-cancel:hover { border-color: #94a3b8; }

/* ─── Modal ───────────────────────────────────────────────── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(15,23,42,0.35);
  display: flex; align-items: center; justify-content: center;
  z-index: 100;
}
.modal {
  background: #fff; border-radius: 14px; padding: 28px;
  width: 100%; max-width: 420px;
  display: flex; flex-direction: column; gap: 20px;
  box-shadow: 0 20px 60px rgba(15,23,42,0.15);
}
.modal-header { display: flex; align-items: center; justify-content: space-between; }
.modal-title { font-size: 17px; font-weight: 700; color: #1e2b3c; }
.modal-close {
  background: none; border: none; cursor: pointer;
  color: #94a3b8; display: flex; align-items: center; justify-content: center;
  padding: 4px; border-radius: 6px; transition: background 0.15s;
}
.modal-close:hover { background: #f1f5fb; color: #1e2b3c; }
.modal-body { display: flex; flex-direction: column; gap: 14px; }
.modal-footer { display: flex; gap: 10px; }
.password-error { font-size: 13px; color: #ef4444; font-weight: 500; }
</style>