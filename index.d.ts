import type { z } from 'zod';
export interface ValidationResult { chain: string; valid: boolean; requiresMemo: boolean; reason?: string; }
export declare function createCryptoAddressSchema(zod: typeof z, chain: string): z.ZodType<string>;
export declare function createSwapDestinationSchema(zod: typeof z): z.ZodType<{ chain: string; address: string; memo?: string }>;
export declare function validateAddress(chain: string, address: string, memo?: string): ValidationResult;
