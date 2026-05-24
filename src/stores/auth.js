import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    role: '',
    userType: '',
    email: ''
  }),

  actions: {
    login(userData) {
      this.isAuthenticated = true
      this.role = userData.role
      this.userType = userData.userType
      this.email = userData.email
    },

    logout() {
      this.isAuthenticated = false
      this.role = ''
      this.userType = ''
      this.email = ''
    }
  }
})