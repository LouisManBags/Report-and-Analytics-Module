<template>
  <div class="survey-wrapper">

    <!-- Header -->
    <header class="survey-header">
      <div class="header-left">
        <button class="exit-btn" @click="confirmExit">
          <ChevronLeftIcon /> Exit
        </button>
      </div>
      <div class="header-center">
        <span class="header-title">{{ survey.title }}</span>
        <span class="header-sub">{{ survey.subtitle }}</span>
      </div>
      <div class="header-right">
        <span class="section-counter">Section {{ currentSection + 1 }} of {{ survey.sections.length }}</span>
      </div>
    </header>

    <!-- Progress Bar -->
    <div class="progress-bar-wrap">
      <div class="progress-bar-track">
        <div class="progress-bar-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>
      <span class="progress-label">{{ progressPercent }}% Complete</span>
    </div>

    <!-- Survey Body -->
    <main class="survey-body">

      <!-- Welcome Section (section 0) -->
      <template v-if="currentSection === 0">
        <div class="welcome-card">
          <div class="welcome-icon"><StarIcon /></div>
          <h2 class="welcome-title">Welcome to the Survey</h2>
          <p class="welcome-italic">Good day!</p>
          <p class="welcome-text">
            For our semestral monitoring of scores, may we request a few minutes of your time to assist the
            University Research Center in answering our Institutional CSAT/NPS/HI survey.
          </p>
          <p class="welcome-text">
            This survey is designed to gather your valuable feedback about
            <strong>{{ survey.title }}</strong>. Your responses will help us improve our services and facilities.
          </p>
          <div class="reminder-box">
            <strong>Reminder:</strong> <em>Please read carefully each section and item before answering.</em>
          </div>
        </div>

        <!-- Respondent Info -->
        <div class="section-card">
          <h3 class="section-title">Section 1: Respondent Information</h3>

          <div class="form-group">
            <label class="form-label">Name <span class="optional">(Optional)</span></label>
            <input v-model="answers.name" class="form-input" type="text" placeholder="Enter your name (optional)" />
            <span class="form-hint">Providing your name is optional. Your response can be anonymous.</span>
          </div>

          <div class="form-group">
            <label class="form-label">I am an: <span class="required">*</span></label>
            <select v-model="answers.respondentType" class="form-select">
              <option value="">Select...</option>
              <option>Student</option>
              <option>Faculty</option>
              <option>Staff</option>
              <option>Parent / Guardian</option>
              <option>Alumni</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Year Level / Position: <span class="required">*</span></label>
            <select v-model="answers.yearLevel" class="form-select">
              <option value="">Select...</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
              <option>5th Year</option>
              <option>Graduate Student</option>
              <option>Faculty / Staff</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Academic Year: <span class="required">*</span></label>
            <select v-model="answers.academicYear" class="form-select">
              <option value="">Select...</option>
              <option>2024-2025</option>
              <option>2025-2026</option>
              <option>2026-2027</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Semester: <span class="required">*</span></label>
            <div class="radio-group">
              <label class="radio-option" v-for="sem in ['1st Semester','2nd Semester','Summer']" :key="sem">
                <input type="radio" v-model="answers.semester" :value="sem" />
                <span class="radio-box"></span>
                {{ sem }}
              </label>
            </div>
          </div>
        </div>
      </template>

      <!-- CSAT Section -->
      <template v-else-if="currentSection === 1">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge csat">CSAT</div>
            <div>
              <h3 class="section-title">Section 2: Customer Satisfaction Score</h3>
              <p class="section-desc">Rate your satisfaction with the following aspects. (1 = Very Dissatisfied, 5 = Very Satisfied)</p>
            </div>
          </div>

          <div class="rating-table">
            <div class="rating-table-head">
              <span class="rt-item-col">Item</span>
              <div class="rt-scale-cols">
                <span v-for="n in 5" :key="n" class="rt-scale-label">{{ n }}</span>
              </div>
            </div>
            <div v-for="(item, idx) in csatItems" :key="idx" class="rating-row">
              <span class="rt-item-text">{{ item }}</span>
              <div class="rt-scale-cols">
                <label v-for="n in 5" :key="n" class="rt-radio-wrap">
                  <input type="radio" :name="'csat_' + idx" :value="n" v-model="answers.csat[idx]" />
                  <span class="rt-radio-btn" :class="{ selected: answers.csat[idx] === n, [`s${n}`]: true }"></span>
                </label>
              </div>
            </div>
          </div>

          <div class="form-group mt20">
            <label class="form-label">Overall, how satisfied are you with our services? <span class="required">*</span></label>
            <div class="emoji-scale">
              <button
                v-for="e in emojiScale" :key="e.value"
                class="emoji-btn"
                :class="{ active: answers.csatOverall === e.value }"
                @click="answers.csatOverall = e.value"
                type="button"
              >
                <span class="emoji">{{ e.emoji }}</span>
                <span class="emoji-label">{{ e.label }}</span>
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- NPS Section -->
      <template v-else-if="currentSection === 2">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge nps">NPS</div>
            <div>
              <h3 class="section-title">Section 3: Net Promoter Score</h3>
              <p class="section-desc">On a scale of 0-10, how likely are you to recommend our services to others?</p>
            </div>
          </div>

          <div class="nps-card">
            <div class="nps-labels">
              <span class="nps-label-left">Not at all likely</span>
              <span class="nps-label-right">Extremely likely</span>
            </div>
            <div class="nps-scale">
              <button
                v-for="n in 11" :key="n-1"
                class="nps-btn"
                :class="npsClass(n-1)"
                @click="answers.nps = n - 1"
                type="button"
              >{{ n - 1 }}</button>
            </div>
            <div class="nps-categories">
              <span class="nps-cat detractor">Detractors (0–6)</span>
              <span class="nps-cat passive">Passives (7–8)</span>
              <span class="nps-cat promoter">Promoters (9–10)</span>
            </div>
          </div>

          <div class="form-group mt20">
            <label class="form-label">Please tell us why you gave this score:</label>
            <textarea v-model="answers.npsReason" class="form-textarea" placeholder="Share your thoughts..." rows="4"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">What can we improve to earn a higher score from you?</label>
            <textarea v-model="answers.npsImprove" class="form-textarea" placeholder="Your suggestions help us improve..." rows="3"></textarea>
          </div>
        </div>
      </template>

      <!-- HI Section -->
      <template v-else-if="currentSection === 3">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge hi">HI</div>
            <div>
              <h3 class="section-title">Section 4: Happiness Index</h3>
              <p class="section-desc">How happy are you with the following areas? Click the face that best represents your feeling.</p>
            </div>
          </div>

          <div v-for="(item, idx) in hiItems" :key="idx" class="hi-item">
            <p class="hi-question">{{ item }}</p>
            <div class="hi-faces">
              <button
                v-for="face in happinessFaces"
                :key="face.value"
                class="face-btn"
                :class="{ active: answers.hi[idx] === face.value }"
                @click="answers.hi[idx] = face.value"
                type="button"
                :title="face.label"
              >
                <span class="face">{{ face.face }}</span>
                <span class="face-label">{{ face.label }}</span>
              </button>
            </div>
          </div>

          <div class="form-group mt20">
            <label class="form-label">What made you the happiest about your experience here?</label>
            <textarea v-model="answers.hiHighlight" class="form-textarea" placeholder="Share a positive experience..." rows="3"></textarea>
          </div>
        </div>
      </template>

      <!-- Open-Ended / Qualitative Section -->
      <template v-else-if="currentSection === 4">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge qual">Qualitative</div>
            <div>
              <h3 class="section-title">Section 5: Open-Ended Feedback</h3>
              <p class="section-desc">Your thoughts matter. Please answer the following questions freely.</p>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">1. What do you like MOST about this department/office? <span class="required">*</span></label>
            <textarea v-model="answers.likesMost" class="form-textarea" placeholder="Describe what stands out positively..." rows="4"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">2. What do you think needs the MOST improvement? <span class="required">*</span></label>
            <textarea v-model="answers.needsImprovement" class="form-textarea" placeholder="Be specific — your feedback drives real change." rows="4"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">3. Do you have any specific suggestions or recommendations?</label>
            <textarea v-model="answers.suggestions" class="form-textarea" placeholder="Any ideas or recommendations are welcome..." rows="4"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">4. How did you hear about our services?</label>
            <div class="checkbox-group">
              <label class="checkbox-option" v-for="source in infoSources" :key="source">
                <input type="checkbox" v-model="answers.infoSources" :value="source" />
                <span class="checkbox-box"></span>
                {{ source }}
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">5. How often do you use our services?</label>
            <div class="frequency-grid">
              <button
                v-for="freq in frequencies"
                :key="freq"
                class="freq-btn"
                :class="{ active: answers.frequency === freq }"
                @click="answers.frequency = freq"
                type="button"
              >{{ freq }}</button>
            </div>
          </div>
        </div>
      </template>

      <!-- Checkbox / Multi-select Section -->
      <template v-else-if="currentSection === 5">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge multi">Multi-Select</div>
            <div>
              <h3 class="section-title">Section 6: Service Assessment</h3>
              <p class="section-desc">Select all options that apply to your experience.</p>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Which services did you avail during this semester? <span class="required">*</span></label>
            <div class="checkbox-group grid-2">
              <label class="checkbox-option" v-for="svc in servicesList" :key="svc">
                <input type="checkbox" v-model="answers.servicesAvailed" :value="svc" />
                <span class="checkbox-box"></span>
                {{ svc }}
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Rate the SPEED of service delivery: <span class="required">*</span></label>
            <div class="likert-row">
              <span class="likert-anchor">Very Slow</span>
              <div class="likert-scale">
                <label v-for="n in 5" :key="n" class="likert-item">
                  <input type="radio" name="speed" :value="n" v-model="answers.speedRating" />
                  <span class="likert-circle" :class="{ active: answers.speedRating === n }">{{ n }}</span>
                </label>
              </div>
              <span class="likert-anchor">Very Fast</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Rate the QUALITY of service: <span class="required">*</span></label>
            <div class="likert-row">
              <span class="likert-anchor">Very Poor</span>
              <div class="likert-scale">
                <label v-for="n in 5" :key="n" class="likert-item">
                  <input type="radio" name="quality" :value="n" v-model="answers.qualityRating" />
                  <span class="likert-circle" :class="{ active: answers.qualityRating === n }">{{ n }}</span>
                </label>
              </div>
              <span class="likert-anchor">Excellent</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Rate the ATTITUDE of staff: <span class="required">*</span></label>
            <div class="likert-row">
              <span class="likert-anchor">Very Rude</span>
              <div class="likert-scale">
                <label v-for="n in 5" :key="n" class="likert-item">
                  <input type="radio" name="attitude" :value="n" v-model="answers.attitudeRating" />
                  <span class="likert-circle" :class="{ active: answers.attitudeRating === n }">{{ n }}</span>
                </label>
              </div>
              <span class="likert-anchor">Very Polite</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Would you use our services again?</label>
            <div class="yesno-group">
              <button
                v-for="opt in ['Definitely Yes', 'Probably Yes', 'Unsure', 'Probably No', 'Definitely No']"
                :key="opt"
                class="yesno-btn"
                :class="{ active: answers.useAgain === opt }"
                @click="answers.useAgain = opt"
                type="button"
              >{{ opt }}</button>
            </div>
          </div>
        </div>
      </template>

      <!-- Thank You / Submit Section -->
      <template v-else-if="currentSection === 6">
        <div class="section-card">
          <div class="section-header-row">
            <div class="section-badge final">Final</div>
            <div>
              <h3 class="section-title">Section 7: Final Remarks</h3>
              <p class="section-desc">Almost done! Share any last thoughts before submitting.</p>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Any final comments or messages for the administration?</label>
            <textarea v-model="answers.finalRemarks" class="form-textarea" placeholder="Your final thoughts..." rows="5"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Overall Experience Rating: <span class="required">*</span></label>
            <div class="star-rating">
              <button
                v-for="star in 5"
                :key="star"
                class="star-btn"
                :class="{ filled: star <= answers.overallStar }"
                @click="answers.overallStar = star"
                type="button"
              >★</button>
            </div>
            <span class="star-label" v-if="answers.overallStar">{{ starLabels[answers.overallStar - 1] }}</span>
          </div>

          <div class="consent-box">
            <label class="checkbox-option">
              <input type="checkbox" v-model="answers.consent" />
              <span class="checkbox-box"></span>
              I confirm that my responses are honest and I consent to their use for institutional improvement purposes.
            </label>
          </div>
        </div>

        <!-- Summary Preview -->
        <div class="summary-card" v-if="answers.overallStar && answers.consent">
          <h4 class="summary-title">📋 Response Summary</h4>
          <div class="summary-grid">
            <div class="summary-item"><span class="s-label">CSAT Overall</span><span class="s-val">{{ answers.csatOverall ? emojiScale.find(e=>e.value===answers.csatOverall)?.label : '—' }}</span></div>
            <div class="summary-item"><span class="s-label">NPS Score</span><span class="s-val" :class="npsColorClass">{{ answers.nps !== null ? answers.nps : '—' }}</span></div>
            <div class="summary-item"><span class="s-label">Overall Star</span><span class="s-val">{{ '★'.repeat(answers.overallStar) }}</span></div>
            <div class="summary-item"><span class="s-label">Respondent</span><span class="s-val">{{ answers.respondentType || '—' }}</span></div>
          </div>
        </div>
      </template>

      <!-- Navigation -->
      <div class="nav-row">
        <button v-if="currentSection > 0" class="nav-btn prev-btn" @click="prevSection">
          <ChevronLeftIcon /> Previous
        </button>
        <div v-else></div>

        <button
          v-if="currentSection < survey.sections.length - 1"
          class="nav-btn next-btn"
          @click="nextSection"
          :disabled="!canProceed"
        >
          Next <ChevronRightIcon />
        </button>

        <button
          v-else
          class="nav-btn submit-btn"
          @click="submitSurvey"
          :disabled="!answers.consent || !answers.overallStar"
        >
          Submit Survey <CheckIcon />
        </button>
      </div>

    </main>

    <!-- Exit Confirm Modal -->
    <div v-if="showExitModal" class="modal-overlay" @click.self="showExitModal = false">
      <div class="modal">
        <h3 class="modal-title">Exit Survey?</h3>
        <p class="modal-msg">Your progress will be saved as "In Progress". You can continue later.</p>
        <div class="modal-actions">
          <button class="nav-btn prev-btn" @click="showExitModal = false">Stay</button>
          <button class="nav-btn next-btn" @click="exitSurvey">Exit</button>
        </div>
      </div>
    </div>

    <!-- Submit Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay">
      <div class="congrats-modal">
        <!-- Close -->
        <button class="congrats-close" @click="goHome">✕</button>

        <!-- Gradient Header -->
        <div class="congrats-header">
          <div class="confetti-icon">🎉</div>
          <h2 class="congrats-title">Congratulations!</h2>
          <span class="congrats-badge-pill">Epic Badge</span>
        </div>

        <!-- Body -->
        <div class="congrats-body">
          <p class="congrats-achieved-label">Your department has achieved</p>
          <h3 class="congrats-badge-name">Early Responders</h3>
          <p class="congrats-dept">School of Computer and Information Sciences (SCIS)</p>

          <!-- Badge Icon -->
          <div class="congrats-badge-icon">
            <span class="badge-lightning">⚡</span>
          </div>

          <p class="congrats-badge-desc">Completed surveys within the first 24–48 hours</p>

          <!-- Criteria Box -->
          <div class="congrats-criteria-box">
            <span class="criteria-label">Criteria:</span>
            Department completed surveys within 24–48 hours of distribution
          </div>

          <!-- Participation Note -->
          <div class="congrats-participation-box">
            <span class="participation-star">✦</span>
            Your participation made this achievement possible! Keep contributing to help your department earn more badges and climb the rankings.
          </div>

          <!-- CTA -->
          <button class="congrats-cta" @click="goHome">
            🏆 Back to Dashboard
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, reactive, defineComponent, h, markRaw } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route  = useRoute()

