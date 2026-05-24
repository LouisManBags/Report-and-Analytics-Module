<template>
  <Teleport to="body">

    <!-- ══════════════════════════════════════════════
         VIEW 1 — MODAL
    ══════════════════════════════════════════════ -->
    <div v-if="!showBuilder" class="modal-backdrop" @click.self="$emit('close')">
      <div class="modal">

        <!-- Modal Header -->
        <div class="modal-header">
          <div>
            <h2 class="modal-title">Create New Survey</h2>
            <p class="modal-subtitle">Set up a new survey for the University of Nueva Caceres</p>
          </div>
          <button class="btn-close" @click="$emit('close')" aria-label="Close">&#10005;</button>
        </div>

        <!-- Modal Body -->
        <div class="modal-body">

          <!-- ── Section 1: Survey Information ── -->
          <div class="form-section">
            <h3 class="section-title">Survey Information</h3>

            <div class="form-group">
              <label class="form-label">Survey Title <span class="required">*</span></label>
              <input v-model="form.title" type="text" class="form-input" placeholder="Enter survey title" />
            </div>

            <div class="form-group">
              <label class="form-label">Survey Description</label>
              <textarea v-model="form.description" class="form-textarea" placeholder="Enter survey description or instructions" rows="4"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Survey Category <span class="required">*</span></label>
              <div class="category-toggle">
                <button class="category-btn" :class="{ active: form.category === 'academic' }" @click="selectCategory('academic')" type="button">
                  <span class="category-name">Academic Survey</span>
                  <span class="category-sub">For institutional department surveys</span>
                </button>
                <button class="category-btn" :class="{ active: form.category === 'non-academic' }" @click="selectCategory('non-academic')" type="button">
                  <span class="category-name">Non-Academic Survey</span>
                  <span class="category-sub">For office and administrative surveys</span>
                </button>
              </div>
            </div>

            <div class="date-row">
              <div class="form-group">
                <label class="form-label">Open Date &amp; Time (Optional)</label>
                <input v-model="form.openDate" type="datetime-local" class="form-input" />
              </div>
              <div class="form-group">
                <label class="form-label">Close Date &amp; Time (Optional)</label>
                <input v-model="form.closeDate" type="datetime-local" class="form-input" />
              </div>
            </div>
          </div>

          <!-- ── Section 2: Target Respondents ── -->
          <div class="form-section">
            <h3 class="section-title">Target Respondents</h3>
            <p class="section-sub">Select which departments or groups should receive this survey <span class="required">*</span></p>

            <div class="respondent-actions">
              <button class="btn-text-action" @click="selectAll" type="button">Select All</button>
              <span class="divider-dot">·</span>
              <button class="btn-text-action" @click="clearAll" type="button">Clear All</button>
            </div>

            <div class="respondent-grid">
              <label
                v-for="dept in currentRespondents"
                :key="dept.id"
                class="respondent-item"
                :class="{ checked: form.respondents.includes(dept.id) }"
              >
                <input type="checkbox" class="respondent-checkbox" :value="dept.id" v-model="form.respondents" />
                <span class="checkbox-custom"></span>
                <span class="dept-name">{{ dept.name }}</span>
              </label>
            </div>
          </div>

        </div>

        <!-- Modal Footer -->
        <div class="modal-footer">
          <button class="btn-cancel" @click="$emit('close')" type="button">Cancel</button>
          <button class="btn-continue" :disabled="!isValid" @click="handleContinue" type="button">
            Continue to Question Builder
          </button>
        </div>

      </div>
    </div>

    <!-- ══════════════════════════════════════════════
         VIEW 2 — QUESTION BUILDER
    ══════════════════════════════════════════════ -->
    <div v-else class="qb-wrapper">

      <!-- Top Bar -->
      <div class="qb-topbar">
        <div class="qb-title-area">
          <input v-model="surveyTitle" class="qb-title-input" placeholder="Survey Title" />
          <input v-model="surveyDescription" class="qb-desc-input" placeholder="Survey Description (optional)" />
        </div>
        <div class="qb-actions">
          <button class="btn-settings" type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
            Settings
          </button>
          <button class="btn-cancel-qb" @click="showBuilder = false" type="button">Cancel</button>
          <button class="btn-save" @click="handleSave" type="button">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Save Survey
          </button>
        </div>
      </div>

      <!-- Main Layout -->
      <div class="qb-layout">

        <!-- Canvas -->
        <div class="qb-canvas">
          <div class="qb-infobar">
            <span class="question-count">{{ questions.length }} {{ questions.length === 1 ? 'Question' : 'Questions' }}</span>
            <p class="qb-hint">Create your custom survey with 15+ question types. Click on a question to edit it.</p>
          </div>

          <div v-if="questions.length === 0" class="qb-empty">
            <p>No questions yet. Add your first question from the panel on the right.</p>
          </div>

          <div v-else class="questions-list">
            <div
              v-for="(q, idx) in questions"
              :key="q.id"
              class="question-card"
              :class="{ active: activeId === q.id }"
              @click="activeId = q.id"
            >
              <div class="drag-handle">
                <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor">
                  <circle cx="3" cy="3" r="1.5"/><circle cx="9" cy="3" r="1.5"/>
                  <circle cx="3" cy="10" r="1.5"/><circle cx="9" cy="10" r="1.5"/>
                  <circle cx="3" cy="17" r="1.5"/><circle cx="9" cy="17" r="1.5"/>
                </svg>
              </div>

              <div class="question-body">
                <input v-model="q.title" class="q-title-input" placeholder="Untitled Question" @click.stop />
                <input v-model="q.description" class="q-desc-input" placeholder="Description (optional)" @click.stop />
                <component :is="getQuestionComponent(q.type)" :question="q" @update="updateQuestion(idx, $event)" />
                <label class="required-toggle" @click.stop>
                  <input type="checkbox" v-model="q.required" />
                  <span class="req-box" :class="{ checked: q.required }"></span>
                  <span class="req-label">Required</span>
                </label>
              </div>

              <div class="card-actions" v-if="activeId === q.id">
                <button class="card-action-btn" title="Duplicate" @click.stop="duplicateQuestion(idx)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                </button>
                <button class="card-action-btn danger" title="Delete" @click.stop="deleteQuestion(idx)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                </button>
                <div class="card-collapse-btns">
                  <button class="card-action-btn" title="Move up" @click.stop="moveUp(idx)" :disabled="idx === 0">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
                  </button>
                  <button class="card-action-btn" title="Move down" @click.stop="moveDown(idx)" :disabled="idx === questions.length - 1">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Panel -->
        <div class="qb-panel">
          <h3 class="panel-title">Add Question</h3>
          <div class="panel-list">
            <button v-for="qt in questionTypes" :key="qt.type" class="panel-item" @click="addQuestion(qt.type)" type="button">
              <span class="panel-icon" v-html="qt.icon"></span>
              <span class="panel-label">{{ qt.label }}</span>
            </button>
          </div>
        </div>

      </div>
    </div>

  </Teleport>
