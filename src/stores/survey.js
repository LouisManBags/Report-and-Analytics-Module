// src/stores/survey.js
import { defineStore } from 'pinia'

export const useSurveyStore = defineStore('survey', {
  state: () => ({
    surveys: [
      {
        id: 1,
        title: 'Institutional CSAT/NPS/HI Survey – College of Computer and Information Sciences',
        duration: '15–20 minutes',
        due: '12/31/2025',
        status: 'Not Started'
      },
      {
        id: 2,
        title: 'CSAT/NPS/HI Survey – University Registrar',
        duration: '12–15 minutes',
        due: '12/31/2025',
        status: 'Not Started'
      },
      {
        id: 3,
        title: 'CSAT/NPS/HI Survey – Library',
        duration: '12–15 minutes',
        due: '12/31/2025',
        status: 'Not Started'
      }
    ]
  }),

  getters: {
    totalSurveys: (state) => state.surveys.length,
    completedSurveys: (state) => state.surveys.filter(s => s.status === 'Completed').length,
    inProgressSurveys: (state) => state.surveys.filter(s => s.status === 'In Progress').length,
    pendingSurveys: (state) => state.surveys.filter(s => s.status === 'Not Started').length
  },

  actions: {
    startSurvey(id) {
      const survey = this.surveys.find(s => s.id === id)
      if (survey) survey.status = 'In Progress'
    },
    completeSurvey(id) {
      const survey = this.surveys.find(s => s.id === id)
      if (survey) survey.status = 'Completed'
    },
    addSurvey(survey) {
      this.surveys.push(survey)
    },
    removeSurvey(id) {
      this.surveys = this.surveys.filter(s => s.id !== id)
    }
  }
})
