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
          <button class="icon-btn" @click="showLogoutModal = true">
            <LogOutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Page Body -->
      <main class="dashboard-body">

        <!-- Page Header -->
        <div class="page-header">
          <div class="page-header-icon">
            <SparkleIcon />
          </div>
          <div>
            <h1 class="page-title">Help & Guidance</h1>
            <p class="page-subtitle">Your AI-powered assistant for navigating SurvAI</p>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions-section">
          <p class="quick-actions-label">Quick Actions</p>
          <div class="quick-actions-grid">
            <button
              v-for="qa in quickActions"
              :key="qa.title"
              class="quick-action-card"
              @click="sendQuickAction(qa.prompt)"
            >
              <div class="qa-icon-wrap">
                <component :is="qa.icon" class="qa-icon" />
              </div>
              <div class="qa-text">
                <span class="qa-title">{{ qa.title }}</span>
                <span class="qa-desc">{{ qa.desc }}</span>
              </div>
              <ArrowRightIcon class="qa-arrow" />
            </button>
          </div>
        </div>

        <!-- Chat Box -->
        <div class="chat-card">
          <!-- Messages -->
          <div class="chat-messages" ref="chatContainer">
            <div
              v-for="(msg, i) in messages"
              :key="i"
              class="chat-message"
              :class="msg.role"
            >
              <!-- Bot message -->
              <template v-if="msg.role === 'assistant'">
                <div class="bot-avatar"><BotIcon /></div>
                <div class="message-bubble assistant-bubble">
                  <p class="message-text">{{ msg.content }}</p>
                  <span class="message-time">{{ msg.time }}</span>
                  <div v-if="i === 0" class="suggested-wrap">
                    <p class="suggested-label">Suggested questions:</p>
                    <div class="suggested-pills">
                      <button
                        v-for="q in suggestedQuestions"
                        :key="q"
                        class="suggested-pill"
                        @click="sendMessage(q)"
                      >{{ q }}</button>
                    </div>
                  </div>
                </div>
              </template>

              <!-- User message -->
              <template v-else>
                <div class="message-bubble user-bubble">
                  <p class="message-text">{{ msg.content }}</p>
                  <span class="message-time">{{ msg.time }}</span>
                </div>
              </template>
            </div>

            <!-- Typing indicator -->
            <div v-if="isLoading" class="chat-message assistant">
              <div class="bot-avatar"><BotIcon /></div>
              <div class="message-bubble assistant-bubble typing-bubble">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </div>
            </div>
          </div>

          <!-- Input -->
          <div class="chat-input-wrap">
            <input
              v-model="userInput"
              class="chat-input"
              placeholder="Ask me anything about SurvAI..."
              @keydown.enter="sendMessage()"
              :disabled="isLoading"
            />
            <button class="send-btn" @click="sendMessage()" :disabled="isLoading || !userInput.trim()">
              <SendIcon />
              <span>Send</span>
            </button>
          </div>
        </div>

      </main>
    </div>

    <LogoutModal v-model="showLogoutModal" @confirm="confirmLogout" />

  </div>
</template>

<script setup>
import { ref, nextTick, defineComponent, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import survAILogo from '@/resources/SurvAI.png'
import LogoutModal from '@/views/Logout.vue'

// ─── Icon factory ─────────────────────────────────────────────────────────────
const mk = (paths) => defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
})

