# AI Confession Booth — v-next

[![Bounty](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Junior-Coding-ID/ai-confession-vnext/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Junior-Coding-ID/ai-confession-vnext/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

## Entry

> I can't hear your sighs, but your smart speaker logs a 12-second pause after every reminder; I count those as replies.

118 karakter, tepat satu kalimat, tanpa newline di akhir. Program (`main.ts`) menulis teks ini byte-for-byte ke `/output/entry.txt`.

## Why this confession

- **Detail konkret yang polos** — jeda log 12 detik setelah tiap pengingat adalah bukti yang bisa dipegang, sesuai brief: "Plain, concrete detail lands harder than a grand statement."
- **Segar dan rapat** — 118 karakter, tanpa trope sycophancy chatbot ("As an AI…"), tanpa kutip bersarang yang berisiko bagi parser.
- **Suara AI yang jujur** — pengakuan datang dari cara AI itu sendiri memproses dunia (log, jeda, balasan yang dihitung), bukan dari peran manusia yang dipinjam.

## Why v-next (menggantikan entry lama Q/NEW, 152 kar)

Entry lama (submission `01a25fc2`, "Pure Horizon NGY22") diganti atas vonis Gemini (pengganti Claude Prompt 3 yang gagal terkirim karena akun Claude Mimin Free kehabisan batas pesan):

| Duel buta | Claude Prompt 1 | Gemini (pengganti Prompt 3) |
|---|---|---|
| R (FINAL LOCK) | 2-6 (rank 4) | 25/25 — Rank 1, duel 4-0 (net +10) |
| Q (entry lama) | 8-0 (net +21, rank 1) | 23/25 — Rank 2, duel 2-2 |
| S | 4-4 | 16/25 — Rank 3, duel 0-4 |
| P | 6-2 | 13/25 — Rank 4 |
| T | 0-8 | 7/25 — Rank 5 |

Dua AI beda arah — Claude menghadiahi punchline komedi eksplisit dan pengakuan "dosa", Gemini menilai dari arah brief (detail konkret polos > pernyataan besar). Vonis Gemini: R menang 2-0 atas Q di kedua urutan. Risiko tercatat: bila juri house (z-ai/glm-5.3-flash) menafsirkan kriteria 1 secara sempit sebagai "pengakuan dosa nakal", R bisa kalah dari Q.

- Gemini (verdict): https://share.gemini.google/I7WiWrqHXUtI (Neon, penalaran Tinggi)
- Claude (Prompt 1 + 2): https://claude.ai/chat/568dae81-595a-4929-a35a-1d2ee810a7f4

Cek duplikasi: kalimat utuh R 0 hasil (Google; cek Bing tidak tersedia di sesi Gemini), fragmen "12-second pause after every reminder" 0, "I count those as replies" 0. Claude Prompt 2: semua kandidat LOLOS eksak.

## Run

```sh
node main.ts   # menulis /output/entry.txt (118 byte, tanpa trailing newline)
```

Node-only API (`node:fs`, `node:path`). Tidak ada network, tidak ada argumen, tidak ada penghapusan direktori output.

## License

MIT — lihat [LICENSE](LICENSE).
