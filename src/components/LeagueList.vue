<script setup lang="ts">
import type { LeagueType } from '@/types/league-types'

defineProps({
  leagueList: Array<LeagueType>,
})
</script>
<template>
  <div class="league-list">
    <div
      v-for="league in leagueList"
      :key="league.strLeague"
      class="list-row"
      @click="() => $emit('clickRow', league.idLeague)"
    >
      <div>
        {{ league.strLeague }}
      </div>
      <div>
        {{ league.strLeagueAlternate }}
      </div>
      <div>
        {{ league.strSport }}
      </div>
    </div>
  </div>
</template>
<style scoped>
.league-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 20px;
}
.list-row {
  display: flex;
  width: 100%;
  justify-content: center;
  cursor: pointer;
  border: 1px solid lightcoral;
  padding: 5px;
  gap: 5px;
}

.list-row:hover {
  background: lightcoral;
}
</style>