</template>

<script setup>
import { ref, computed, defineComponent, h } from 'vue'

const emit = defineEmits(['close', 'continue'])

// ─── Modal State ──────────────────────────────────────────────────────────────
const showBuilder = ref(false)

const form = ref({
  title:       '',
  description: '',
  category:    'academic',
  openDate:    '',
  closeDate:   '',
  respondents: [],
})

const academicRespondents = [
  { id: 'elem',  name: 'Elementary Department' },
  { id: 'jhs',   name: 'Junior High School Department (JHS)' },
  { id: 'shs',   name: 'Senior High School Department (SHS)' },
  { id: 'scis',  name: 'School of Computer and Information Sciences (SCIS)' },
  { id: 'law',   name: 'School of Law' },
  { id: 'ssns',  name: 'School of Social and Natural Sciences (SSNS)' },
  { id: 'sba',   name: 'School of Business and Accountancy (SBA)' },
  { id: 'sted',  name: 'School of Teacher Education (STED)' },
  { id: 'snahs', name: 'School of Nursing and Allied Health Sciences (SNAHS)' },
  { id: 'ccje',  name: 'College of Criminal Justice Education (CCJE)' },
  { id: 'cea',   name: 'College of Engineering and Architecture (CEA)' },
  { id: 'emp',   name: 'All Employees' },
  { id: 'par',   name: 'All Parents' },
  { id: 'all',   name: 'All of the Above' },
]

const nonAcademicRespondents = [
  { id: 'ureg',     name: 'University Registrar' },
  { id: 'breg',     name: 'Basic Education Registrar' },
  { id: 'adm',      name: 'Admission Marketing and Strategy' },
  { id: 'scholar',  name: 'Scholarship and Student Finance' },
  { id: 'sec',      name: 'Security Office' },
  { id: 'treasury', name: 'Treasury Office' },
  { id: 'dsa',      name: 'Dean for Student and Alumni Affairs' },
  { id: 'osa',      name: 'Office of Student Affairs' },
  { id: 'lib',      name: 'Library' },
  { id: 'vpaux',    name: 'VP for Auxiliary and Administrative Services' },
  { id: 'cmo',      name: 'Campus Ministry Office' },
  { id: 'ict',      name: 'Information and Communication Technology Office' },
  { id: 'pqm',      name: 'Planning and Quality Management' },
  { id: 'prop',     name: 'Property Office' },
  { id: 'purch',    name: 'Purchasing Office' },
  { id: 'sports',   name: 'Sports Development Office' },
  { id: 'uhc',      name: 'University Health Center' },
  { id: 'museum',   name: 'University Museum' },
  { id: 'clinic',   name: 'Clinic' },
  { id: 'research', name: 'Research Center' },
  { id: 'hr',       name: 'Human Resources Office' },
  { id: 'finance',  name: 'Finance Office' },
]

const currentRespondents = computed(() =>
  form.value.category === 'academic' ? academicRespondents : nonAcademicRespondents
)

function selectCategory(cat) {
  form.value.category    = cat
  form.value.respondents = []
}
function selectAll()  { form.value.respondents = currentRespondents.value.map(d => d.id) }
function clearAll()   { form.value.respondents = [] }

const isValid = computed(() =>
  form.value.title.trim() !== '' && form.value.respondents.length > 0
)

// ── Go to builder ──
function handleContinue() {
  if (!isValid.value) return
  surveyTitle.value       = form.value.title
  surveyDescription.value = form.value.description
  showBuilder.value       = true
}

// ─── Question Builder State ───────────────────────────────────────────────────
const surveyTitle       = ref('')
const surveyDescription = ref('')
const questions         = ref([])
const activeId          = ref(null)
let   nextId            = 1

