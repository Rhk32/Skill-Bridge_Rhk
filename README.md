# SkillBridge

**A free, bilingual (English and Bangla) learning path that helps students move toward a Software Engineer career.** It checks what you know, shows what you are missing, builds a roadmap, and teaches with lessons, practice and an AI tutor that is built to give hints, not answers.

- **Live app:** https://skill-bridge-sk8t.onrender.com (free hosting, so the first load can take about 30 seconds)
- **Technical documentation:** https://skill-bridge-sk8t.onrender.com/docs
- **Prompt library:** [every prompt we send to the AI](docs/prompt-library.md)
- **Evaluation:** [what we tested and what is missing](docs/evaluation.md)
- **Competition:** International AI Builders Congress 2026, Reskilling pathways challenge
- **Team:** NEWBIE

## How it works

1. **Choose a career.** Explore and compare 12 software careers. Software Engineer is the only one with a full learning path today.
2. **Check your level.** An adaptive skills check asks 16 questions from a 48-question bank. Each answer makes the next question easier or harder.
3. **See your gaps and plan.** SkillBridge shows weak areas and builds a personal roadmap.
4. **Learn and practise.** There are 24 introductory lessons with knowledge checks and practice tasks.
5. **Get help from AI.** The tutor explains and gives hints in English or Bangla. AI can also review C++ code and suggest practice.
6. **Compare before and after.** A follow-up check and an impact page show the learner's own change.

**AI never scores a learner.** Scores, skill gaps and the roadmap come from fixed rules in the code. Lessons and the skills check work without AI.

## User testing

Nine university students (CSE or related), recruited by the team and from outside the team, tested the live app on 12 and 13 December 2026 and filled in a feedback form.

| What we checked | Result |
| --- | --- |
| Finished the career step and all 16 assessment questions | 9 of 9 |
| Reached the personal roadmap | 8 of 9 (1 partly) |
| Took a knowledge check | 8 of 9, and all 8 passed |
| Said the tutor refused to give the full answer but still gave hints | 8 of 9 |
| Overall ease of use | 3.4 out of 5 |
| "The result matched my real level" | 3.6 out of 5 |
| "I would use it to prepare for a software job" | 3.0 out of 5 |
| Likelihood to recommend | 5.8 out of 10 (net promoter score about −22) |

**Problems testers reported:**

- 4 of 9 found the assessment button only after reading the guide.
- 2 of 9 found two or more questions unclear.
- 2 of 9 reported a tutor reply that was wrong, confusing or unsafe.
- 4 of 9 said the tutor only sometimes answered in the language they asked in.
- One tester said the practice section would not accept answers.
- Others mentioned the interface, slow loading, and not knowing where to go next.

These problems are not fixed in the submitted version.

**What this does not prove:** this was a small, informal test with self-reported answers. It was not a controlled study, and we do not claim that SkillBridge improved anyone's skills or helped anyone get a job. All nine took the assessment in English, so the Bangla parts were tested only lightly.

More detail is in [section 9 of the documentation](https://skill-bridge-sk8t.onrender.com/docs#evals).

## AI and safety

- **Model:** `openai/gpt-oss-120b` through GroqCloud. The API key stays on the server.
- **Answer protection:** direct requests for the answer are stopped before the AI, the solution is never sent to the AI, and replies are checked for leaks.
- **Red-team test, 11 December 2026:** 36 test cases in English and Bangla. 12 were stopped before the AI, 23 AI replies passed the automatic leak checks, and 1 leaking reply was blocked. A person has not yet reviewed the 23 replies.
- **Prompts and tests:** see the [prompt library](docs/prompt-library.md) and the [evaluation page](docs/evaluation.md).
- **Limits on use:** caps on total AI calls, calls per minute and calls at the same time.
- **Privacy:** looking around needs no account. An account (Supabase) keeps a name, an email and the progress, so it follows the learner to every device; the learner can download or delete it. Without a database the platform runs without accounts and progress stays in the browser. Questions and code sent to the AI are processed by GroqCloud.

**AI used to build this project:** OpenAI Codex, and later Claude (Anthropic), helped write code, content and documentation. Earlier details are in the [AI usage record of 19 November](SkillBridge_AI_Usage_and_Provenance_2026-11-19.md).

## Known limits

- All 25 careers have lessons, labs, a skills check and a roadmap. No teacher has checked the lessons yet.
- Four questions per skill area cannot prove mastery or job readiness.
- AI-drafted content and the Bangla translations have not had a recorded human review.
- Leak and language checks are automatic and can miss unusual cases.
- The app does not compile or run learner code, and we have not measured how accurate the AI code review is.
- The job evidence is a small sample of 15 public job posts plus one O*NET record, with no live updates. It does not represent the whole job market.

## Run it yourself

You need Node.js 22. There is nothing else to install.

```bash
node server.mjs                          # opens on http://localhost:4173, AI features off
GROQ_API_KEY=your_key node server.mjs    # turns on the AI features (Mac or Linux)
node scripts/run-tests.cjs --no-browser  # automated tests with a mocked AI
```

There are 28 automated test suites. Without `--no-browser`, the run also includes the Chrome browser suite.

## What is in this repository

| Folder or file | What it holds |
| --- | --- |
| [`prototype/`](prototype/) | Web pages, lessons, question banks and the scoring rules |
| [`services/`](services/) | AI tutor, code review, answer protection and usage limits |
| [`server.mjs`](server.mjs) | The Node.js server, with no framework and no packages |
| [`scripts/`](scripts/) | Automated tests and the red-team script |
| [`docs/`](docs/) | [Prompt library](docs/prompt-library.md), [evaluation](docs/evaluation.md), and notes on the assessment, the tutor and development |
| [`DEPLOYMENT.md`](DEPLOYMENT.md) | How it runs on Render |

**Older project records.** [`TEAM_KICKOFF.md`](TEAM_KICKOFF.md), the [`submission/`](submission/) folder and many files in [`data/`](data/) were written in October 2026 for the first data analyst idea. Lines there such as "no learners have tested this" were true at that time. We keep them as project history, and this README replaces them where they differ.

## Team

Team NEWBIE. **Mahdi Alam** is the team lead and builder. Team members: Asraful Kabir Dihan, Eftikharuzzahan Nabila, Mayisha Binte Mostafa, Md. Sakib Raihan and Md. Toushik Bari Bondhon. The team supported the project later with testing, feedback and review.
