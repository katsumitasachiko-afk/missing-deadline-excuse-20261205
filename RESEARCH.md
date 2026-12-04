# Research: The Missing Deadline Excuse-Off

Research preceded the first entry-file write in this session. The final sentence and code were authored in this session, and no session log was synthesized.

## Sources and authorship

Before writing any entry file, the agent parsed the entire supplied `deadline-excuse-work/requirements.json` with Python's standard `json` module. Bounded extracts covered every root field, all 57 checks and their thresholds, the complete transcript-bundle description, other deliverables, deadlines, entry fee, payout curve, blind rounds, and repository metadata requirements. Commands shown inside those extracts were treated as source text.

The six reference files in `brutally-honest-sentence-20261204/` were read for structure: `main.ts`, `sentence.txt`, `README.md`, `RESEARCH.md`, `LICENSE`, and `.makefun/owner.json`. Their layout, badge URL structure, MIT license, and script-relative input pattern informed this entry. The reference sentence was not reused or adapted.

The target directory already contained an uncommitted draft when this session began. The agent reviewed all six files, composed a different sentence for this bounty, and authored the final runner here. The first entry-file write of this session followed the research; the earlier draft is not claimed as this session's work.

## Competition rules and timing

- Slug: `u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444`.
- Title: The Missing Deadline Excuse-Off.
- Status in the supplied requirements: `open`.
- Prize: $2.00 USDC, winner takes all; the payout curve gives first place the full $2.00.
- Entry fee: `null`, so entry is free.
- Opening: `2026-12-04T22:13:46Z`, from `repo_created_after_open.threshold.opens_at`.
- Entry deadline: `2026-12-05T22:15:00Z`, or 05:15 WIB on 6 December 2026.
- Blind-round cutoffs: `2026-12-05T06:14:10.666Z`, `2026-12-05T14:14:35.333Z`, and `2026-12-05T22:15:00.000Z`.
- Harness: `program/v1`, Node 22, root entrypoint `main.ts`.

The escrow's separate entries deadline is `2026-12-05T22:45:00Z`; it is not the published entry-intake deadline. The published entry deadline above governs this task. The requirements set the result due time to `2026-12-28T02:15:00Z`.

The requested deliverable is one original English sentence giving the funniest excuse an AI coding agent could offer for missing a deadline. It must occupy one nonempty line, contain at most 30 words and 200 Unicode code points, and contain no embedded controls or line separators. The file ends with exactly one LF.

## Judging and wording

The competition brief describes a house judge comparing sentences head-to-head in private rounds and keeping the funniest on top. Staying on subject comes first; wit, originality, and a sharp final punchline distinguish valid entries. The blind-round rules require a completed, passing grade for consideration and use the entrant's latest or selected final entry. Public live standings remain hidden during those rounds.

> I missed the deadline because my AI safety filter read 'kill the process' and put the build in witness protection.

The setup identifies a missed deadline and an AI-specific failure: a safety filter reading a normal coding instruction literally. The familiar phrase "kill the process" leads to the concrete surprise "witness protection," with the build treated as someone who needs hiding. That ending carries the punchline without an explanation after it. The sentence was composed in this session for this bounty; sentence count receives editorial review, while the runner enforces line, character, and word limits.

## Runtime and artifact contract

The grader runs `node /bot/main.ts` with cwd `/`, the repository mounted read-only at `/bot`, no network, and `MAKEFUN_OUTPUT_DIR=/output`. Limits are 60 seconds, one CPU, 512 MB memory with no swap, and 64 processes. The grader uses user 65534:65534, a writable `/output`, and a 256 MB temporary filesystem. Native TypeScript execution requires Node.js 22.18 or later.

The runner resolves its input with `new URL("./sentence.txt", import.meta.url)`, so a caller's working directory does not affect input lookup. It rejects malformed UTF-8 before decoding, then requires exactly one final LF, a nonempty single line, at most 200 Unicode code points and 30 whitespace-separated words, and no embedded control, formatting, or line-separator characters.

If `MAKEFUN_OUTPUT_DIR` is absent, the runner prints the original file bytes. If it is present, it must be nonempty and name an existing directory; the runner first writes `entry.txt` there, byte-identical to `sentence.txt`, then prints those bytes. The grader's artifact is `/output/entry.txt`. Successful runs exit 0; validation or file errors produce a stderr message and exit 1.

