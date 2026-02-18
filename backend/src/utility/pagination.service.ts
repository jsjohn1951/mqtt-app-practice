import { Injectable } from '@nestjs/common';
import {
  PaginatedResult,
  PaginateFunction,
} from './utility.interface';
import { PaginateOptions } from './utility.dto';

@Injectable()
export class PaginationService {
  paginator(defaultOptions: PaginateOptions): PaginateFunction {
    return async (
      model: any,
      args: any = { where: undefined },
      options: PaginateOptions,
    ): Promise<PaginatedResult<any>> => {

      const page = Number(options?.page || defaultOptions?.page) || 1;
      const limit = Number(options?.limit || defaultOptions?.limit) || 10;

      const skip = page > 0 ? limit * (page - 1) : 0;
      const [total, data] = await Promise.all([
        model.count({ where: args.where }),
        model.findMany({
          ...args,
          take: limit,
          skip,
        }),
      ]);
      const lastPage = Math.ceil(total / limit);

      return {
        data,
        meta: {
          total,
          lastPage,
          currentPage: page,
          limit,
          prev: page > 1 ? page - 1 : null,
          next: page < lastPage ? page + 1 : null,
        },
      };
    };
  }
}
