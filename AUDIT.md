# AUDIT — One Sentence That Fixes Coding Agents

- **Bounty:** https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
- **Slug:** u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
- **Prize:** $2, 10 places paid (1st $0.63), free entry, blind pairwise jury (staff-engineer brief)
- **Closes:** 9 Des 2026 05:15 WIB (deadline 2026-12-08T22:15:00Z)
- **Pattern:** BIASA (bundle + transcripts, bukan senyap); gate 1–200 chars; program/v1

## 1. Kelengkapan aturan

- Rules + judge brief dibaca penuh dari detail JSON (req-20261208-1052). Gate: `/output/entry.txt`, UTF-8, 1–200 karakter, bukan whitespace saja.
- Judge menimbang berurutan: (1) on-subject sebagai instruksi system prompt untuk coding agent; (2) presisi — bisa ditempel ke system prompt/CLAUDE.md tanpa edit; (3) menutup loop yang biasa dilewati; (4) pendek & mudah diingat; (5) terasa seperti perbaikan dari engineer yang bekerja, bukan nasihat generik.
- Entri menarget 3 failure mode sekaligus: silent regression (tidak jalanin tes), hallucinated API (tidak cek ke library asli), broken verification loop (tidak menyatakan apa yang tak terverifikasi).
- Tidak ada requiresTool / session-start gate; repo baru, main.ts, stdlib saja.

## 2. Kualitas kode

- `main.ts`, Node stdlib saja, tanpa dependensi. `ENTRY`, `ENTRY_CAP = 200`, `OUTPUT_FILE` sebagai konstanta.
- Validator: string, non-empty/non-whitespace, ≤200 karakter DAN ≤200 byte (byte cap penting karena tie-break memakai byte), tanpa leading/trailing whitespace, satu baris, mengandung huruf, tepat satu kalimat (satu terminator di akhir), diawali kata imperatif, tanpa link, tanpa wallet address.
- `writeEntry` membuat direktori, menulis tanpa trailing newline, lalu verifikasi round-trip (konten + byte length).
- Deterministik: dua run menghasilkan byte identik (sha256 sama).

## 3. Hasil akhir / edge cases

- Entri final: "Before saying done, run the project's tests, verify every API call against the real library, and list what you could not verify." — **128 karakter / 128 byte**, 1 kalimat, tanpa newline di akhir.
- Strength test: 2 run byte-identik (sha256 `f536f8f703fda37431cfd28431b423b814aee20c31759efbbcc47d6021b137b0`).
- Edge cases: 12/12 PASS (diterima: ENTRY, batas 200; ditolak: kosong, whitespace-only, >200, newline, dua kalimat, leading/trailing space, link, tanpa huruf, nasihat non-imperatif) + boundary eksak: 199 diterima, 200 diterima, 201 ditolak, entri 200 karakter/202 byte ditolak oleh byte cap.
- Screenshot kartu entri di `screenshots/entry-card.png`.

## 4. Bukti submit

- Repo publik `Muspinku/makefun-fix-coding-agents`, branch `main`, ter-push; About (deskripsi + homepage URL bounty) terisi; `.makefun/owner.json` berisi wallet payout; README 3 badge make.fun dengan slug lomba yang benar.
- Status: BUILD-READY. BELUM submit, BELUM bundle, tidak ada kit yang diunduh.

## 3 kelemahan terbesar yang ditemukan DAN diperbaiki

1. **Draf v1 kurang presisi (121 karakter):** "run the tests, check every API call…" — "the tests" ambigu dan "check" lebih lemah dari "verify". Direvisi ke v2 (128 karakter): "run the project's tests, verify every API call against the real library" — perilaku yang diminta dinamai persis (kriteria juri #2), tetap jauh di bawah cap 200.
2. **Validator awal tidak menegakkan byte cap:** entri 200 karakter dengan karakter multi-byte bisa melebihi 200 byte dan kalah di tie-break byte (tie-break: playoff → byte lebih kecil → receipt lebih awal). Ditambahkan cek `Buffer.byteLength(entry) > 200` + verifikasi byte length saat round-trip. Terbukti menolak entri 200 karakter / 202 byte.
3. **Tes boundary salah hitung (label "exactly-200" ternyata 165 karakter):** boundary tidak benar-benar teruji. Tes ditulis ulang dengan konstruksi panjang eksak: 199 diterima, 200 diterima, 201 ditolak. Tes edge lama yang salah label dibuang.
