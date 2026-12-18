# zod-veerswap-address-validator

Zero-dependency **Zod 4** schema helpers for validating multi-chain cryptocurrency addresses and memo/destination-tag requirements.

Built as an open-source companion to [VeerSwap](https://veerswap.com/) (non-custodial cross-chain swaps across 70+ chains and 300+ assets with no wallet connection or token approvals). See the [VeerSwap Wrong-Network & Memo Guide](https://veerswap.com/guides/wrong-network).

## Install

```bash
npm install zod-veerswap-address-validator zod
```

## Usage

```ts
import { z } from 'zod';
import { createCryptoAddressSchema, createSwapDestinationSchema } from 'zod-veerswap-address-validator';

const btcAddress = createCryptoAddressSchema(z, 'btc');
const destSchema = createSwapDestinationSchema(z);
```
