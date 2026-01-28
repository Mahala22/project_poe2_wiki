import axios, { AxiosError, type AxiosInstance } from 'axios';
import type { CargoQueryParams, CargoResult } from '@/lib/types/cargo';
import { WIKI_API_URL } from '@/lib/constants/wiki';

const BASE_URL = WIKI_API_URL;
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 500;

export class CargoAPIError extends Error {
  constructor(
    message: string,
    public code?: string,
    public status?: number,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'CargoAPIError';
  }
}

// Create axios instance with default config
const cargoClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Accept': 'application/json',
  },
});

// Response interceptor for error handling
cargoClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      throw new CargoAPIError(
        `HTTP error: ${error.response.status} ${error.response.statusText}`,
        error.response.status.toString(),
        error.response.status,
        error
      );
    } else if (error.request) {
      throw new CargoAPIError(
        'No response received from server',
        'NETWORK_ERROR',
        undefined,
        error
      );
    } else {
      throw new CargoAPIError(
        error.message || 'Request failed',
        'REQUEST_ERROR',
        undefined,
        error
      );
    }
  }
);

function buildCargoParams(params: CargoQueryParams): Record<string, string> {
  const queryParams: Record<string, string> = {
    action: 'cargoquery',
    format: 'json',
    tables: params.tables,
    fields: params.fields,
  };

  if (params.where) {
    queryParams.where = params.where;
  }
  if (params.join_on) {
    queryParams.join_on = params.join_on;
  }
  if (params.order_by) {
    queryParams.order_by = params.order_by;
  }
  if (params.group_by) {
    queryParams.group_by = params.group_by;
  }

  const limit = Math.min(params.limit ?? DEFAULT_LIMIT, MAX_LIMIT);
  queryParams.limit = limit.toString();

  if (params.offset && params.offset > 0) {
    queryParams.offset = params.offset.toString();
  }

  return queryParams;
}

// Convert API response keys from "field name" to "field_name"
function normalizeKeys<T>(obj: Record<string, unknown>): T {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    // Convert spaces to underscores in key names
    const normalizedKey = key.replace(/ /g, '_');
    result[normalizedKey] = value;
  }
  return result as T;
}

export async function cargoQuery<T>(params: CargoQueryParams): Promise<T[]> {
  const queryParams = buildCargoParams(params);

  const response = await cargoClient.get<CargoResult<Record<string, unknown>>>('', {
    params: queryParams,
  });

  const data = response.data;

  if ('error' in data) {
    throw new CargoAPIError(
      data.error.info,
      data.error.code
    );
  }

  // Extract items from the cargoquery wrapper and normalize keys
  return data.cargoquery.map(item => normalizeKeys<T>(item.title));
}

export async function cargoQueryAll<T>(
  params: CargoQueryParams,
  maxResults: number = 1000
): Promise<T[]> {
  const results: T[] = [];
  let offset = 0;
  const limit = Math.min(params.limit ?? MAX_LIMIT, MAX_LIMIT);

  while (results.length < maxResults) {
    const batch = await cargoQuery<T>({
      ...params,
      limit,
      offset,
    });

    results.push(...batch);

    if (batch.length < limit) {
      break; // No more results
    }

    offset += limit;
  }

  return results.slice(0, maxResults);
}

// Export the axios instance for direct use if needed
export { cargoClient };
