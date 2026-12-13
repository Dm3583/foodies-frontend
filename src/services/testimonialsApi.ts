import apiClient from './httpClient';
import type { Testimonial } from '../types/testimonial';

export async function fetchTestimonials(
  signal?: AbortSignal,
): Promise<Testimonial[]> {
  const { data } = await apiClient.get<unknown>('/testimonials', { signal });

  if (!Array.isArray(data)) {
    throw new Error('Unexpected response from GET /testimonials');
  }

  return data as Testimonial[];
}
