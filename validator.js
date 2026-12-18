'use strict';

const PATTERNS = {
  evm: /^0x[0-9a-fA-F]{40}$/,
  btcLegacy: /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/,
  btcBech32: /^bc1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{25,87}$/,
  sol: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
  trx: /^T[1-9A-HJ-NP-Za-km-z]{33}$/,
  xrp: /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/,
  xlm: /^G[A-Z2-7]{55}$/,
  ton: /^(EQ|UQ)[A-Za-z0-9_-]{46}$/,
};

const EVM_CHAINS = new Set(['eth', 'ethereum', 'bsc', 'polygon', 'arbitrum', 'optimism', 'base', 'avax', 'mantle']);

function validateAddress(chain, address, memo) {
  const c = String(chain || '').trim().toLowerCase();
  const a = String(address || '').trim();
  const m = String(memo || '').trim();

  if (EVM_CHAINS.has(c)) {
    return PATTERNS.evm.test(a)
      ? { chain: c, valid: true, requiresMemo: false }
      : { chain: c, valid: false, requiresMemo: false, reason: 'Expected 0x + 40 hex chars' };
  }
  if (c === 'btc' || c === 'bitcoin') {
    const ok = PATTERNS.btcLegacy.test(a) || PATTERNS.btcBech32.test(a.toLowerCase());
    return ok
      ? { chain: c, valid: true, requiresMemo: false }
      : { chain: c, valid: false, requiresMemo: false, reason: 'Expected Bitcoin Base58 or bc1 Bech32 address' };
  }
  if (c === 'sol' || c === 'solana') {
    return PATTERNS.sol.test(a)
      ? { chain: c, valid: true, requiresMemo: false }
      : { chain: c, valid: false, requiresMemo: false, reason: 'Expected Solana Base58 address' };
  }
  if (c === 'trx' || c === 'tron') {
    return PATTERNS.trx.test(a)
      ? { chain: c, valid: true, requiresMemo: false }
      : { chain: c, valid: false, requiresMemo: false, reason: 'Expected Tron T-address (34 chars)' };
  }
  if (c === 'xrp' || c === 'ripple') {
    return PATTERNS.xrp.test(a)
      ? { chain: c, valid: true, requiresMemo: true, reason: m ? undefined : 'Destination tag recommended for exchange deposits' }
      : { chain: c, valid: false, requiresMemo: true, reason: 'Expected XRP r-address' };
  }
  if (c === 'xlm' || c === 'stellar') {
    return PATTERNS.xlm.test(a)
      ? { chain: c, valid: true, requiresMemo: true, reason: m ? undefined : 'Memo required for exchange/custodial deposits' }
      : { chain: c, valid: false, requiresMemo: true, reason: 'Expected Stellar G-address (56 chars)' };
  }
  if (c === 'ton') {
    return PATTERNS.ton.test(a)
      ? { chain: c, valid: true, requiresMemo: true, reason: m ? undefined : 'Memo/comment may be required by exchanges' }
      : { chain: c, valid: false, requiresMemo: true, reason: 'Expected TON EQ/UQ address (48 chars)' };
  }
  return { chain: c, valid: false, requiresMemo: false, reason: 'Unsupported chain' };
}

module.exports = { validateAddress, PATTERNS };
