```bash
cat > /workspaces/codespaces-blank/soundchain/README.md << 'EOF'
<div align="center">
  <img src="app/public/soundchain-wordmark.svg" alt="SoundChain" height="60" />
  
  <br />
  <br />

  **Decentralized music collaboration on Solana.**  
  Composers post challenges. Producers compete. Royalties split automatically on-chain.

  <br />

  ![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=flat&logo=solana)
  ![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)
  ![Anchor](https://img.shields.io/badge/Anchor-0.30.1-663399?style=flat)
  ![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ECF8E?style=flat&logo=supabase)

</div>

---

## What is SoundChain?

SoundChain is a trustless music collaboration protocol built on Solana. It solves a **$20B+ problem** — producers and composers have no way to collaborate without middlemen, contracts, or trust.

Labels take 80% of royalties. Payments are delayed by months. Disputes are endless.

SoundChain removes all of that. Smart contracts handle the money. IPFS handles the storage. Solana handles the truth.

---

## How it works

```
Composer posts challenge → SOL bounty locked → Producers compete
→ Composer selects winner → Royalties split automatically on-chain
→ 70% Producer · 20% Platform · 10% Composer
```

1. **Composer** posts a challenge — uploads their track idea, sets a SOL bounty
2. **Producers** browse THE VAULT and submit their remixes — stored permanently on IPFS
3. **Composer** listens, selects a winner — Phantom opens, transaction fires
4. **Royalties split automatically** — no middlemen, no disputes, no trust required

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, TypeScript, React 19 |
| Blockchain | Solana, Anchor 0.30.1 |
| Wallet | Phantom Wallet Adapter |
| Database | Supabase (Postgres + RLS) |
| Storage | Pinata IPFS |
| AI Assets | Higgsfield AI |
| Deployment | Vercel |

---

## Smart Contract

**Program ID:** `Bnuq1snxvTd8oMVx1Spf588QoPUJmGxME5yYURawssmu`  
**Network:** Solana Devnet  
**Framework:** Anchor 0.30.1

---

## Getting Started

### Prerequisites
- Node.js 18+
- Phantom Wallet browser extension
- Solana CLI
- Anchor CLI

### Installation

```bash
git clone https://github.com/gitshiven/soundchain
cd soundchain/app
npm install
```

### Environment Variables

Create `.env.local` in the `app` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build smart contract

```bash
cd programs/soundchain
anchor build
anchor deploy --provider.cluster devnet
```

---

## Features

- ✅ Post challenges with SOL bounties
- ✅ Submit remixes stored permanently on IPFS
- ✅ Real on-chain transactions — verifiable on Solana Explorer
- ✅ Automatic 70/20/10 royalty splits
- ✅ Role-based composer and producer flows
- ✅ Activity tracking — wins, submissions, challenges posted
- ✅ Cinematic UI with AI-generated assets

---

## Project Structure

```
soundchain/
├── programs/
│   └── soundchain/
│       └── src/lib.rs          ← Anchor smart contract
├── app/
│   ├── app/
│   │   ├── page.tsx            ← Landing page + intro gate
│   │   ├── browse/             ← THE VAULT
│   │   ├── post-challenge/     ← Post a challenge
│   │   ├── challenge/[id]/     ← Submit version
│   │   ├── manage/[id]/        ← Select winner
│   │   ├── winner/[id]/        ← Winner celebration
│   │   └── my-submissions/     ← Producer results
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── ipfs.ts
│   └── public/                 ← Images and videos
└── Anchor.toml
```

---

## Royalty Split

| Recipient | Share |
|---|---|
| 🎵 Producer (winner) | 70% |
| 🔗 Platform | 20% |
| 🎹 Composer | 10% |

---

## Built For

**Colosseum Frontier Hackathon 2026**  
Solo build · 4 weeks · Shipped to production

---

<div align="center">
  <sub>Built on Solana</sub>
</div>
EOF
```
```

🔥
