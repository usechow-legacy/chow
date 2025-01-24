import {
  createParamDecorator,
  ExecutionContext,
  UnprocessableEntityException,
} from '@nestjs/common';
import * as qs from 'qs';
import {
  Filters,
  Pagination,
  Populates,
  Sorts,
} from 'src/content/types/content.types';
import {ParsedQs} from "qs";

export const ContentQueryDecorator = createParamDecorator(
  (data: string | null, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest();
    const params = qs.parse(req.query);

    const {sorts, populates, filters} = Object.keys(params).reduce(
      (acc, key) => {
        if (key !== 'page' && key !== 'limit') {
          const {sorting, populates, filters} = buildOtherParameters(
            key,
            params[key] as unknown as string | ParsedQs | string[] | ParsedQs[],
          );

          acc['sorts'] = [...acc['sorts'], ...sorting];
          acc['populates'] = [...acc['populates'], ...populates];
          acc['filters'] = [...acc['filters'], ...filters];
        }

        return acc;
      },
      {sorts: [], populates: [], filters: []},
    );

    const page = Number.parseInt(params.page as string);
    const limit = Number.parseInt(params.limit as string);

    if ((!isNaN(page) && page < 0) || (!isNaN(limit) && limit < 1)) {
      throw new UnprocessableEntityException({
        message: 'Invalid pagination parameters',
        input: {params},
        response: [
          (!isNaN(page) && page < 0 && 'page must be >= 0') ||
          (!isNaN(limit) && limit < 1 && 'limit must be >= 1'),
        ],
      });
    }
    if (limit > 50) {
      throw new UnprocessableEntityException({
        message: 'Limit must be less than or equal to 50',
        input: {limit},
        response: ['limit must be <= 50'],
      });
    }

    return {
      pagination: {page: page || 0, limit: limit || 20} as Pagination,
      sorts: sorts as Sorts,
      populates: populates as Populates,
      filters: filters as Filters,
    };
  },
);

const buildOtherParameters = (
  key: string,
  params: string | qs.ParsedQs | string[] | qs.ParsedQs[],
) => {
  const {sorting, populates, filters} = Object.keys(params).reduce(
    (acc, filterKey) => {
      if (filterKey === 'sort') {
        if (
          params[filterKey]?.toLowerCase() !== 'asc' &&
          params[filterKey]?.toLowerCase() !== 'desc'
        ) {
          throw new UnprocessableEntityException({
            message: 'Invalid sorting order',
            input: {
              params: {
                [filterKey]: params[filterKey],
              },
            },
            response: ["sorting order can only be 'asc' or 'desc'"],
          });
        }

        acc.sorting = [
          ...acc.sorting,
          {field: key, order: params[filterKey]},
        ];
      } else if (filterKey === 'po') {
        if (
          params[filterKey]?.toLowerCase() !== 'true' &&
          params[filterKey]?.toLowerCase() !== 'false'
        ) {
          throw new UnprocessableEntityException({
            message: 'Invalid populate value',
            input: {
              params: {
                [filterKey]: params[filterKey],
              },
            },
            response: ["populate filter can only be 'true' or 'false'"],
          });
        }

        acc.populates = [
          ...acc.populates,
          {field: key, value: params[filterKey] === 'true' ? true : false},
        ];
      } else {
        acc.filters = [
          ...acc.filters,
          {field: key, filter: filterKey, value: params[filterKey]},
        ];
      }

      return acc;
    },
    {sorting: [], populates: [], filters: []},
  );

  return {sorting, populates, filters};
};
