import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AxiosResponse } from 'axios'

import LeagueService from '@/server/LeagueService'
import type { LeagueType, SportCategoryType } from '@/types/league-types'

export const useLeageuStore = defineStore(
  'league',
  () => {
    const leagueService = new LeagueService()

    const leagues = ref<LeagueType[]>([])
    async function getAllLeagues() {
      const response: AxiosResponse<{ leagues: LeagueType[] }> = await leagueService.getAllLeagues()
      leagues.value = response.data.leagues
    }

    async function searchLeagues(params: Object) {
      const response: AxiosResponse<{ countries: LeagueType[] }> =
        await leagueService.searchLeagues(params)
      return response.data.countries
    }

    const sportCategories = ref<SportCategoryType[]>([])
    async function getCategories() {
      const response: AxiosResponse<{ sports: SportCategoryType[] }> =
        await leagueService.getCategories()
      sportCategories.value = response.data.sports
    }

    return { leagues, sportCategories, getAllLeagues, getCategories, searchLeagues }
  },
  {
    persist: {
      pick: ['leagues', 'sportCategories'],
    },
  },
)
