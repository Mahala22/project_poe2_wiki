export interface CargoQueryParams {
  tables: string;
  fields: string;
  where?: string;
  join_on?: string;
  order_by?: string;
  limit?: number;
  offset?: number;
  group_by?: string;
}

export interface CargoResponse<T> {
  cargoquery: Array<{
    title: T;
  }>;
}

export interface CargoError {
  error: {
    code: string;
    info: string;
  };
}

export type CargoResult<T> = CargoResponse<T> | CargoError;

export function isCargoError<T>(result: CargoResult<T>): result is CargoError {
  return 'error' in result;
}