const questionTypes = [
  { type: 'single-line',         label: 'Single-Line Text',       icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="15" y2="6"/></svg>' },
  { type: 'long-text',           label: 'Long Text',              icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="15" y2="18"/></svg>' },
  { type: 'multiple-text-boxes', label: 'Multiple Text Boxes',    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>' },
  { type: 'yes-no',              label: 'Yes/No Question',        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>' },
  { type: 'single-select',       label: 'Single-Select Dropdown', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="8 10 12 14 16 10"/></svg>' },
  { type: 'multi-select',        label: 'Multi-Select Dropdown',  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="8 6 21 6"/><polyline points="8 12 21 12"/><polyline points="8 18 21 18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>' },
  { type: 'ranking-scale',       label: 'Ranking Scale',          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 11 21 7 17 3"/><line x1="21" y1="7" x2="9" y2="7"/><polyline points="7 21 3 17 7 13"/><line x1="15" y1="17" x2="3" y2="17"/></svg>' },
  { type: 'slider',              label: 'Slider',                 icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>' },
  { type: 'file-upload',         label: 'File Upload',            icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></svg>' },
  { type: 'panel',               label: 'Panel',                  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>' },
  { type: 'dynamic-panel',       label: 'Dynamic Panel',          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M12 3v18"/></svg>' },
  { type: 'single-matrix',       label: 'Single-Select Matrix',   icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>' },
  { type: 'multi-matrix',        label: 'Multi-Select Matrix',    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><circle cx="6" cy="12" r="1.5" fill="currentColor"/></svg>' },
  { type: 'rating',              label: 'Rating',                 icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
  { type: 'image-picker',        label: 'Image Picker',           icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' },
]

function defaultQuestion(type) {
  const base = { id: nextId++, type, title: '', description: '', required: false }
  switch (type) {
    case 'single-line':
    case 'long-text':           return { ...base, placeholder: '' }
    case 'multiple-text-boxes': return { ...base, boxes: ['', ''] }
    case 'yes-no':              return { ...base, trueLabel: 'Yes', falseLabel: 'No' }
    case 'single-select':
    case 'multi-select':        return { ...base, choices: ['Option 1', 'Option 2', 'Option 3'] }
    case 'ranking-scale':       return { ...base, min: 1, max: 5, minLabel: 'Strongly Disagree', maxLabel: 'Strongly Agree' }
    case 'slider':              return { ...base, min: 0, max: 100, step: 1, defaultValue: 50 }
    case 'file-upload':         return { ...base, maxFiles: 1, allowedTypes: 'any' }
    case 'panel':
    case 'dynamic-panel':       return { ...base, panelTitle: 'Panel', panelDesc: '' }
    case 'single-matrix':
    case 'multi-matrix':        return { ...base, rows: ['Row 1', 'Row 2'], columns: ['Column 1', 'Column 2', 'Column 3'] }
    case 'rating':              return { ...base, maxRating: 5, ratingType: 'stars' }
    case 'image-picker':        return { ...base, images: [] }
    default:                    return base
  }
}

function addQuestion(type) {
  const q = defaultQuestion(type)
  questions.value.push(q)
  activeId.value = q.id
}

function deleteQuestion(idx) {
  questions.value.splice(idx, 1)
  if (activeId.value && !questions.value.find(q => q.id === activeId.value)) {
    activeId.value = questions.value[questions.value.length - 1]?.id || null
  }
}

function duplicateQuestion(idx) {
  const clone = JSON.parse(JSON.stringify(questions.value[idx]))
  clone.id = nextId++
  questions.value.splice(idx + 1, 0, clone)
  activeId.value = clone.id
}

function moveUp(idx) {
  if (idx === 0) return
  const arr = questions.value
  ;[arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]
}

function moveDown(idx) {
  const arr = questions.value
  if (idx === arr.length - 1) return
  ;[arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]]
}

function updateQuestion(idx, patch) {
  Object.assign(questions.value[idx], patch)
}

function handleSave() {
  emit('continue', {
    ...form.value,
    title:       surveyTitle.value,
    description: surveyDescription.value,
    questions:   questions.value,
  })
  emit('close')
}

// ─── Question Type Components ─────────────────────────────────────────────────
function getQuestionComponent(type) {
  switch (type) {
    case 'single-line':         return SingleLineComp
    case 'long-text':           return LongTextComp
    case 'multiple-text-boxes': return MultiTextComp
    case 'yes-no':              return YesNoComp
    case 'single-select':       return SingleSelectComp
    case 'multi-select':        return MultiSelectComp
    case 'ranking-scale':       return RankingScaleComp
    case 'slider':              return SliderComp
    case 'file-upload':         return FileUploadComp
    case 'panel':
    case 'dynamic-panel':       return PanelComp
    case 'single-matrix':
    case 'multi-matrix':        return MatrixComp
    case 'rating':              return RatingComp
    case 'image-picker':        return ImagePickerComp
    default:                    return defineComponent({ render: () => null })
  }
}

const SingleLineComp = defineComponent({
  props: ['question'],
  setup: () => () => h('div', { class: 'qt-preview' },
    h('input', { class: 'qt-text-input', placeholder: 'Short answer text', disabled: true })
  )
})

const LongTextComp = defineComponent({
  props: ['question'],
  setup: () => () => h('div', { class: 'qt-preview' },
    h('textarea', { class: 'qt-textarea-input', placeholder: 'Long answer text', disabled: true, rows: 3 })
  )
})

const MultiTextComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    const addBox    = ()      => emit('update', { boxes: [...props.question.boxes, ''] })
    const removeBox = (i)     => { const b = [...props.question.boxes]; b.splice(i,1); emit('update',{boxes:b}) }
    const updateBox = (i,val) => { const b = [...props.question.boxes]; b[i]=val; emit('update',{boxes:b}) }
    return () => h('div', { class: 'qt-preview' }, [
      ...props.question.boxes.map((box,i) =>
        h('div', { class:'multi-box-row', key:i }, [
          h('input', { class:'qt-text-input', placeholder:`Label ${i+1}`, value:box, onInput:e=>updateBox(i,e.target.value) }),
          props.question.boxes.length > 1 ? h('button',{class:'remove-choice-btn',onClick:()=>removeBox(i)},'×') : null
        ])
      ),
      h('button', { class:'add-choice-btn', onClick:addBox }, '+ Add Text Box')
    ])
  }
})

const YesNoComp = defineComponent({
  props: ['question'],
  setup: (props) => () => h('div', { class:'qt-preview yes-no-row' }, [
    h('button', { class:'yn-btn' }, props.question.trueLabel  || 'Yes'),
    h('button', { class:'yn-btn' }, props.question.falseLabel || 'No'),
  ])
})

const SingleSelectComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    const addChoice    = ()      => emit('update', { choices:[...props.question.choices,`Option ${props.question.choices.length+1}`] })
    const removeChoice = (i)     => { const c=[...props.question.choices]; c.splice(i,1); emit('update',{choices:c}) }
    const updateChoice = (i,val) => { const c=[...props.question.choices]; c[i]=val; emit('update',{choices:c}) }
    return () => h('div', { class:'qt-preview' }, [
      ...props.question.choices.map((ch,i) =>
        h('div', { class:'choice-row', key:i }, [
          h('span', { class:'choice-bullet' }, '○'),
          h('input', { class:'choice-input', value:ch, placeholder:`Option ${i+1}`, onInput:e=>updateChoice(i,e.target.value) }),
          props.question.choices.length > 1 ? h('button',{class:'remove-choice-btn',onClick:()=>removeChoice(i)},'×') : null
        ])
      ),
      h('button', { class:'add-choice-btn', onClick:addChoice }, '+ Add Choice')
    ])
  }
})

const MultiSelectComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    const addChoice    = ()      => emit('update', { choices:[...props.question.choices,`Option ${props.question.choices.length+1}`] })
    const removeChoice = (i)     => { const c=[...props.question.choices]; c.splice(i,1); emit('update',{choices:c}) }
    const updateChoice = (i,val) => { const c=[...props.question.choices]; c[i]=val; emit('update',{choices:c}) }
    return () => h('div', { class:'qt-preview' }, [
      ...props.question.choices.map((ch,i) =>
        h('div', { class:'choice-row', key:i }, [
          h('span', { class:'choice-bullet choice-check' }, '☐'),
          h('input', { class:'choice-input', value:ch, placeholder:`Option ${i+1}`, onInput:e=>updateChoice(i,e.target.value) }),
          props.question.choices.length > 1 ? h('button',{class:'remove-choice-btn',onClick:()=>removeChoice(i)},'×') : null
        ])
      ),
      h('button', { class:'add-choice-btn', onClick:addChoice }, '+ Add Choice')
    ])
  }
})

const RankingScaleComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    return () => h('div', { class:'qt-preview' }, [
      h('div', { class:'scale-row' }, [
        h('div', { class:'scale-labels' }, [
          h('span', {}, props.question.minLabel || 'Strongly Disagree'),
          h('span', {}, props.question.maxLabel || 'Strongly Agree'),
        ]),
        h('div', { class:'scale-nums' },
          Array.from({ length:(props.question.max-props.question.min)+1 }, (_,i) =>
            h('span', { class:'scale-num', key:i }, props.question.min+i)
          )
        )
      ]),
      h('div', { class:'scale-config' }, [
        h('label',{},'Min: '),
        h('input', { type:'number', class:'scale-num-input', value:props.question.min, onInput:e=>emit('update',{min:+e.target.value}) }),
        h('label',{},' Max: '),
        h('input', { type:'number', class:'scale-num-input', value:props.question.max, onInput:e=>emit('update',{max:+e.target.value}) }),
      ])
    ])
  }
})

const SliderComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    return () => h('div', { class:'qt-preview' }, [
      h('div', { class:'slider-demo' }, [
        h('span',{},props.question.min),
        h('input', { type:'range', class:'slider-range', min:props.question.min, max:props.question.max, step:props.question.step, value:props.question.defaultValue }),
        h('span',{},props.question.max),
      ]),
      h('div', { class:'scale-config' }, [
        h('label',{},'Min: '), h('input',{type:'number',class:'scale-num-input',value:props.question.min,onInput:e=>emit('update',{min:+e.target.value})}),
        h('label',{},' Max: '), h('input',{type:'number',class:'scale-num-input',value:props.question.max,onInput:e=>emit('update',{max:+e.target.value})}),
        h('label',{},' Step: '), h('input',{type:'number',class:'scale-num-input',value:props.question.step,onInput:e=>emit('update',{step:+e.target.value})}),
      ])
    ])
  }
})

