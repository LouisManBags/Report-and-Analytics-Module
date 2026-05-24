<template>
  <div v-if="modelValue" class="modal-overlay" @click.self="$emit('update:modelValue', false)">
    <div class="logout-modal">
      <div class="logout-icon-wrap">
        <LogOutIcon class="logout-modal-icon" />
      </div>
      <h3 class="logout-title">Log Out?</h3>
      <p class="logout-msg">Are you going to Log Out?</p>
      <div class="logout-actions">
        <button class="logout-cancel-btn" @click="$emit('update:modelValue', false)">Stay</button>
        <button class="logout-confirm-btn" @click="$emit('confirm')">Log Out</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineComponent, h, markRaw } from 'vue'

defineProps({ modelValue: Boolean })
defineEmits(['update:modelValue', 'confirm'])

const mk = (paths) => markRaw(defineComponent({
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18,
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, paths.map(p => h(...p)))
}))

const LogOutIcon = mk([['path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}],['polyline',{points:'16 17 21 12 16 7'}],['line',{x1:11,y1:12,x2:21,y2:12}]])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex; align-items: center; justify-content: center;
  z-index: 200;
  backdrop-filter: blur(2px);
}
.logout-modal {
  background: #fff; border-radius: 20px;
  width: 100%; max-width: 380px;
  padding: 36px 32px; text-align: center;
  box-shadow: 0 24px 64px rgba(15, 23, 42, 0.2);
  display: flex; flex-direction: column;
  align-items: center; gap: 14px;
  animation: popIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes popIn {
  from { opacity: 0; transform: scale(0.88) translateY(16px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
.logout-icon-wrap {
  width: 64px; height: 64px; border-radius: 50%;
  background: #fef2f2; border: 2px solid #fecaca;
  display: flex; align-items: center; justify-content: center;
  color: #ef4444;
}
.logout-modal-icon { width: 28px; height: 28px; }
.logout-title {
  font-size: 20px; font-weight: 700; color: #1e2b3c;
  margin-top: 4px;
}
.logout-msg {
  font-size: 14px; color: #64748b; line-height: 1.65;
  max-width: 280px;
}
.logout-actions {
  display: flex; gap: 12px; width: 100%; margin-top: 6px;
}
.logout-cancel-btn {
  flex: 1; padding: 12px;
  background: #f1f5f9; color: #64748b;
  border: 1.5px solid #e2e8f0; border-radius: 10px;
  font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.logout-cancel-btn:hover { background: #e2e8f0; border-color: #cbd5e1; }
.logout-confirm-btn {
  flex: 1; padding: 12px;
  background: #ef4444; color: #fff;
  border: none; border-radius: 10px;
  font-size: 14px; font-weight: 600;
  font-family: 'DM Sans', sans-serif; cursor: pointer;
  transition: background 0.15s;
}
.logout-confirm-btn:hover { background: #dc2626; }
</style>