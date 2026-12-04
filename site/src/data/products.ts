import type { Product } from '@/lib/types';
import data from './products.json';

// scripts/import-shopier.ts üretir. 2. aşamada Payload'dan gelecek.
export const PRODUCTS = data as Product[];
