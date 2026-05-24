import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import HomeRespondent from '../views/HomeRespondent.vue'
import HomeAnalyst from '../views/HomeAnalyst.vue'
import HomeDesigner from '../views/HomeDesigner.vue'
import ShareRespondent from '../views/Sharerespondent.vue'
import QuestionBuilder from '../views/Questionbuilder.vue'
import Responses from '../views/Responses.vue'
import SurveyPage from '../views/Survey.vue'   // ✅ added
import LogoutModal from '../views/logout.vue'
// Respondent Views
import HelpandGuidance from '../views/HelpandGuidance.vue'
import RespondentBadge from '../views/RespondentBadges.vue'
import RespondentCompleted from '../views/RespondentCompleted.vue'
import RespondentProfile from '../views/RespondentProfile.vue'

// Designer Views
import Archive from '../views/Archive.vue'
import DesignerSettings from '../views/designersettings.vue'
import SurveyManagement from '../views/SurveyManagement.vue'
import Templates from '../views/Templates.vue'
import Users from '../views/Users.vue'

// Analyst Views
import AnalystArchive from '../views/Analystarchive.vue'
import DepartmentStanding from '../views/departmentstanding.vue'
import SurveyResponses from '../views/surveyresponses.vue'
import AnalystUser from '../views/AnalystUser.vue'
import AnalystSettings from '../views/Analystsettings.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: LoginView,
  },

  {
    path: '/home',
    name: 'home',
    component: HomeRespondent,
  },

  {
    path: '/analyst',
    name: 'analyst',
    component: HomeAnalyst,
  },

  {
    path: '/designer',
    name: 'designer',
    component: HomeDesigner,
  },

  {
    path: '/share-respondent',
    name: 'shareRespondent',
    component: ShareRespondent,
  },

  {
    path: '/question-builder',
    name: 'questionBuilder',
    component: QuestionBuilder,
  },

  // ✅ Survey route added
  {
    path: '/survey/:id',
    name: 'survey',
    component: SurveyPage,
  },

  {
    path: '/responses/:id',
    name: 'responseDetails',
    component: Responses,
  },

  // Respondent Routes
  {
    path: '/mybadges',
    name: 'myBadges',
    component: RespondentBadge,
  },

  {
    path: '/completed',
    name: 'completed',
    component: RespondentCompleted,
  },

  {
    path: '/helpandguidance',
    name: 'helpAndGuidance',
    component: HelpandGuidance,
  },

  {
    path: '/myprofile',
    name: 'myProfile',
    component: RespondentProfile,
  },

  // Designer Routes
  {
    path: '/archive',
    name: 'archive',
    component: Archive,
  },

  {
    path: '/designer-settings',
    name: 'designerSettings',
    component: DesignerSettings,
  },

  {
    path: '/survey-management',
    name: 'surveyManagement',
    component: SurveyManagement,
  },

  {
    path: '/templates',
    name: 'templates',
    component: Templates,
  },

  {
    path: '/users',
    name: 'users',
    component: Users,
  },

  // Analyst Routes
  {
    path: '/analyst-archive',
    name: 'analystArchive',
    component: AnalystArchive,
  },

  {
    path: '/department-standing',
    name: 'departmentStanding',
    component: DepartmentStanding,
  },

  {
    path: '/survey-responses',
    name: 'surveyResponses',
    component: SurveyResponses,
  },

  {
    path: '/analyst-user',
    name: 'analystUser',
    component: AnalystUser,
  },

  {
    path: '/analyst-settings',
    name: 'analystSettings',
    component: AnalystSettings,
  },
  {
  path: '/logout',
  name: 'logout',
  component: LogoutModal,
},
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router