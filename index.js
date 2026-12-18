'use strict';
const { validateAddress } = require('./validator');

function createCryptoAddressSchema(z, chain) {
  return z.string().trim().refine(
    (val) => validateAddress(chain, val).valid,
    { message: `Invalid ${chain} address format` }
  );
}

function createSwapDestinationSchema(z) {
  return z.object({
    chain: z.string().min(1),
    address: z.string().min(1),
    memo: z.string().optional(),
  }).refine(
    (data) => validateAddress(data.chain, data.address, data.memo).valid,
    { message: 'Invalid destination address for selected chain' }
  );
}

module.exports = { createCryptoAddressSchema, createSwapDestinationSchema, validateAddress };