// ─── Icons ────────────────────────────────────────────────────────────────────
const mk = (paths) => markRaw(defineComponent({
  render: () => h('svg', {
    xmlns:'http://www.w3.org/2000/svg', width:16, height:16,
    viewBox:'0 0 24 24', fill:'none', stroke:'currentColor',
    'stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'
  }, paths.map(p => h(...p)))
}))

const ChevronLeftIcon  = mk([['polyline',{points:'15 18 9 12 15 6'}]])
const ChevronRightIcon = mk([['polyline',{points:'9 18 15 12 9 6'}]])
const CheckIcon        = mk([['polyline',{points:'20 6 9 17 4 12'}]])
const StarIcon         = mk([['polygon',{points:'12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'}]])

// ─── Survey Data ──────────────────────────────────────────────────────────────
const surveyId = route.params.id

const surveyTitles = {
  1:  'Institutional CSAT/NPS/HI Survey — College of Computer and Information Sciences',
  2:  'CSAT/NPS/HI Survey — University Registrar',
  3:  'CSAT/NPS/HI Survey — Library',
  4:  'Institutional CSAT/NPS/HI Survey — College of Engineering',
  5:  'Institutional CSAT/NPS/HI Survey — College of Business Administration',
  6:  'CSAT/NPS/HI Survey — Guidance Office',
  7:  'Institutional CSAT/NPS/HI Survey — College of Nursing',
  8:  'CSAT/NPS/HI Survey — Finance Office',
  9:  'Institutional CSAT/NPS/HI Survey — College of Architecture',
  10: 'CSAT/NPS/HI Survey — Health Services',
  11: 'Institutional CSAT/NPS/HI Survey — College of Education',
  12: 'CSAT/NPS/HI Survey — Student Affairs',
  13: 'Institutional CSAT/NPS/HI Survey — College of Arts and Sciences',
  14: 'CSAT/NPS/HI Survey — IT Services',
  15: 'CSAT/NPS/HI Survey — Canteen & Facilities',
  16: 'Institutional CSAT/NPS/HI Survey — College of Law',
}

