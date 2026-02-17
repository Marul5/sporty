<script setup lang="ts">
import { ref } from 'vue'

import type { LeagueType } from '@/types/league-types'
import { useLeageuStore } from '@/stores/league'
import { useSeasonStore } from '@/stores/season'
import Dropdown from '@/components/Dropdown.vue'
import SearchBar from '@/components/SearchBar.vue'
import LeagueList from '@/components/LeagueList.vue'
import BadgePreview from '@/components/BadgePreview.vue'

const leagueStore = useLeageuStore()
const seasonStore = useSeasonStore()
leagueStore.getAllLeagues()
leagueStore.getCategories()

const filteredList = ref<LeagueType[]>(leagueStore.leagues)
const tempFilteredList = ref<LeagueType[]>(filteredList.value)

const selectOption = async (value: any) => {
  filteredList.value = await leagueStore.searchLeagues({ s: value.strSport })
  tempFilteredList.value = filteredList.value
}

const search = (value: string) => {
  if (!value) {
    filteredList.value = tempFilteredList.value
  }

  filteredList.value = tempFilteredList.value.filter((item) =>
    Object.values(item).some((property: any) => {
      if (!property) {
        return false
      }

      property = property.toString()
      return (
        property.toLowerCase().includes(value.toLowerCase()) ||
        value.toLowerCase().includes(property.toLowerCase())
      )
    }),
  )
}

const badge = ref('')
const showBadge = async (leagueId: string) => {
  badge.value = await seasonStore.badgeLookup(leagueId)
}

const closePreviewBadge = () => {
  badge.value = ''
}
</script>
<template>
  <div class="search-league">
    <div class="filters">
      <div class="dropdown-wrapper">
        <dropdown
          :options="leagueStore.sportCategories"
          optionLabel="strSport"
          @selectOption="selectOption"
        />
      </div>
      <div class="search-bar-wrapper">
        <search-bar @search="search" />
      </div>
    </div>
    <div>
      <league-list :league-list="filteredList" @clickRow="showBadge" />
    </div>
    <badge-preview v-if="badge" :badge="badge" @closePreview="closePreviewBadge" />
  </div>
</template>
<style scoped>
.search-league {
  display: flex;
  position: relative;
  flex-direction: column;
  width: 100%;
}

.filters {
  display: flex;
  width: 100%;
  justify-content: center;
  gap: 10px;
}

.dropdown-wrapper {
  width: 100%;
}

.search-bar-wrapper {
  width: 100%;
}
</style>
