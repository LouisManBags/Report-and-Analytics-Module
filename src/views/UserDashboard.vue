<template>
  <v-app>
    <!-- ═══ SIDEBAR ═══ -->
    <v-navigation-drawer permanent width="240">
      <div class="pa-6 text-center">
        <img :src="logo" width="70" />
      </div>

      <v-list nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.title"
          :prepend-icon="item.icon"
          :title="item.title"
          :active="item.active"
          active-color="primary"
          rounded="xl"
          @click="setActiveNav(item)"
        />
      </v-list>
    </v-navigation-drawer>

    <!-- ═══ MAIN ═══ -->
    <v-main class="bg-grey-lighten-4">
      <!-- APP BAR -->
      <v-app-bar flat color="white">
        <v-toolbar-title class="text-primary font-weight-bold text-h5">
          SurvAI
        </v-toolbar-title>

        <v-spacer />

        <v-btn icon variant="text">
          <v-badge color="error" content="2">
            <v-icon>mdi-bell-outline</v-icon>
          </v-badge>
        </v-btn>

        <v-btn variant="text" prepend-icon="mdi-logout">
          Logout
        </v-btn>
      </v-app-bar>

      <v-container fluid class="pa-6">
        <!-- PAGE TITLE -->
        <div class="mb-6">
          <h1 class="text-h4 font-weight-bold">Survey Dashboard</h1>
          <p class="text-subtitle-1 text-grey">Manage and respond to assigned surveys</p>
        </div>

        <!-- ═══ STAT CARDS ═══ -->
        <v-row class="mb-2">
          <v-col cols="12" sm="6" md="3">
            <v-card rounded="xl" class="pa-5" elevation="0" border>
              <div class="d-flex justify-space-between align-center">
                <div>
                  <p class="text-grey text-body-2 mb-1">Total Surveys</p>
                  <span class="text-h3 font-weight-bold">{{ surveyStore.totalSurveys }}</span>
                </div>
                <v-avatar color="blue-lighten-5" size="48" rounded="lg">
                  <v-icon color="primary">mdi-file-document-outline</v-icon>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card rounded="xl" class="pa-5" elevation="0" border>
              <div class="d-flex justify-space-between align-center">
                <div>
                  <p class="text-grey text-body-2 mb-1">Completed</p>
                  <span class="text-h3 font-weight-bold">{{ surveyStore.completedSurveys }}</span>
                </div>
                <v-avatar color="green-lighten-5" size="48" rounded="lg">
                  <v-icon color="green">mdi-check-circle</v-icon>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card rounded="xl" class="pa-5" elevation="0" border>
              <div class="d-flex justify-space-between align-center">
                <div>
                  <p class="text-grey text-body-2 mb-1">In Progress</p>
                  <span class="text-h3 font-weight-bold">{{ surveyStore.inProgressSurveys }}</span>
                </div>
                <v-avatar color="orange-lighten-5" size="48" rounded="lg">
                  <v-icon color="orange">mdi-progress-clock</v-icon>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card rounded="xl" class="pa-5" elevation="0" border>
              <div class="d-flex justify-space-between align-center">
                <div>
                  <p class="text-grey text-body-2 mb-1">Pending</p>
                  <span class="text-h3 font-weight-bold">{{ surveyStore.pendingSurveys }}</span>
                </div>
                <v-avatar color="grey-lighten-3" size="48" rounded="lg">
                  <v-icon color="grey">mdi-clock-outline</v-icon>
                </v-avatar>
              </div>
            </v-card>
          </v-col>
        </v-row>

        <!-- ═══ FILTER BUTTONS ═══ -->
        <div class="d-flex ga-3 my-6">
          <v-btn
            rounded="lg"
            :color="surveyStore.selectedCategory === 'All' ? 'primary' : ''"
            :variant="surveyStore.selectedCategory === 'All' ? 'flat' : 'tonal'"
            prepend-icon="mdi-view-grid-outline"
            @click="surveyStore.setCategory('All')"
          >
            All Surveys
          </v-btn>

          <v-btn
            rounded="lg"
            :color="surveyStore.selectedCategory === 'Academic' ? 'primary' : ''"
            :variant="surveyStore.selectedCategory === 'Academic' ? 'flat' : 'tonal'"
            prepend-icon="mdi-school-outline"
            @click="surveyStore.setCategory('Academic')"
          >
            Academic Surveys
          </v-btn>

          <v-btn
            rounded="lg"
            :color="surveyStore.selectedCategory === 'Non-Academic' ? 'primary' : ''"
            :variant="surveyStore.selectedCategory === 'Non-Academic' ? 'flat' : 'tonal'"
            prepend-icon="mdi-office-building-outline"
            @click="surveyStore.setCategory('Non-Academic')"
          >
            Non-Academic Surveys
          </v-btn>
        </div>

        <!-- ═══ SURVEY LIST ═══ -->
        <div class="d-flex flex-column ga-4">
          <v-card
            v-for="survey in surveyStore.filteredSurveys"
            :key="survey.id"
            rounded="xl"
            elevation="0"
            border
            class="pa-5"
          >
            <div class="d-flex justify-space-between align-start">
              <!-- Left: icon + info -->
              <div class="d-flex ga-4">
                <v-avatar size="52" :color="categoryColor(survey.category).bg" rounded="lg">
                  <v-icon :color="categoryColor(survey.category).icon">{{ survey.icon }}</v-icon>
                </v-avatar>

                <div>
                  <p class="font-weight-bold text-body-1">{{ survey.title }}</p>

                  <p class="text-grey text-body-2 mt-1">
                    <v-icon size="14" class="mr-1">mdi-domain</v-icon>
                    {{ survey.office }}
                  </p>

                  <p class="text-body-2 mt-2">{{ survey.description }}</p>

                  <div class="d-flex ga-4 mt-3 text-body-2 text-grey">
                    <span>
                      <v-icon size="15" class="mr-1">mdi-clock-outline</v-icon>
                      {{ survey.duration }}
                    </span>
                    <span>
                      <v-icon size="15" class="mr-1">mdi-calendar-outline</v-icon>
                      Due: {{ survey.due }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Right: status + actions -->
              <div class="d-flex flex-column align-end ga-3" style="min-width: 160px;">
                <v-chip
                  :color="statusColor(survey.status).color"
                  :text-color="statusColor(survey.status).text"
                  size="small"
                  variant="tonal"
                >
                  {{ survey.status }}
                </v-chip>

                <div class="d-flex ga-2">
                  <v-btn
                    color="primary"
                    rounded="lg"
                    size="small"
                    variant="flat"
                    :disabled="survey.status === 'Completed'"
                    @click="surveyStore.startSurvey(survey.id)"
                  >
                    Start Survey
                  </v-btn>

                  <v-btn
                    color="green"
                    rounded="lg"
                    size="small"
                    variant="tonal"
                    :disabled="survey.status === 'Completed'"
                    @click="surveyStore.completeSurvey(survey.id)"
                  >
                    Complete
                  </v-btn>
                </div>
              </div>
            </div>
          </v-card>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import logo from '../resources/SurvAI.png'
import { useSurveyStore } from '../stores/survey'

const surveyStore = useSurveyStore()

const navItems = ref([
  { title: 'My Surveys',      icon: 'mdi-view-dashboard',    active: true  },
  { title: 'My Badges',       icon: 'mdi-medal',             active: false },
  { title: 'Completed',       icon: 'mdi-check-circle',      active: false },
  { title: 'Help & Guidance', icon: 'mdi-help-circle-outline', active: false },
  { title: 'My Profile',      icon: 'mdi-account',           active: false },
])

function setActiveNav(selected) {
  navItems.value.forEach(item => (item.active = false))
  selected.active = true
}

function statusColor(status) {
  const map = {
    'Not Started': { color: 'grey',   text: 'grey-darken-2'  },
    'In Progress': { color: 'orange', text: 'orange-darken-3' },
    'Completed':   { color: 'green',  text: 'green-darken-3'  },
  }
  return map[status] ?? map['Not Started']
}

function categoryColor(category) {
  return category === 'Academic'
    ? { bg: 'blue-lighten-5',   icon: 'primary' }
    : { bg: 'green-lighten-5',  icon: 'green'   }
}
</script>