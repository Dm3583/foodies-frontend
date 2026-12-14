import apiClient from './httpClient';
import type { Area } from '../types/area';

export async function fetchAreas(): Promise<Area[]> {
  const { data } = await apiClient.get<Area[] | { data: Area[] }>('/areas');

  return Array.isArray(data) ? data : data.data;
}
