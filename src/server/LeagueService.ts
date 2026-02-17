import ApiService from './ApiService'
import type { AxiosResponse } from 'axios'

class LeagueService extends ApiService {
  constructor() {
    super()
  }

  getAllLeagues(params?: Object): Promise<AxiosResponse> {
    return this.apiClient.get('/3/all_leagues.php', {
      params,
    })
  }

  searchLeagues(params?: Object): Promise<AxiosResponse> {
    return this.apiClient.get('/123/search_all_leagues.php', {
      params,
    })
  }

  getCategories(): Promise<AxiosResponse> {
    return this.apiClient.get('/123/all_sports.php')
  }
}

export default LeagueService
