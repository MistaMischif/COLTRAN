# COLTRAN wallet NFT edition 0.3.0

Made by [COLTRAN Studios](https://coltranstudios.com). Contact: jz.the.artist@gmail.com.

## Use it

Convert a PNG, choose **Create NFT**, confirm publication rights and recovery storage, then **Connect wallet & review fee**. Choose **Create NFT in my wallet** and approve the transaction in your wallet. Your first mint deploys your own collection and creates the NFT together. Subsequent mints reuse your collection on this browser. COLTRAN does not deploy an operator collection, hold keys, or charge a platform mint fee. Users pay their wallet's network fee in ETH on Base. Use a compatible injected browser wallet or wallet browser; QR/WalletConnect pairing is not included.

Ordinary PNG downloads remain local, preserve filenames and work without a wallet. Minting is optional and public. No seed phrase or private key should ever be entered into this site.

## Storage and limits

The contract embeds the exact converted PNG and metadata on-chain. No upload API, account, subscription or external artwork-storage service is required. Total encoded metadata is limited to 60,000 bytes (roughly 33 KB of PNG, less with text). First-mint collection creation has an additional 49,152-byte deployment-data limit; the app checks it before asking for approval. Large PNGs remain downloadable but cannot be minted in this edition. Gas is estimated before submission and capped. The wallet shows the final fee including network data fees. Failed transactions may still cost gas.

## Ownership and publication

The wallet that deploys the collection owns it and its first NFT. Only that collection owner can mint further NFTs or pause new mints. Token ownership does not transfer copyright or grant a commercial licence. Creators must hold the rights to publish and tokenize the content and confirm they are 18 or older. No investment returns or marketplace rendering compatibility are promised. These notices are not a claim of legal review or independent security audit.

Artwork, metadata and wallet addresses become public on-chain records that COLTRAN cannot delete. Do not mint private or sensitive content. The creator contract has no mutable artwork setter, upgrade mechanism or platform withdrawal function. Existing tokens remain transferable through standard ERC-721 tools.

## Privacy and recovery

Conversion stays in browser memory. Minting sends transaction data through the chosen wallet and its network provider, whose own privacy terms apply. No analytics or server-side artwork upload is added. With consent, this browser stores collection addresses and the latest recovery record (wallet address, filename, hashes and receipt). Clearing site data removes local records, not blockchain records. Keep the downloaded receipt.

If submission is uncertain, choose **Check pending NFT** rather than resubmitting. If the wallet submitted but the response was lost, paste its transaction hash from wallet activity. Recovery verifies sender, network, zero transferred value, transaction data, contract runtime, publication terms, mint event and artwork/metadata hashes. Network confirmations are not irreversible finality. Duplicate prevention applies within each collection; it is not a global originality or rights registry.

## Self-host and maintenance

The website files are static and self-hostable. From the source repository run `node nft/public/install-site.mjs PATH_TO_COLTRAN_SITE` to integrate with the existing converter. No operator deployment, server wallet, API key or signing key is required. The shipped configuration selects Base (8453). The client requests a network switch/addition through the user's wallet, with the user controlling approval.

Tests use a private local EVM and a clearly labeled fixture wallet. Never publish nft/.public-test, its wallet script, Ganache or test RPC endpoints. Contract source and pinned dependencies are provided for reproduction. Compile with `node nft/public/compile.mjs --write`; test with `node --test nft/public/*.test.mjs nft/public/test.mjs`. Source licence: LICENSE. Bundled ethers: ETHERS-LICENSE.txt. See THIRD_PARTY_NOTICES.md for other notices. Preserve the official COLTRAN logo and documents in redistributed products.

## Release notes

0.3.0 removes the operator-deployment prerequisite. Users deploy and mint atomically with their own wallets; later mints reuse their collection. Tests verify ownership, unauthorized-mint rejection, exact bytes and Unicode, deployment-data limits, subsequent mints, duplicate prevention and receipt provenance. Automated/browser checks use a local EVM; no real-money mainnet mint or external wallet-extension transaction was performed by the agent.