const survey = ref({
  title:    surveyTitles[surveyId] || 'CSAT/NPS/HI Survey',
  subtitle: 'CSAT/NPS/HI Institutional Survey',
  sections: ['Respondent Info', 'CSAT', 'NPS', 'Happiness Index', 'Open-Ended', 'Service Assessment', 'Final Remarks'],
})

// ─── State ────────────────────────────────────────────────────────────────────
const currentSection  = ref(0)
const showExitModal   = ref(false)
const showSuccessModal= ref(false)

const answers = reactive({
  // Section 1
  name: '', respondentType: '', yearLevel: '', academicYear: '', semester: '',
  // Section 2 - CSAT
  csat: Array(6).fill(null),
  csatOverall: null,
  // Section 3 - NPS
  nps: null, npsReason: '', npsImprove: '',
  // Section 4 - HI
  hi: Array(5).fill(null), hiHighlight: '',
  // Section 5 - Qualitative
  likesMost: '', needsImprovement: '', suggestions: '',
  infoSources: [], frequency: '',
  // Section 6 - Multi-select
  servicesAvailed: [], speedRating: null, qualityRating: null, attitudeRating: null, useAgain: '',
  // Section 7 - Final
  finalRemarks: '', overallStar: 0, consent: false,
})

// ─── Question Data ────────────────────────────────────────────────────────────
const csatItems = [
  'Quality of instruction / service delivery',
  'Availability and accessibility of staff/faculty',
  'Adequacy of facilities and equipment',
  'Responsiveness to concerns and queries',
  'Clarity of information and communication',
  'Overall learning/service environment',
]