const GridIcon      = mk([['rect',{x:3,y:3,width:7,height:7}],['rect',{x:14,y:3,width:7,height:7}],['rect',{x:14,y:14,width:7,height:7}],['rect',{x:3,y:14,width:7,height:7}]])
const AwardIcon     = mk([['circle',{cx:12,cy:8,r:6}],['path',{d:'M15.477 12.89L17 22l-5-3-5 3 1.523-9.11'}]])
const CheckIcon     = mk([['polyline',{points:'20 6 9 17 4 12'}]])
const HelpIcon      = mk([['circle',{cx:12,cy:12,r:10}],['path',{d:'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'}],['line',{x1:12,y1:17,x2:'12.01',y2:17}]])
const UserIcon      = mk([['path',{d:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'}],['circle',{cx:12,cy:7,r:4}]])
const MoonIcon      = mk([['path',{d:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'}]])
const BellIcon      = mk([['path',{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'}],['path',{d:'M13.73 21a2 2 0 0 1-3.46 0'}]])
const LogOutIcon    = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
const SendIcon      = mk([['line',{x1:22,y1:2,x2:11,y2:13}],['polygon',{points:'22 2 15 22 11 13 2 9 22 2'}]])
const ArrowRightIcon= mk([['line',{x1:5,y1:12,x2:19,y2:12}],['polyline',{points:'12 5 19 12 12 19'}]])
const SparkleIcon   = mk([['path',{d:'M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z'}]])
const BookIcon      = mk([['path',{d:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'}],['path',{d:'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'}]])
const ClipboardIcon = mk([['path',{d:'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2'}],['rect',{x:9,y:3,width:6,height:4,rx:1}]])
const SearchIcon    = mk([['circle',{cx:11,cy:11,r:8}],['line',{x1:21,y1:21,x2:'16.65',y2:'16.65'}]])
const BotIcon       = mk([['rect',{x:3,y:11,width:18,height:10,rx:2}],['circle',{cx:12,cy:5,r:2}],['path',{d:'M12 7v4'}],['line',{x1:8,y1:16,x2:8,y2:16}],['line',{x1:16,y1:16,x2:16,y2:16}]])

// ─── Route & Router ───────────────────────────────────────────────────────────
const route  = useRoute()
const router = useRouter()

// ─── Logout ───────────────────────────────────────────────────────────────────
const showLogoutModal = ref(false)

function confirmLogout() {
  showLogoutModal.value = false
  window.location.href = '/'
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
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

// ─── Quick Actions ────────────────────────────────────────────────────────────
const quickActions = ref([
  { title: 'Getting Started',  desc: 'Learn the basics of using SurvAI',        icon: BookIcon,      prompt: 'How do I get started with SurvAI?' },
  { title: 'Taking Surveys',   desc: 'How to access and complete surveys',        icon: ClipboardIcon, prompt: 'How do I access and complete a survey?' },
  { title: 'Earning Badges',   desc: 'Learn about achievements and rewards',      icon: AwardIcon,     prompt: 'How do I earn badges in SurvAI?' },
  { title: 'Navigation Help',  desc: 'Find your way around the platform',         icon: SearchIcon,    prompt: 'Can you help me navigate the SurvAI platform?' },
])

// ─── Suggested questions ──────────────────────────────────────────────────────
const suggestedQuestions = [
  'How do I start a survey?',
  'What are the different types of surveys?',
  'How do I earn badges?',
  'Where can I view my completed surveys?',
]

// ─── Chat State ───────────────────────────────────────────────────────────────
const chatContainer = ref(null)
const userInput     = ref('')
const isLoading     = ref(false)

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const messages = ref([
  {
    role: 'assistant',
    content: "Welcome to SurvAI Help & Guidance! 👋 I'm your AI assistant, here to help you navigate the survey system. How can I assist you today?",
    time: getTime(),
  }
])

// ─── Scroll to bottom ─────────────────────────────────────────────────────────
async function scrollToBottom() {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

// ─── Send message ─────────────────────────────────────────────────────────────
async function sendMessage(text) {
  const content = text || userInput.value.trim()
  if (!content || isLoading.value) return

  userInput.value = ''

  messages.value.push({ role: 'user', content, time: getTime() })
  await scrollToBottom()

  isLoading.value = true

  try {
    const history = messages.value
      .slice(1)
      .map(m => ({ role: m.role, content: m.content }))

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are SurvAI's friendly AI assistant embedded in the Help & Guidance page. 
SurvAI is a customer satisfaction survey platform used by a university or institution. 
You help respondents (students, employees, parents) navigate the platform.

Key features of SurvAI:
- My Surveys: View and respond to assigned surveys
- My Badges: View earned achievement badges for participation
- Completed: View archived/completed survey history
- Help & Guidance: This AI chat page
- My Profile: View and edit profile

Survey types: CSAT (Customer Satisfaction), NPS (Net Promoter Score), HI (Happiness Index)
Categories: Academic and Non-Academic surveys

Be friendly, concise, and helpful. If a question is unrelated to SurvAI, politely redirect.`,
        messages: history,
      }),
    })

    const data = await response.json()
    const reply = data.content?.[0]?.text || "I'm sorry, I couldn't process that. Please try again."

    messages.value.push({ role: 'assistant', content: reply, time: getTime() })
  } catch (err) {
    messages.value.push({
      role: 'assistant',
      content: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
      time: getTime(),
    })
  } finally {
    isLoading.value = false
    await scrollToBottom()
  }
}

function sendQuickAction(prompt) {
  sendMessage(prompt)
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
  display: flex; flex-direction: column;
  padding: 24px 0 20px;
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
  position: relative; display: flex; align-items: center; gap: 10px;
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
  background: #ef4444; color: #fff;
  font-size: 10px; font-weight: 700;
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}

/* ─── Body ────────────────────────────────────────────────── */
.dashboard-body {
  flex: 1;
  overflow: hidden;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.dashboard-body::-webkit-scrollbar { width: 5px; }
.dashboard-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }

/* ─── Page Header ─────────────────────────────────────────── */
.page-header {
  display: flex; align-items: center; gap: 16px;
}
.page-header-icon {
  width: 52px; height: 52px; background: #eef2fb;
  border-radius: 14px; display: flex; align-items: center; justify-content: center;
  color: #5b8fd4; flex-shrink: 0;
}
.page-title { font-size: 22px; font-weight: 700; color: #1e2b3c; }
.page-subtitle { font-size: 13px; color: #94a3b8; margin-top: 3px; }

/* ─── Quick Actions ───────────────────────────────────────── */
.quick-actions-label { font-size: 13px; font-weight: 600; color: #64748b; margin-bottom: 12px; }
.quick-actions-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
}
.quick-action-card {
  display: flex; align-items: center; gap: 12px;
  background: #fff; border: 1px solid #e8edf4; border-radius: 12px;
  padding: 16px; cursor: pointer; text-align: left;
  transition: box-shadow 0.15s, border-color 0.15s;
}
.quick-action-card:hover { border-color: #2563eb; box-shadow: 0 4px 16px rgba(37,99,235,0.08); }
.qa-icon-wrap {
  width: 36px; height: 36px; background: #eef2fb; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  color: #5b8fd4; flex-shrink: 0;
}
.qa-text { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.qa-title { font-size: 13.5px; font-weight: 700; color: #1e2b3c; }
.qa-desc { font-size: 11.5px; color: #94a3b8; line-height: 1.4; }
.qa-arrow { color: #94a3b8; flex-shrink: 0; }

/* ─── Chat Card ───────────────────────────────────────────── */
.chat-card {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.chat-messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.chat-messages::-webkit-scrollbar { width: 4px; }
.chat-messages::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }

.chat-message {
  display: flex; gap: 12px; align-items: flex-start;
}
.chat-message.user { justify-content: flex-end; }

.bot-avatar {
  width: 34px; height: 34px; background: #eef2fb; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #5b8fd4; flex-shrink: 0;
}

.message-bubble {
  max-width: 70%; padding: 14px 16px; border-radius: 12px;
  display: flex; flex-direction: column; gap: 6px;
}
.assistant-bubble {
  background: #f8fafd; border: 1px solid #e8edf4;
  border-radius: 4px 12px 12px 12px;
}
.user-bubble {
  background: #2563eb; color: #fff;
  border-radius: 12px 4px 12px 12px;
}
.user-bubble .message-text { color: #fff; }
.user-bubble .message-time { color: rgba(255,255,255,0.7); }

.message-text { font-size: 14px; line-height: 1.6; color: #1e2b3c; }
.message-time { font-size: 11px; color: #94a3b8; }

/* ─── Suggested ───────────────────────────────────────────── */
.suggested-wrap { margin-top: 8px; }
.suggested-label { font-size: 12px; color: #94a3b8; margin-bottom: 8px; }
.suggested-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.suggested-pill {
  font-size: 12.5px; color: #2563eb; font-weight: 500;
  background: #fff; border: 1px solid #d1d9e6;
  border-radius: 99px; padding: 5px 14px; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  transition: background 0.15s, border-color 0.15s;
}
.suggested-pill:hover { background: #eff6ff; border-color: #2563eb; }

/* ─── Typing indicator ────────────────────────────────────── */
.typing-bubble {
  flex-direction: row !important; gap: 5px !important;
  align-items: center; padding: 14px 18px !important;
}
.dot {
  width: 7px; height: 7px; border-radius: 50%; background: #94a3b8;
  animation: bounce 1.2s infinite ease-in-out;
}
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
  40% { transform: translateY(-6px); opacity: 1; }
}

/* ─── Chat Input ──────────────────────────────────────────── */
.chat-input-wrap {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e8edf4;
  background: #fff;
  border-radius: 0 0 12px 12px;
  flex-shrink: 0;
}
.chat-input {
  flex: 1; border: 1px solid #d1d9e6; border-radius: 8px;
  padding: 11px 16px; font-size: 14px;
  font-family: 'DM Sans', sans-serif; color: #1e2b3c !important;
  outline: none; transition: border-color 0.15s;
  background: #ffffff !important;
  -webkit-text-fill-color: #1e2b3c !important;
  color-scheme: light;
}
.chat-input:focus { border-color: #2563eb; }
.chat-input::placeholder { color: #94a3b8; }
.chat-input:disabled { background: #f8fafd; cursor: not-allowed; }

.send-btn {
  display: flex; align-items: center; gap: 8px;
  background: #2563eb; color: #fff;
  border: none; border-radius: 8px;
  padding: 11px 20px; font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer; transition: background 0.15s;
  white-space: nowrap;
}
.send-btn:hover:not(:disabled) { background: #1d4ed8; }
.send-btn:disabled { background: #93c5fd; cursor: not-allowed; }
</style>