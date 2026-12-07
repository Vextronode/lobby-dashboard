# Lobby Dashboard Desa Cibenda

Kiosk website untuk TV lobby Kantor Desa Cibenda (1280×720, read-only) + halaman mobile via QR. Membaca data dari SIGAP, SID, dan CiMart lewat aggregator milik repo ini. Semua teks untuk warga dalam Bahasa Indonesia.

## Dokumen acuan (baca sebelum menulis kode)

| Dokumen | Isi | Status |
|---|---|---|
| `docs/specs/` | Spec per fitur F01–F14: aturan perilaku `R-n`, state, AC `AC-Fxx-n` (salinan tercommit dari `docs/task/specs/`) | **Sumber kebenaran perilaku** |
| `docs/task/tickets/` | Tiket per repo: lokasi kode, kontrak, test teknis, bagian Laporan | Unit kerja |
| `docs/task/tickets/README.md` | Daftar tiket, dependensi, urutan gelombang, templat Laporan | Indeks |
| `docs/CODE_GUIDELINES.md` | Code guidelines + checklist review (§14) (salinan tercommit dari `docs/task/04-code-guidelines.md`) | Wajib diikuti |
| `docs/task/03-struktur-folder.md` | Struktur monorepo dan arah dependensi | Wajib diikuti |
| `docs/task/02-keputusan-final.md` | Keputusan produk `K-A*`, `K-N*` | Rujukan |
| `docs/task/audit/` | Hasil audit read-only sistem inti (bentuk endpoint asli) | Rujukan kontrak upstream |

Prioritas jika ada konflik: keamanan & privasi (guidelines §2) → spec → tiket → guidelines lainnya. Jika dokumen bertentangan dengan kode yang ada, **berhenti dan laporkan**, jangan menebak.

## Aturan keras

- Tidak ada endpoint tulis (POST/PUT/PATCH/DELETE) di lapisan mana pun.
- Tidak ada PII (NIK, KK, nama warga, alamat, tanggal lahir, penghasilan, kontak penjual) di respons, log, atau fixture.
- Jangan pernah menampilkan "Aman"/GREEN saat data tidak tersedia atau tidak dikenal (F01).
- Klien tidak pernah memanggil SIGAP/SID/CiMart langsung; hanya lewat aggregator.
- Logic aturan ada di `packages/core` sebagai fungsi murni; `now` selalu parameter.
- Tampilan visual **ditahan**: styling minimum dan netral sampai ada tiket desain.
- Kerjakan hanya ruang lingkup tiket aktif. Temuan lain ditulis di Laporan.

---

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

## Perintah

```bash
pnpm dev        # mock upstream + aggregator + web
pnpm check      # lint + typecheck + test
pnpm build
pnpm e2e        # Playwright (screenshot per skenario)
```

(Perintah ini dibuat di LOBBY-01. Sebelum LOBBY-01 selesai, repo masih kosong.)

## Alur kerja dengan slash command

- `/next-ticket`: tiket mana yang siap dikerjakan sekarang.
- `/ticket <ID>`: kerjakan satu tiket dari awal sampai Laporan terisi.
- `/verify-ticket <ID>`: cek ulang semua AC tiket + AC spec dengan bukti.
- `/review-ticket <ID>`: review perubahan terhadap guidelines §14 sebelum PR.

Konvensi git (mengikuti `.github/pull_request_template.md`): branch `feature/<ticket-id-lowercase>-<ringkas>` untuk fitur atau `fix/<ringkas>` untuk bug, dibuat dari `dev`, dan PR ditujukan ke `dev` (bukan `main`). Commit memakai Conventional Commits dengan ID tiket, mis. `feat(aggregator): add status policy [LOBBY-02]`.

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read `antislop.md` (core) and then the skill for the task:
- UI / visual: `skills/antislop-ui/SKILL.md`
- Copy & text: `skills/antislop-copywriting/SKILL.md`
- People: `skills/antislop-human/SKILL.md`
- Mobile / responsive: `skills/antislop-layoutmobile/SKILL.md`
- Code comments: `skills/antislop-code/SKILL.md`
Before starting, ask the user when antislop applies: during the work, or after it is done.
<!-- antislop:end -->
