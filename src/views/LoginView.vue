<template>
  <v-app>
    <v-main class="login-bg">
      <v-container fluid class="fill-height d-flex align-center justify-center">
        <v-card class="login-card pa-8" rounded="xl" elevation="0" width="440">
          <!-- Logo -->
          <div class="d-flex justify-center mb-4">
            <div class="logo-wrapper">
              <img
                src="../resources/SurvAI.png"
                alt="SurvAI Logo"
                class="logo-img"
              />
            </div>
          </div>

          <!-- Title -->
          <div class="text-center mb-6">
            <div class="school-name">University of Nueva Caceres</div>
            <div class="system-name">Customer Satisfaction and Feedback Management System</div>
          </div>

          <!-- User / Admin Toggle -->
          <div class="toggle-wrapper mb-6">
            <v-btn-toggle
              v-model="selectedRole"
              mandatory
              rounded="lg"
              class="role-toggle"
              density="comfortable"
            >
              <v-btn value="user" class="toggle-btn" :class="{ 'active-tab': selectedRole === 'user' }">
                User
              </v-btn>
              <v-btn value="admin" class="toggle-btn" :class="{ 'active-tab': selectedRole === 'admin' }">
                Admin
              </v-btn>
            </v-btn-toggle>
          </div>

          <!-- Login As Dropdown -->
          <v-label class="field-label mb-1">Login as</v-label>
          <v-select
            v-model="selectedUserType"
            :items="userTypeOptions"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            class="mb-4 login-select"
            hide-details
          />

          <!-- Email -->
          <v-label class="field-label mb-1">Email Address</v-label>
          <v-text-field
            v-model="email"
            placeholder="you@unc.edu.ph"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            class="mb-4 login-input"
            hide-details
            type="email"
            autocomplete="email"
          />

          <!-- Password -->
          <v-label class="field-label mb-1">Password</v-label>
          <v-text-field
            v-model="password"
            placeholder="Enter your password"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            class="mb-6 login-input"
            hide-details
            :type="showPassword ? 'text' : 'password'"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            autocomplete="current-password"
          />

          <!-- Sign In Button -->
          <v-btn
            block
            rounded="lg"
            size="large"
            class="signin-btn"
            @click="handleSignIn"
            :loading="loading"
          >
            Sign In
          </v-btn>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'

// ADD THIS
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const selectedRole = ref('user')
const selectedUserType = ref('Student')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

const userTypeOptions = computed(() => {
  if (selectedRole.value === 'user') {
    return ['Student', 'Employee', 'Parent']
  } else {
    return ['Survey Analyst', 'Survey Designer']
  }
})

// Reset dropdown when switching roles
watch(selectedRole, (newRole) => {
  if (newRole === 'user') {
    selectedUserType.value = 'Student'
  } else {
    selectedUserType.value = 'Survey Analyst'
  }
})

const handleSignIn = async () => {
  loading.value = true

  await new Promise((r) => setTimeout(r, 1200))

  // USER ACCOUNTS
  const validUsers = {
    Student: {
      email: 'student@unc.edu.ph',
      password: 'student123',
      route: '/home'
    },
    Employee: {
      email: 'employee@unc.edu.ph',
      password: 'employee123',
      route: '/home'
    },
    Parent: {
      email: 'parent@unc.edu.ph',
      password: 'parent123',
      route: '/home'
    },

    // ADMIN ACCOUNTS
    'Survey Analyst': {
      email: 'admin@unc.edu.ph',
      password: 'admin123',
      route: '/analyst'
    },
    'Survey Designer': {
      email: 'admin@unc.edu.ph',
      password: 'admin123',
      route: '/designer'
    }
  }

  const selectedAccount = validUsers[selectedUserType.value]

  if (
    email.value === selectedAccount.email &&
    password.value === selectedAccount.password
  ) {

    // SAVE TO STORE
    authStore.login({
      role: selectedRole.value,
      userType: selectedUserType.value,
      email: email.value
    })

    loading.value = false

    // REDIRECT
    router.push(selectedAccount.route)
  } else {
    loading.value = false
    alert('Invalid email or password')
  }
}
</script>

<style scoped>
/* ── Background ── */
.login-bg {
  background: linear-gradient(135deg, #dce8f5 0%, #eef3fb 50%, #d6e4f0 100%);
  min-height: 100vh;
}

/* ── Card ── */
.login-card {
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 4px 24px rgba(90, 130, 180, 0.10),
    0 1.5px 6px rgba(90, 130, 180, 0.06) !important;
}

/* ── Logo ── */
.logo-wrapper {
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-img {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

/* ── Typography ── */
.school-name {
  font-family: 'Georgia', serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e2d45;
  letter-spacing: 0.01em;
}

.system-name {
  font-size: 0.82rem;
  color: #7a94b0;
  margin-top: 4px;
  line-height: 1.4;
}

.field-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: #3a4f6a;
}

/* ── Toggle ── */
.toggle-wrapper {
  display: flex;
  justify-content: center;
}

.role-toggle {
  background: #f0f5fb !important;
  border: 1px solid #dce8f5 !important;
  border-radius: 12px !important;
  padding: 3px !important;
  width: 100%;
}

.toggle-btn {
  flex: 1;
  font-size: 0.88rem;
  font-weight: 500;
  color: #7a94b0 !important;
  background: transparent !important;
  border-radius: 10px !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  transition: all 0.2s ease;
}

.toggle-btn.active-tab,
.role-toggle .v-btn--active {
  background: #5b87c5 !important;
  color: #ffffff !important;
  box-shadow: 0 2px 8px rgba(91, 135, 197, 0.30) !important;
}

/* ── Inputs ── */
.login-input :deep(.v-field),
.login-select :deep(.v-field) {
  border-radius: 10px !important;
  background: #f8fbff !important;
  font-size: 0.88rem;
}

.login-input :deep(.v-field__outline),
.login-select :deep(.v-field__outline) {
  color: #ccd9ea !important;
}

.login-input :deep(.v-field--focused .v-field__outline),
.login-select :deep(.v-field--focused .v-field__outline) {
  color: #5b87c5 !important;
}

/* ── Sign In Button ── */
.signin-btn {
  background: #5b87c5 !important;
  color: #ffffff !important;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: none !important;
  box-shadow: 0 3px 12px rgba(91, 135, 197, 0.35) !important;
  transition: box-shadow 0.2s, background 0.2s;
}

.signin-btn:hover {
  background: #4a72ac !important;
  box-shadow: 0 5px 18px rgba(91, 135, 197, 0.45) !important;
}
/* MAKE INPUT TEXT BLACK */
.login-input :deep(input),
.login-select :deep(.v-field__input),
.login-select :deep(.v-select__selection-text) {
  color: #000000 !important;
}

/* PLACEHOLDER COLOR */
.login-input :deep(input::placeholder) {
  color: #666666 !important;
  opacity: 1;
}

/* ICON COLOR */
.login-input :deep(.v-icon),
.login-select :deep(.v-icon) {
  color: #000000 !important;
}
</style>