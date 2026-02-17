<script setup lang="ts">
import SearchLeagueFeature from './features/SearchLeagueFeature.vue'
</script>

<template>
  <div class="app">
    <h1 class="title">Sporty</h1>
    <search-league-feature />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
}

.title {
  text-align: center;
  color: red;
}
</style>
