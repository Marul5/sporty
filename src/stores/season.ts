import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AxiosResponse } from 'axios'

import SeasonService from '@/server/SeasonService'
import type { SeasonType } from '@/types/season-types'

export const useSeasonStore = defineStore('season', () => {
  const seasonService = new SeasonService()

  const seasons = ref<SeasonType[]>([])
  async function badgeLookup(id?: string | number): Promise<string> {
    const response: AxiosResponse<{ seasons: SeasonType[] }> = await seasonService.badgeLookup(id)

    return response.data.seasons[response.data.seasons.length - 1].strBadge
  }

  return { seasons, badgeLookup }
})
