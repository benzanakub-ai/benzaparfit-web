import { supabase, isSupabaseConfigured } from './supabaseClient';
import { 
  MOCK_TRANSFORMATIONS, 
  MOCK_PRODUCTS, 
  MOCK_RESOURCES,
  Transformation,
  Product,
  Resource 
} from './mockData';

export async function getTransformations(): Promise<Transformation[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return MOCK_TRANSFORMATIONS;
  }

  try {
    const { data, error } = await supabase
      .from('transformations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return MOCK_TRANSFORMATIONS;
    }

    return data as Transformation[];
  } catch (err) {
    console.warn('Error fetching transformations from Supabase, using mock data:', err);
    return MOCK_TRANSFORMATIONS;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return MOCK_PRODUCTS;
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return MOCK_PRODUCTS;
    }

    return data as Product[];
  } catch (err) {
    console.warn('Error fetching products from Supabase, using mock data:', err);
    return MOCK_PRODUCTS;
  }
}

export async function getResources(): Promise<Resource[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return MOCK_RESOURCES;
  }

  try {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('download_count', { ascending: false });

    if (error || !data || data.length === 0) {
      return MOCK_RESOURCES;
    }

    return data as Resource[];
  } catch (err) {
    console.warn('Error fetching resources from Supabase, using mock data:', err);
    return MOCK_RESOURCES;
  }
}

export async function incrementDownloadCount(resourceId: string): Promise<number> {
  // If using mock data, simulate bump
  const resource = MOCK_RESOURCES.find(r => r.id === resourceId);
  if (resource) {
    resource.download_count += 1;
  }

  if (!isSupabaseConfigured() || !supabase) {
    return resource?.download_count || 1;
  }

  try {
    const { data, error } = await supabase.rpc('increment_resource_downloads', { resource_id: resourceId });
    if (!error && data) {
      return data as number;
    }
  } catch (e) {
    console.warn('Could not increment downloads in Supabase:', e);
  }

  return (resource?.download_count || 1);
}
