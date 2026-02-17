import type { AxiosResponse } from 'axios'
import ApiService from './ApiService'

class SeasonService extends ApiService {
  constructor() {
    super()
  }

  badgeLookup(id?: string | number): Promise<AxiosResponse> {
    return this.apiClient.get(`/3/search_all_seasons.php?badge=1&id=${id}`)
  }
}

export default SeasonService
