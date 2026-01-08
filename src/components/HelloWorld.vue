<script lang="ts" setup>
import { ref } from 'vue';

defineProps({
  msg: String,
});

async function changeBackground() {
  const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true,
  });

  console.log('Active tab:', tab);
  if (tab.id !== undefined){
    browser.tabs.sendMessage(tab.id,{ command: "changeBackground" });
  }
}
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <button class="btn btn-primary" @click="changeBackground">
      change background
    </button>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