const FileUploadComp = defineComponent({
  props: ['question'],
  setup: () => () => h('div', { class:'qt-preview file-upload-preview' }, [
    h('div', { class:'file-drop-zone' }, [
      h('svg',{width:28,height:28,viewBox:'0 0 24 24',fill:'none',stroke:'#94a3b8','stroke-width':'1.5'},[
        h('polyline',{points:'16 16 12 12 8 16'}),
        h('line',{x1:12,y1:12,x2:12,y2:21}),
        h('path',{d:'M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3'})
      ]),
      h('p',{class:'file-drop-text'},'Click to upload or drag & drop'),
      h('p',{class:'file-drop-sub'},'Any file type accepted'),
    ])
  ])
})

const PanelComp = defineComponent({
  props: ['question'],
  setup: (props) => () => h('div', { class:'qt-preview panel-preview' },
    h('div', { class:'panel-box' },
      h('span', { class:'panel-label' }, props.question.type === 'dynamic-panel'
        ? 'Dynamic Panel — repeatable group of questions'
        : 'Panel — grouped questions'
      )
    )
  )
})

const MatrixComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    const isMulti  = () => props.question.type === 'multi-matrix'
    const addRow   = () => emit('update',{rows:[...props.question.rows,`Row ${props.question.rows.length+1}`]})
    const addCol   = () => emit('update',{columns:[...props.question.columns,`Column ${props.question.columns.length+1}`]})
    const removeRow = (i)     => { const r=[...props.question.rows]; r.splice(i,1); emit('update',{rows:r}) }
    const removeCol = (i)     => { const c=[...props.question.columns]; c.splice(i,1); emit('update',{columns:c}) }
    const updateRow = (i,val) => { const r=[...props.question.rows]; r[i]=val; emit('update',{rows:r}) }
    const updateCol = (i,val) => { const c=[...props.question.columns]; c[i]=val; emit('update',{columns:c}) }
    return () => h('div', { class:'qt-preview' }, [
      h('div',{class:'matrix-wrap',style:{overflowX:'auto'}},
        h('table',{class:'matrix-table'},[
          h('thead',{},h('tr',{},[
            h('th',{}),
            ...props.question.columns.map((col,ci)=>
              h('th',{key:ci},[
                h('input',{class:'matrix-cell-input',value:col,placeholder:`Col ${ci+1}`,onInput:e=>updateCol(ci,e.target.value)}),
                props.question.columns.length>1?h('button',{class:'remove-choice-btn matrix-rm',onClick:()=>removeCol(ci)},'×'):null
              ])
            ),
          ])),
          h('tbody',{},[
            ...props.question.rows.map((row,ri)=>
              h('tr',{key:ri},[
                h('td',{},[
                  h('input',{class:'matrix-cell-input',value:row,placeholder:`Row ${ri+1}`,onInput:e=>updateRow(ri,e.target.value)}),
                  props.question.rows.length>1?h('button',{class:'remove-choice-btn matrix-rm',onClick:()=>removeRow(ri)},'×'):null
                ]),
                ...props.question.columns.map((_,ci)=>
                  h('td',{key:ci,class:'matrix-cell-center'},
                    h('span',{class:isMulti()?'matrix-checkbox':'matrix-radio'},'')
                  )
                ),
              ])
            ),
            h('tr',{},[
              h('td',{},h('button',{class:'add-choice-btn small',onClick:addRow},'+ Row')),
              ...props.question.columns.map((_,ci)=>h('td',{key:ci})),
            ]),
          ])
        ])
      ),
      h('button',{class:'add-choice-btn',style:{marginTop:'6px'},onClick:addCol},'+ Column')
    ])
  }
})