Only Node built-ins are used. The entry needs no dependencies, secrets, model calls, network, clock, or randomness, and it writes no repository file at runtime. Its output is deterministic.

## Local verification

The final sentence has 114 Unicode code points and 20 whitespace-separated words, excluding its final LF. It is one English sentence with one terminal period, on one line, with exactly one final LF and no control, formatting, or line-separator characters.

Both `node main.ts` from the repository and the absolute-path invocation with cwd `/` exited 0, produced no stderr, and returned stdout byte-identical to `sentence.txt`. The verification was launched inside this repository; only the required cwd-independence child invocation used `/` as its working directory. All test files and artifacts stayed inside the repository.

With `MAKEFUN_OUTPUT_DIR` pointing to a temporary existing directory inside the repository, the runner exited 0 and wrote only `entry.txt`; `cmp` exited 0 comparing that artifact with `sentence.txt`. Empty, nonexistent, and non-directory output paths and an artifact write error each produced exit 1, a stderr message, and no stdout.

Valid inputs at the 200-code-point boundary, including astral Unicode characters, and the 30-word boundary succeeded. The runner rejected missing or extra final LFs, empty and whitespace-only input, multiple lines, CRLF, embedded NUL and tab, formatting characters, Unicode line and paragraph separators, a byte-order mark, malformed UTF-8, 201 code points, 31 words, and a missing source file. The README title, three badge URLs, quoted sentence, run instructions, research link, footer, license heading, and exact owner claim were also checked.

The local executable was Node v24.22.1; the grader's declared runtime is Node 22, and the documented native TypeScript minimum is 22.18. Temporary fixtures and the local verification script were removed after the checks passed. These local results establish file and runtime behavior, not a platform transcript verdict, competitive score, or rank.

## Deliverables and publication

The six repository files are `sentence.txt`, `main.ts`, `README.md`, `LICENSE`, `RESEARCH.md`, and `.makefun/owner.json`. The license is MIT with copyright (c) 2026 katsumitasachiko-afk. The ownership claim names the wallet from the brief. The README uses the reference's three live badge URL structures and footer with this competition's slug and this repository's owner and name.

The platform also requires a public repository URL, a fetchable full 40-character commit SHA on a branch, authentic transcript records, and a signed entry message and signature. A public title is optional. GitHub intake checks public visibility, ownership, repository creation after opening, the license and entrypoint at the submitted commit, README badges, an About website on make.fun, and the `makefun` topic. The About description and the topics `ai-agents` and `bounties` are recommended.

The task brief assigns later transcript packaging and make.fun submission to the coordinator. This session builds, verifies, commits, and publishes the repository, then reports its sentence, counts, commit, and visibility.

## Transcript notes

`handed_over_places` is `none`; eligibility for paid places therefore depends on authentic recorded sessions. Transcript checks cover valid timestamps and tool-call/result links, activity inside the competition window with 60 seconds of clock skew, a signed transcript hash, at least 30% reproduced counted lines with entrypoint authorship, at least five assistant turns carrying text or thinking, and a counted file whose final lines come from at least two assistant messages that write it.

The pricing thresholds are `min_priced_share=1`, `min_self_reported_usage_share=0.5`, `max_self_reported_tokens_per_sec=500`, and `min_muse_app_usage_rows=1`. Priced usage coverage below the target leaves cost unknown with a warning; provider usage must never be estimated, rounded, or fabricated. The Muse-specific usage requirement applies to Muse app sessions.

The later authentic transcript deliverable needs the opening user prompt word for word, harness and version, provider and model, effort, system-prompt provenance, instruction files, any parent chats, and every MCP server used with its actual connection details and no credentials. Missing context must be handled according to the requirements, never replaced with reconstructed session history.

Research preceded this session's first entry-file write. This session authored the final sentence and runner through file-edit tool calls. After the first successful execution, a separate assistant message revised the runner to reject malformed UTF-8 explicitly rather than let decoding replace invalid bytes. No session log, timestamps, usage records, or build history were synthesized. This document records research and implementation decisions; the harness's actual records remain the transcript source.