const hiItems = [
  'Your overall experience with this department/office',
  'The helpfulness and friendliness of the staff',
  'The physical environment and facilities',
  'The support received for your academic/personal needs',
  'Your sense of belonging and inclusion',
]

const emojiScale = [
  { value: 1, emoji: '😡', label: 'Very Dissatisfied' },
  { value: 2, emoji: '😞', label: 'Dissatisfied' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '😊', label: 'Satisfied' },
  { value: 5, emoji: '😍', label: 'Very Satisfied' },
]

const happinessFaces = [
  { value: 1, face: '😢', label: 'Very Unhappy' },
  { value: 2, face: '😕', label: 'Unhappy' },
  { value: 3, face: '😐', label: 'Neutral' },
  { value: 4, face: '🙂', label: 'Happy' },
  { value: 5, face: '😄', label: 'Very Happy' },
]

const infoSources = ['Faculty/Staff Referral', 'Social Media', 'School Website', 'Classmates/Peers', 'Posters/Flyers', 'Email', 'Others']
const frequencies = ['First time', 'Rarely', 'Sometimes', 'Often', 'Always']

const servicesList = [
  'Academic Advising', 'Enrollment', 'Library Access',
  'Guidance Counseling', 'Financial Services', 'Health Services',
  'Student Affairs Programs', 'IT Support', 'Canteen / Facilities',
  'Research Support', 'Internship / OJT Coordination', 'Others',
]

const starLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent']

// ─── Computed ─────────────────────────────────────────────────────────────────
const progressPercent = computed(() =>
  Math.round(((currentSection.value + 1) / survey.value.sections.length) * 100)
)

const canProceed = computed(() => {
  if (currentSection.value === 0) return !!answers.respondentType && !!answers.yearLevel && !!answers.academicYear && !!answers.semester
  return true
})

const npsColorClass = computed(() => {
  if (answers.nps === null) return ''
  if (answers.nps <= 6) return 'nps-red'
  if (answers.nps <= 8) return 'nps-yellow'
  return 'nps-green'
})

// ─── Methods ──────────────────────────────────────────────────────────────────
function npsClass(n) {
  const sel = answers.nps === n
  if (n <= 6)  return sel ? 'nps-sel detractor' : 'detractor-ghost'
  if (n <= 8)  return sel ? 'nps-sel passive'   : 'passive-ghost'
  return sel ? 'nps-sel promoter' : 'promoter-ghost'
}

function nextSection() {
  if (currentSection.value < survey.value.sections.length - 1) {
    currentSection.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function prevSection() {
  if (currentSection.value > 0) {
    currentSection.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function confirmExit() { showExitModal.value = true }
function exitSurvey()  { router.push('/home') }
function goHome()      { router.push('/home') }

function submitSurvey() {
  showSuccessModal.value = true
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.survey-wrapper {
  min-height: 100vh;
  background: #f3f6fb;
  font-family: 'DM Sans', sans-serif;
  color: #1e2b3c;
  display: flex;
  flex-direction: column;
}

/* ── Header ── */
.survey-header {
  position: sticky; top: 0; z-index: 100;
  background: #fff; border-bottom: 1px solid #e8edf4;
  height: 56px; display: flex; align-items: center;
  padding: 0 32px; gap: 20px;
}
.header-left  { flex: 0 0 160px; }
.header-center { flex: 1; display: flex; flex-direction: column; align-items: center; }
.header-right { flex: 0 0 160px; display: flex; justify-content: flex-end; }

.exit-btn {
  display: flex; align-items: center; gap: 6px;
  background: none; border: 1.5px solid #e2e8f0; border-radius: 8px;
  padding: 7px 14px; font-size: 13px; font-weight: 600; color: #64748b;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: border-color 0.15s, color 0.15s;
}
.exit-btn:hover { border-color: #ef4444; color: #ef4444; }

.header-title { font-size: 13px; font-weight: 700; color: #1e2b3c; text-align: center; line-height: 1.3; }
.header-sub   { font-size: 11px; color: #94a3b8; }
.section-counter { font-size: 13px; font-weight: 600; color: #2563eb; }

/* ── Progress ── */
.progress-bar-wrap {
  background: #fff; padding: 10px 32px 12px;
  display: flex; align-items: center; gap: 14px;
  border-bottom: 1px solid #e8edf4;
}
.progress-bar-track {
  flex: 1; height: 8px; background: #e8edf4; border-radius: 99px; overflow: hidden;
}
.progress-bar-fill {
  height: 100%; background: linear-gradient(90deg, #2563eb, #60a5fa);
  border-radius: 99px; transition: width 0.4s ease;
}
.progress-label { font-size: 12px; font-weight: 600; color: #2563eb; white-space: nowrap; }

/* ── Body ── */
.survey-body {
  flex: 1; max-width: 820px; width: 100%;
  margin: 0 auto; padding: 32px 24px;
  display: flex; flex-direction: column; gap: 20px;
}

/* ── Welcome Card ── */
.welcome-card {
  background: #f0f5ff; border: 1px solid #c7d8f8;
  border-radius: 14px; padding: 28px 32px;
  display: flex; flex-direction: column; gap: 12px;
}
.welcome-icon {
  width: 44px; height: 44px; background: #dbeafe; border-radius: 12px;
  display: flex; align-items: center; justify-content: center; color: #2563eb;
}
.welcome-title { font-size: 18px; font-weight: 700; color: #1e2b3c; }
.welcome-italic { font-style: italic; color: #64748b; font-size: 14px; }
.welcome-text { font-size: 14px; color: #475569; line-height: 1.65; }
.reminder-box {
  background: #fff8e1; border: 1px solid #fde68a;
  border-radius: 8px; padding: 12px 16px;
  font-size: 13.5px; color: #92400e;
}

/* ── Section Card ── */
.section-card {
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 14px; padding: 28px 32px;
  display: flex; flex-direction: column; gap: 22px;
}
.section-header-row { display: flex; align-items: flex-start; gap: 14px; }
.section-badge {
  padding: 4px 12px; border-radius: 6px;
  font-size: 11px; font-weight: 800; letter-spacing: 0.06em;
  white-space: nowrap; flex-shrink: 0; margin-top: 2px;
}
.section-badge.csat  { background: #dbeafe; color: #1d4ed8; }
.section-badge.nps   { background: #dcfce7; color: #15803d; }
.section-badge.hi    { background: #fef3c7; color: #92400e; }
.section-badge.qual  { background: #f3e8ff; color: #7e22ce; }
.section-badge.multi { background: #ffe4e6; color: #be123c; }
.section-badge.final { background: #e0f2fe; color: #0369a1; }

.section-title { font-size: 16px; font-weight: 700; color: #1e2b3c; }
.section-desc  { font-size: 13px; color: #64748b; margin-top: 4px; line-height: 1.5; }

/* ── Form Elements ── */
.form-group { display: flex; flex-direction: column; gap: 7px; }
.form-label {
  font-size: 13.5px; font-weight: 600; color: #1e2b3c;
}
.optional { color: #94a3b8; font-weight: 400; font-size: 12px; }
.required { color: #ef4444; }
.form-hint { font-size: 12px; color: #94a3b8; }

.form-input, .form-select, .form-textarea {
  border: 1.5px solid #d1d9e6; border-radius: 9px;
  padding: 10px 14px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c;
  background: #fff; outline: none;
  transition: border-color 0.15s;
  color-scheme: light;
}
.form-input:focus, .form-select:focus, .form-textarea:focus { border-color: #2563eb; }
.form-textarea { resize: vertical; min-height: 90px; }

/* ── Radio Group ── */
.radio-group { display: flex; flex-direction: column; gap: 10px; }
.radio-option {
  display: flex; align-items: center; gap: 10px;
  cursor: pointer; font-size: 14px; color: #1e2b3c;
}
.radio-option input[type="radio"] { display: none; }
.radio-box {
  width: 18px; height: 18px; border: 2px solid #d1d9e6;
  border-radius: 50%; flex-shrink: 0;
  transition: border-color 0.15s, background 0.15s;
  position: relative;
}
.radio-option input[type="radio"]:checked ~ .radio-box {
  border-color: #2563eb; background: #2563eb;
}
.radio-option input[type="radio"]:checked ~ .radio-box::after {
  content: ''; position: absolute;
  width: 6px; height: 6px; background: #fff;
  border-radius: 50%; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}

/* ── CSAT Rating Table ── */
.rating-table { display: flex; flex-direction: column; gap: 0; border: 1px solid #e8edf4; border-radius: 10px; overflow: hidden; }
.rating-table-head {
  display: flex; align-items: center;
  background: #f8fafd; padding: 10px 16px;
  border-bottom: 1px solid #e8edf4;
}
.rt-item-col { flex: 1; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.04em; }
.rt-scale-cols { display: flex; gap: 0; }
.rt-scale-label { width: 52px; text-align: center; font-size: 12px; font-weight: 700; color: #64748b; }

.rating-row {
  display: flex; align-items: center;
  padding: 12px 16px; border-bottom: 1px solid #f1f5fb;
  transition: background 0.1s;
}
.rating-row:last-child { border-bottom: none; }
.rating-row:hover { background: #f8fafd; }
.rt-item-text { flex: 1; font-size: 13.5px; color: #1e2b3c; }

.rt-radio-wrap { width: 52px; display: flex; justify-content: center; }
.rt-radio-wrap input[type="radio"] { display: none; }
.rt-radio-btn {
  width: 28px; height: 28px; border-radius: 50%;
  border: 2px solid #e2e8f0; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.15s;
}
.rt-radio-btn.selected.s1 { background: #ef4444; border-color: #ef4444; }
.rt-radio-btn.selected.s2 { background: #f97316; border-color: #f97316; }
.rt-radio-btn.selected.s3 { background: #eab308; border-color: #eab308; }
.rt-radio-btn.selected.s4 { background: #22c55e; border-color: #22c55e; }
.rt-radio-btn.selected.s5 { background: #2563eb; border-color: #2563eb; }
.rt-radio-btn:hover { border-color: #2563eb; }

/* ── Emoji Scale ── */
.emoji-scale { display: flex; gap: 12px; flex-wrap: wrap; }
.emoji-btn {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 14px 18px; border-radius: 12px;
  border: 2px solid #e8edf4; background: #fff; cursor: pointer;
  transition: all 0.15s; font-family: 'DM Sans', sans-serif;
}
.emoji-btn:hover { border-color: #2563eb; background: #f0f5ff; }
.emoji-btn.active { border-color: #2563eb; background: #eff6ff; }
.emoji { font-size: 28px; }
.emoji-label { font-size: 11.5px; color: #64748b; font-weight: 500; }

/* ── NPS ── */
.nps-card {
  background: #f8fafd; border: 1px solid #e8edf4;
  border-radius: 12px; padding: 24px;
}
.nps-labels { display: flex; justify-content: space-between; margin-bottom: 12px; }
.nps-label-left, .nps-label-right { font-size: 12px; color: #94a3b8; font-weight: 500; }
.nps-scale { display: flex; gap: 6px; }
.nps-btn {
  flex: 1; height: 44px; border-radius: 8px; border: 2px solid #e2e8f0;
  background: #fff; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  color: #64748b;
}
.nps-btn.nps-sel        { color: #fff; }
.nps-btn.detractor-ghost:hover { border-color: #ef4444; color: #ef4444; }
.nps-btn.passive-ghost:hover   { border-color: #eab308; color: #eab308; }
.nps-btn.promoter-ghost:hover  { border-color: #22c55e; color: #22c55e; }
.nps-btn.nps-sel.detractor { background: #ef4444; border-color: #ef4444; }
.nps-btn.nps-sel.passive   { background: #eab308; border-color: #eab308; }
.nps-btn.nps-sel.promoter  { background: #22c55e; border-color: #22c55e; }

.nps-categories { display: flex; justify-content: space-between; margin-top: 10px; }
.nps-cat { font-size: 12px; font-weight: 600; }
.nps-cat.detractor { color: #ef4444; }
.nps-cat.passive   { color: #ca8a04; }
.nps-cat.promoter  { color: #16a34a; }

/* ── HI Faces ── */
.hi-item { display: flex; flex-direction: column; gap: 10px; padding-bottom: 18px; border-bottom: 1px solid #f1f5fb; }
.hi-item:last-of-type { border-bottom: none; }
.hi-question { font-size: 14px; font-weight: 600; color: #1e2b3c; }
.hi-faces { display: flex; gap: 12px; }
.face-btn {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  padding: 10px 16px; border-radius: 10px;
  border: 2px solid #e8edf4; background: #fff; cursor: pointer;
  transition: all 0.15s; font-family: 'DM Sans', sans-serif;
}
.face-btn:hover { border-color: #2563eb; }
.face-btn.active { border-color: #2563eb; background: #eff6ff; }
.face { font-size: 24px; }
.face-label { font-size: 11px; color: #94a3b8; }

/* ── Checkbox Group ── */
.checkbox-group { display: flex; flex-direction: column; gap: 10px; }
.checkbox-group.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.checkbox-option {
  display: flex; align-items: center; gap: 10px;
  cursor: pointer; font-size: 14px; color: #1e2b3c;
}
.checkbox-option input[type="checkbox"] { display: none; }
.checkbox-box {
  width: 18px; height: 18px; border: 2px solid #d1d9e6;
  border-radius: 5px; flex-shrink: 0;
  transition: border-color 0.15s, background 0.15s;
  position: relative;
}
.checkbox-option input[type="checkbox"]:checked ~ .checkbox-box {
  border-color: #2563eb; background: #2563eb;
}
.checkbox-option input[type="checkbox"]:checked ~ .checkbox-box::after {
  content: '✓'; position: absolute;
  color: #fff; font-size: 11px; font-weight: 700;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
}

/* ── Frequency Grid ── */
.frequency-grid { display: flex; gap: 10px; flex-wrap: wrap; }
.freq-btn {
  padding: 9px 18px; border-radius: 8px;
  border: 1.5px solid #e2e8f0; background: #fff;
  font-size: 13.5px; font-weight: 500; color: #64748b;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: all 0.15s;
}
.freq-btn:hover { border-color: #2563eb; color: #2563eb; }
.freq-btn.active { background: #2563eb; border-color: #2563eb; color: #fff; font-weight: 600; }

/* ── Likert Row ── */
.likert-row { display: flex; align-items: center; gap: 14px; }
.likert-anchor { font-size: 12.5px; color: #94a3b8; font-weight: 500; white-space: nowrap; }
.likert-scale { display: flex; gap: 8px; flex: 1; justify-content: center; }
.likert-item input[type="radio"] { display: none; }
.likert-circle {
  width: 40px; height: 40px; border-radius: 50%;
  border: 2px solid #e2e8f0; background: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 700; color: #64748b;
  cursor: pointer; transition: all 0.15s;
}
.likert-circle:hover { border-color: #2563eb; color: #2563eb; }
.likert-circle.active { background: #2563eb; border-color: #2563eb; color: #fff; }

/* ── Yes/No Group ── */
.yesno-group { display: flex; gap: 10px; flex-wrap: wrap; }
.yesno-btn {
  padding: 9px 16px; border-radius: 8px;
  border: 1.5px solid #e2e8f0; background: #fff;
  font-size: 13px; font-weight: 500; color: #64748b;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: all 0.15s;
}
.yesno-btn:hover { border-color: #2563eb; color: #2563eb; }
.yesno-btn.active { background: #2563eb; border-color: #2563eb; color: #fff; font-weight: 600; }

/* ── Star Rating ── */
.star-rating { display: flex; gap: 8px; }
.star-btn {
  background: none; border: none; font-size: 36px;
  color: #e2e8f0; cursor: pointer;
  transition: color 0.15s, transform 0.1s;
}
.star-btn:hover { transform: scale(1.1); }
.star-btn.filled { color: #f59e0b; }
.star-label { font-size: 14px; font-weight: 600; color: #f59e0b; }

/* ── Consent Box ── */
.consent-box {
  background: #f8fafd; border: 1px solid #e8edf4;
  border-radius: 10px; padding: 16px 20px;
  font-size: 13.5px; color: #475569;
}

/* ── Summary Card ── */
.summary-card {
  background: #f0fdf4; border: 1px solid #bbf7d0;
  border-radius: 12px; padding: 20px 24px;
}
.summary-title { font-size: 14px; font-weight: 700; color: #15803d; margin-bottom: 14px; }
.summary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.summary-item { display: flex; flex-direction: column; gap: 3px; }
.s-label { font-size: 11.5px; color: #64748b; font-weight: 500; }
.s-val { font-size: 16px; font-weight: 700; color: #1e2b3c; }
.nps-red    { color: #ef4444; }
.nps-yellow { color: #ca8a04; }
.nps-green  { color: #16a34a; }

/* ── Navigation Row ── */
.nav-row {
  display: flex; justify-content: space-between; align-items: center;
  background: #fff; border: 1px solid #e8edf4;
  border-radius: 12px; padding: 16px 24px;
}
.nav-btn {
  display: flex; align-items: center; gap: 8px;
  border-radius: 9px; padding: 11px 22px;
  font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: background 0.15s, color 0.15s;
  border: none;
}
.prev-btn   { background: #f1f5f9; color: #64748b; border: 1.5px solid #e2e8f0; }
.prev-btn:hover { background: #e2e8f0; }
.next-btn   { background: #2563eb; color: #fff; }
.next-btn:hover:not(:disabled) { background: #1d4ed8; }
.next-btn:disabled { background: #93c5fd; cursor: not-allowed; }
.submit-btn { background: #16a34a; color: #fff; }
.submit-btn:hover:not(:disabled) { background: #15803d; }
.submit-btn:disabled { background: #86efac; cursor: not-allowed; }

/* ── Modal ── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(15,23,42,0.4);
  display: flex; align-items: center; justify-content: center; z-index: 200;
}
.modal {
  background: #fff; border-radius: 16px; padding: 32px;
  width: 100%; max-width: 420px; text-align: center;
  box-shadow: 0 20px 60px rgba(15,23,42,0.18);
  display: flex; flex-direction: column; gap: 16px;
}
.modal-title { font-size: 18px; font-weight: 700; color: #1e2b3c; }
.modal-msg { font-size: 14px; color: #64748b; line-height: 1.6; }
.modal-actions { display: flex; gap: 12px; justify-content: center; }
.success-modal { align-items: center; }
.success-icon { font-size: 48px; }

.mt20 { margin-top: 4px; }

/* ── Congratulations Modal ── */
.congrats-modal {
  background: #fff;
  border-radius: 20px;
  width: 100%; max-width: 460px;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(15, 23, 42, 0.25);
  position: relative;
  animation: popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes popIn {
  from { opacity: 0; transform: scale(0.85) translateY(20px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}

.congrats-close {
  position: absolute; top: 14px; right: 14px; z-index: 10;
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(255,255,255,0.25); border: none; color: #fff;
  font-size: 14px; font-weight: 700; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.15s;
}
.congrats-close:hover { background: rgba(255,255,255,0.4); }

/* Gradient Header */
.congrats-header {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 40%, #ec4899 100%);
  padding: 36px 32px 28px;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  text-align: center;
}
.confetti-icon { font-size: 44px; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2)); }
.congrats-title {
  font-family: 'DM Serif Display', serif;
  font-size: 28px; color: #fff; font-weight: 400;
  text-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.congrats-badge-pill {
  background: rgba(255,255,255,0.25);
  border: 1.5px solid rgba(255,255,255,0.5);
  color: #fff; font-size: 12px; font-weight: 700;
  padding: 4px 16px; border-radius: 99px;
  letter-spacing: 0.04em;
}

/* Body */
.congrats-body {
  padding: 28px 32px 32px;
  display: flex; flex-direction: column; align-items: center;
  gap: 10px; text-align: center;
}
.congrats-achieved-label { font-size: 13px; color: #94a3b8; font-weight: 500; }
.congrats-badge-name { font-size: 22px; font-weight: 800; color: #1e2b3c; }
.congrats-dept { font-size: 13px; color: #64748b; }

.congrats-badge-icon {
  width: 90px; height: 90px; border-radius: 50%;
  background: linear-gradient(135deg, #fef9c3, #fde68a);
  display: flex; align-items: center; justify-content: center;
  margin: 6px 0;
  box-shadow: 0 8px 24px rgba(234, 179, 8, 0.3);
}
.badge-lightning { font-size: 40px; }

.congrats-badge-desc { font-size: 13.5px; color: #64748b; font-weight: 500; }

.congrats-criteria-box {
  width: 100%;
  background: #f8fafd; border: 1px solid #e8edf4;
  border-radius: 10px; padding: 14px 18px;
  font-size: 13.5px; color: #475569; line-height: 1.5;
  text-align: center;
}
.criteria-label { font-weight: 700; color: #1e2b3c; }

.congrats-participation-box {
  width: 100%;
  background: #f0f9ff; border: 1px solid #bae6fd;
  border-radius: 10px; padding: 14px 18px;
  font-size: 13.5px; color: #0369a1; line-height: 1.6;
  display: flex; align-items: flex-start; gap: 10px; text-align: left;
}
.participation-star { font-size: 18px; flex-shrink: 0; margin-top: 1px; color: #7c3aed; }

.congrats-cta {
  width: 100%; padding: 14px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff; border: none; border-radius: 12px;
  font-size: 15px; font-weight: 700;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: opacity 0.15s, transform 0.15s;
  margin-top: 4px;
}
.congrats-cta:hover { opacity: 0.92; transform: translateY(-1px); }
</style>