import { PaginateOptions } from "./utility.dto"

export interface PaginatedResult<T> {
  data: T[]
  meta: {
    total: number
    lastPage: number
    currentPage: number
    limit: number
    prev: number | null
    next: number | null
  }
}

export type PaginateFunction = <T, K>(model: any, args?: K, options?: PaginateOptions) => Promise<PaginatedResult<T>>