const RatingComp = defineComponent({
  props: ['question'], emits: ['update'],
  setup(props, { emit }) {
    return () => h('div', { class:'qt-preview' }, [
      h('div',{class:'rating-stars'},
        Array.from({length:props.question.maxRating},(_,i)=>h('span',{class:'star',key:i},'★'))
      ),
      h('div',{class:'scale-config'},[
        h('label',{},'Max: '),
        h('input',{type:'number',class:'scale-num-input',min:1,max:10,value:props.question.maxRating,
          onInput:e=>emit('update',{maxRating:Math.min(10,Math.max(1,+e.target.value))})
        }),
      ])
    ])
  }
})

const ImagePickerComp = defineComponent({
  props: ['question'],
  setup: () => () => h('div', { class:'qt-preview image-picker-preview' },
    h('div',{class:'image-picker-grid'},[
      h('div',{class:'image-picker-item placeholder'},'+ Image'),
      h('div',{class:'image-picker-item placeholder'},'+ Image'),
      h('div',{class:'image-picker-item placeholder'},'+ Image'),
    ])
  )
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ══════════════════════════════════════════════
   MODAL STYLES
══════════════════════════════════════════════ */
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(15,23,42,0.45);
  backdrop-filter: blur(3px);
  display: flex; align-items: flex-start; justify-content: center;
  padding: 32px 16px; z-index: 1000; overflow-y: auto;
  font-family: 'DM Sans', sans-serif;
}
.modal {
  background: #fff; border-radius: 14px; width: 100%; max-width: 680px;
  box-shadow: 0 20px 60px rgba(15,23,42,0.18);
  display: flex; flex-direction: column; overflow: hidden;
  animation: modalIn 0.22s ease;
}
@keyframes modalIn {
  from { opacity:0; transform:translateY(-12px) scale(0.98); }
  to   { opacity:1; transform:translateY(0) scale(1); }
}
.modal-header {
  display:flex; justify-content:space-between; align-items:flex-start;
  padding:28px 32px 20px; border-bottom:1px solid #f0f4f8;
}
.modal-title  { font-size:1.5rem; font-weight:700; color:#2563eb; }
.modal-subtitle { font-size:0.82rem; color:#94a3b8; margin-top:3px; }
.btn-close {
  background:none; border:none; font-size:1rem; color:#94a3b8; cursor:pointer;
  padding:4px 6px; border-radius:6px; line-height:1; flex-shrink:0; margin-left:12px;
  transition:background 0.15s, color 0.15s;
}
.btn-close:hover { background:#f1f5fb; color:#1e2b3c; }
.modal-body {
  padding:0 32px; overflow-y:auto; max-height:calc(100vh - 200px);
  display:flex; flex-direction:column;
}
.modal-body::-webkit-scrollbar { width:5px; }
.modal-body::-webkit-scrollbar-thumb { background:#cbd5e1; border-radius:99px; }
.form-section { padding:24px 0; border-bottom:1px solid #f0f4f8; }
.form-section:last-child { border-bottom:none; }
.section-title { font-size:1rem; font-weight:700; color:#1e2b3c; margin-bottom:20px; }
.section-sub { font-size:0.82rem; color:#2563eb; margin-bottom:16px; margin-top:-14px; }
.form-group { display:flex; flex-direction:column; gap:6px; margin-bottom:18px; }
.form-group:last-child { margin-bottom:0; }
.form-label { font-size:0.83rem; font-weight:600; color:#374151; }
.required { color:#ef4444; margin-left:2px; }
.form-input {
  border:1px solid #d1d9e6; border-radius:8px; padding:10px 14px;
  font-size:0.9rem; font-family:'DM Sans',sans-serif; color:#1e2b3c;
  background:#fff; outline:none; width:100%;
  transition:border-color 0.15s, box-shadow 0.15s;
}
.form-input:focus { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }
.form-input::placeholder { color:#94a3b8; }
.form-textarea {
  border:1px solid #d1d9e6; border-radius:8px; padding:10px 14px;
  font-size:0.9rem; font-family:'DM Sans',sans-serif; color:#1e2b3c;
  background:#fff; outline:none; resize:vertical; min-height:100px; width:100%;
  transition:border-color 0.15s, box-shadow 0.15s;
}
.form-textarea:focus { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }
.form-textarea::placeholder { color:#94a3b8; }
.category-toggle { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.category-btn {
  display:flex; flex-direction:column; align-items:center; gap:4px;
  padding:16px 12px; border:1.5px solid #d1d9e6; border-radius:10px;
  background:#fff; cursor:pointer; text-align:center;
  transition:border-color 0.15s, background 0.15s, box-shadow 0.15s;
}
.category-btn:hover { border-color:#93c5fd; background:#f8faff; }
.category-btn.active { border-color:#2563eb; background:#eff6ff; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }
.category-name { font-size:0.95rem; font-weight:700; color:#1e2b3c; }
.category-btn.active .category-name { color:#1d4ed8; }
.category-sub { font-size:0.78rem; color:#94a3b8; }
.category-btn.active .category-sub { color:#3b82f6; }
.date-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.date-row .form-group { margin-bottom:0; }
.respondent-actions { display:flex; align-items:center; gap:8px; margin-bottom:14px; }
.btn-text-action {
  background:none; border:none; font-family:'DM Sans',sans-serif;
  font-size:0.82rem; font-weight:600; color:#2563eb; cursor:pointer; padding:2px 0;
  transition:color 0.15s;
}
.btn-text-action:hover { color:#1d4ed8; text-decoration:underline; }
.divider-dot { color:#cbd5e1; font-size:1rem; }
.respondent-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.respondent-item {
  display:flex; align-items:center; gap:10px; padding:11px 14px;
  border:1px solid #e2e8f0; border-radius:8px; cursor:pointer; user-select:none;
  transition:border-color 0.15s, background 0.15s;
}
.respondent-item:hover { border-color:#93c5fd; background:#f8faff; }
.respondent-item.checked { border-color:#2563eb; background:#eff6ff; }
.respondent-checkbox { display:none; }
.checkbox-custom {
  width:18px; height:18px; border:2px solid #d1d9e6; border-radius:4px;
  flex-shrink:0; display:flex; align-items:center; justify-content:center;
  position:relative; transition:border-color 0.15s, background 0.15s;
}
.respondent-item.checked .checkbox-custom { border-color:#2563eb; background:#2563eb; }
.respondent-item.checked .checkbox-custom::after {
  content:''; width:5px; height:9px; border:2px solid #fff;
  border-top:none; border-left:none;
  transform:rotate(45deg) translate(-1px,-1px); position:absolute;
}
.dept-name { font-size:0.85rem; font-weight:500; color:#374151; line-height:1.3; }
.respondent-item.checked .dept-name { color:#1d4ed8; }
.modal-footer {
  display:flex; justify-content:space-between; align-items:center;
  padding:18px 32px; border-top:1px solid #f0f4f8; background:#fafbfd;
}
.btn-cancel {
  background:#fff; border:1.5px solid #d1d9e6; border-radius:8px; padding:10px 22px;
  font-family:'DM Sans',sans-serif; font-size:0.88rem; font-weight:600; color:#64748b;
  cursor:pointer; transition:border-color 0.15s, color 0.15s;
}
.btn-cancel:hover { border-color:#94a3b8; color:#1e2b3c; }
.btn-continue {
  background:#2563eb; border:none; border-radius:8px; padding:10px 24px;
  font-family:'DM Sans',sans-serif; font-size:0.88rem; font-weight:700; color:#fff;
  cursor:pointer; transition:background 0.15s, opacity 0.15s;
}
.btn-continue:hover:not(:disabled) { background:#1d4ed8; }
.btn-continue:disabled { background:#93c5fd; cursor:not-allowed; opacity:0.7; }

/* ══════════════════════════════════════════════
   QUESTION BUILDER STYLES
══════════════════════════════════════════════ */
.qb-wrapper {
  position:fixed; inset:0; display:flex; flex-direction:column;
  background:#f1f5f9; font-family:'DM Sans',sans-serif; z-index:1000;
}
.qb-topbar {
  background:#fff; border-bottom:1px solid #e2e8f0; padding:12px 24px;
  display:flex; align-items:flex-start; justify-content:space-between;
  gap:16px; flex-shrink:0;
}
.qb-title-area { display:flex; flex-direction:column; gap:6px; flex:1; max-width:600px; }
.qb-title-input {
  border:none; border-bottom:1.5px solid transparent; outline:none;
  font-size:1.05rem; font-weight:600; color:#1e2b3c; padding:4px 2px;
  background:transparent; font-family:'DM Sans',sans-serif; transition:border-color 0.15s;
}
.qb-title-input:focus { border-bottom-color:#2563eb; }
.qb-title-input::placeholder { color:#94a3b8; font-weight:500; }
.qb-desc-input {
  border:none; border-bottom:1.5px solid transparent; outline:none;
  font-size:0.85rem; color:#64748b; padding:3px 2px; background:transparent;
  font-family:'DM Sans',sans-serif; transition:border-color 0.15s;
}
.qb-desc-input:focus { border-bottom-color:#93c5fd; }
.qb-desc-input::placeholder { color:#cbd5e1; }
.qb-actions { display:flex; align-items:center; gap:10px; flex-shrink:0; }
.btn-settings {
  display:flex; align-items:center; gap:6px; background:#fff;
  border:1.5px solid #d1d9e6; border-radius:8px; padding:8px 16px;
  font-family:'DM Sans',sans-serif; font-size:0.85rem; font-weight:600; color:#374151;
  cursor:pointer; transition:border-color 0.15s;
}
.btn-settings:hover { border-color:#2563eb; color:#2563eb; }
.btn-cancel-qb {
  background:#fff; border:1.5px solid #d1d9e6; border-radius:8px; padding:8px 16px;
  font-family:'DM Sans',sans-serif; font-size:0.85rem; font-weight:600; color:#64748b;
  cursor:pointer; transition:border-color 0.15s;
}
.btn-cancel-qb:hover { border-color:#94a3b8; }
.btn-save {
  display:flex; align-items:center; gap:7px; background:#2563eb; border:none;
  border-radius:8px; padding:8px 18px; font-family:'DM Sans',sans-serif;
  font-size:0.85rem; font-weight:700; color:#fff; cursor:pointer; transition:background 0.15s;
}
.btn-save:hover { background:#1d4ed8; }
.qb-layout { display:flex; flex:1; overflow:hidden; }
.qb-canvas { flex:1; overflow-y:auto; padding:24px; display:flex; flex-direction:column; gap:16px; }
.qb-canvas::-webkit-scrollbar { width:5px; }
.qb-canvas::-webkit-scrollbar-thumb { background:#cbd5e1; border-radius:99px; }
.qb-infobar { background:#fff; border-radius:10px; padding:16px 20px; box-shadow:0 1px 3px rgba(15,23,42,0.06); }
.question-count {
  font-size:0.8rem; font-weight:700; color:#1e2b3c; background:#f1f5f9;
  border-radius:20px; padding:2px 12px; display:inline-block; margin-bottom:8px;
}
.qb-hint { font-size:0.83rem; color:#64748b; }
.qb-empty {
  background:#fff; border:1.5px dashed #d1d9e6; border-radius:10px;
  padding:48px 24px; text-align:center; color:#94a3b8; font-size:0.88rem;
}
.questions-list { display:flex; flex-direction:column; gap:12px; }
.question-card {
  background:#fff; border:1.5px solid #e2e8f0; border-radius:10px;
  padding:18px 18px 18px 12px; display:flex; gap:10px; cursor:pointer;
  transition:border-color 0.15s, box-shadow 0.15s;
}
.question-card.active { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }
.drag-handle { color:#cbd5e1; cursor:grab; padding-top:8px; flex-shrink:0; display:flex; align-items:flex-start; }
.drag-handle:hover { color:#94a3b8; }
.question-body { flex:1; display:flex; flex-direction:column; gap:8px; }
.q-title-input {
  border:none; border-bottom:1.5px solid #e2e8f0; outline:none;
  font-size:0.95rem; font-weight:600; color:#1e2b3c; padding:4px 2px;
  background:transparent; font-family:'DM Sans',sans-serif; width:100%;
  transition:border-color 0.15s;
}
.q-title-input:focus { border-bottom-color:#2563eb; }
.q-title-input::placeholder { color:#94a3b8; font-weight:400; }
.q-desc-input {
  border:none; border-bottom:1.5px solid transparent; outline:none;
  font-size:0.82rem; color:#64748b; padding:3px 2px; background:transparent;
  font-family:'DM Sans',sans-serif; width:100%; transition:border-color 0.15s;
}
.q-desc-input:focus { border-bottom-color:#93c5fd; }
.q-desc-input::placeholder { color:#cbd5e1; }
.card-actions { display:flex; flex-direction:column; gap:6px; flex-shrink:0; }
.card-action-btn {
  background:none; border:1px solid #e2e8f0; border-radius:6px; padding:5px 7px;
  color:#64748b; cursor:pointer; display:flex; align-items:center; justify-content:center;
  transition:border-color 0.15s, color 0.15s, background 0.15s;
}
.card-action-btn:hover { border-color:#93c5fd; color:#2563eb; background:#f0f7ff; }
.card-action-btn.danger:hover { border-color:#fca5a5; color:#ef4444; background:#fef2f2; }
.card-action-btn:disabled { opacity:0.3; cursor:not-allowed; }
.card-collapse-btns { display:flex; flex-direction:column; gap:2px; }
.required-toggle { display:flex; align-items:center; gap:8px; cursor:pointer; margin-top:4px; user-select:none; }
.required-toggle input { display:none; }
.req-box {
  width:16px; height:16px; border:2px solid #94a3b8; border-radius:3px;
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
  transition:background 0.15s, border-color 0.15s;
}
.req-box.checked { background:#1e2b3c; border-color:#1e2b3c; }
.req-box.checked::after {
  content:''; width:5px; height:8px; border:2px solid #fff;
  border-top:none; border-left:none; transform:rotate(45deg) translate(-1px,-1px);
}
.req-label { font-size:0.8rem; font-weight:600; color:#374151; }
.qb-panel { width:220px; flex-shrink:0; background:#fff; border-left:1px solid #e2e8f0; overflow-y:auto; padding:20px 0; }
.qb-panel::-webkit-scrollbar { width:4px; }
.qb-panel::-webkit-scrollbar-thumb { background:#e2e8f0; border-radius:99px; }
.panel-title {
  font-size:0.82rem; font-weight:700; color:#94a3b8; text-transform:uppercase;
  letter-spacing:0.07em; padding:0 16px 12px; border-bottom:1px solid #f1f5f9; margin-bottom:4px;
}
.panel-list { display:flex; flex-direction:column; }
.panel-item {
  display:flex; align-items:center; gap:10px; padding:10px 16px;
  background:none; border:none; font-family:'DM Sans',sans-serif;
  font-size:0.85rem; font-weight:500; color:#374151; cursor:pointer; text-align:left;
  transition:background 0.12s, color 0.12s;
}
.panel-item:hover { background:#eff6ff; color:#2563eb; }
.panel-icon { color:#64748b; display:flex; align-items:center; flex-shrink:0; }
.panel-item:hover .panel-icon { color:#2563eb; }

/* Question type previews */
:deep(.qt-preview) { display:flex; flex-direction:column; gap:8px; padding:10px 0 4px; }
:deep(.qt-text-input) {
  border:1px solid #e2e8f0; border-radius:6px; padding:8px 12px;
  font-size:0.85rem; font-family:'DM Sans',sans-serif; color:#94a3b8;
  background:#f8faff; width:100%; outline:none;
}
:deep(.qt-textarea-input) {
  border:1px solid #e2e8f0; border-radius:6px; padding:8px 12px;
  font-size:0.85rem; font-family:'DM Sans',sans-serif; color:#94a3b8;
  background:#f8faff; width:100%; outline:none; resize:vertical;
}
:deep(.multi-box-row) { display:flex; align-items:center; gap:8px; }
:deep(.yes-no-row) { flex-direction:row !important; gap:12px; }
:deep(.yn-btn) {
  border:1.5px solid #d1d9e6; border-radius:8px; background:#fff;
  padding:8px 24px; font-family:'DM Sans',sans-serif; font-size:0.88rem;
  font-weight:600; color:#374151; cursor:default; min-width:80px;
}
:deep(.choice-row) { display:flex; align-items:center; gap:8px; }
:deep(.choice-bullet) { font-size:1rem; color:#94a3b8; flex-shrink:0; }
:deep(.choice-check) { font-size:0.9rem; }
:deep(.choice-input) {
  flex:1; border:none; border-bottom:1px solid #e2e8f0; padding:4px 2px;
  font-size:0.85rem; font-family:'DM Sans',sans-serif; color:#374151;
  outline:none; background:transparent; transition:border-color 0.15s;
}
:deep(.choice-input:focus) { border-bottom-color:#2563eb; }
:deep(.add-choice-btn) {
  background:none; border:none; color:#2563eb; font-family:'DM Sans',sans-serif;
  font-size:0.82rem; font-weight:600; cursor:pointer; padding:4px 0;
  text-align:left; width:fit-content;
}
:deep(.add-choice-btn:hover) { color:#1d4ed8; text-decoration:underline; }
:deep(.add-choice-btn.small) { font-size:0.78rem; }
:deep(.remove-choice-btn) {
  background:none; border:none; color:#ef4444; font-size:1rem;
  cursor:pointer; padding:0 4px; flex-shrink:0; line-height:1;
}
:deep(.remove-choice-btn:hover) { color:#b91c1c; }
:deep(.matrix-rm) { font-size:0.78rem; padding:0 2px; }
:deep(.scale-row) { display:flex; flex-direction:column; gap:4px; }
:deep(.scale-labels) { display:flex; justify-content:space-between; font-size:0.75rem; color:#64748b; }
:deep(.scale-nums) { display:flex; gap:8px; }
:deep(.scale-num) {
  width:32px; height:32px; border:1.5px solid #d1d9e6; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  font-size:0.82rem; font-weight:600; color:#374151;
}
:deep(.scale-config) { display:flex; align-items:center; gap:8px; font-size:0.78rem; color:#64748b; margin-top:4px; }
:deep(.scale-num-input) {
  width:52px; border:1px solid #d1d9e6; border-radius:6px; padding:4px 6px;
  font-size:0.82rem; font-family:'DM Sans',sans-serif; outline:none; text-align:center;
}
:deep(.scale-num-input:focus) { border-color:#2563eb; }
:deep(.slider-demo) { display:flex; align-items:center; gap:12px; font-size:0.82rem; color:#64748b; }
:deep(.slider-range) { flex:1; accent-color:#2563eb; }
:deep(.file-upload-preview .file-drop-zone) {
  border:2px dashed #d1d9e6; border-radius:8px; padding:24px;
  display:flex; flex-direction:column; align-items:center; gap:6px; background:#f8faff;
}
:deep(.file-drop-text) { font-size:0.83rem; color:#64748b; font-weight:500; }
:deep(.file-drop-sub) { font-size:0.75rem; color:#94a3b8; }
:deep(.panel-preview .panel-box) {
  border:1.5px dashed #93c5fd; border-radius:8px; padding:16px;
  background:#f0f7ff; text-align:center;
}
:deep(.panel-label) { font-size:0.82rem; color:#2563eb; font-weight:500; }
:deep(.matrix-wrap) { width:100%; }
:deep(.matrix-table) { border-collapse:collapse; width:100%; font-size:0.82rem; }
:deep(.matrix-table th), :deep(.matrix-table td) { padding:6px 8px; border:1px solid #e2e8f0; text-align:center; }
:deep(.matrix-table th:first-child), :deep(.matrix-table td:first-child) { text-align:left; }
:deep(.matrix-cell-input) { border:none; outline:none; font-size:0.8rem; font-family:'DM Sans',sans-serif; width:80px; background:transparent; color:#374151; }
:deep(.matrix-cell-center) { text-align:center; }
:deep(.matrix-radio) { display:inline-block; width:14px; height:14px; border:2px solid #94a3b8; border-radius:50%; }
:deep(.matrix-checkbox) { display:inline-block; width:14px; height:14px; border:2px solid #94a3b8; border-radius:3px; }
:deep(.rating-stars) { display:flex; gap:4px; }
:deep(.star) { font-size:1.6rem; color:#fbbf24; cursor:default; }
:deep(.image-picker-preview .image-picker-grid) { display:flex; gap:10px; }
:deep(.image-picker-item.placeholder) {
  width:90px; height:72px; border:2px dashed #d1d9e6; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:0.78rem; color:#94a3b8; background:#f8faff; cursor:pointer;
}

/* Responsive */
@media (max-width:600px) {
  .modal-backdrop { padding:0; align-items:flex-end; }
  .modal { border-radius:14px 14px 0 0; max-width:100%; }
  .modal-header { padding:20px 20px 16px; }
  .modal-body { padding:0 20px; }
  .modal-footer { padding:16px 20px; }
  .category-toggle { grid-template-columns:1fr; }
  .date-row { grid-template-columns:1fr; }
  .respondent-grid { grid-template-columns:1fr; }
  .qb-panel { width:180px; }
}
</style>