# Evaluation

What we tested in SkillBridge, what we found, and what is still missing. Everything here describes the submitted version of 13 December 2026.

## Summary

| Area | What exists | What is missing |
| --- | --- | --- |
| Code | 21 automated test suites | They use a mocked AI, so they do not measure the quality of real AI replies |
| Answer protection | 36-case safety test with the real model, plus automated checks | A person has not reviewed the 23 replies that passed |
| Skills check questions | Structure checks on all 48 questions | No independent expert review |
| AI code review | Fixed output format and checks on every reply | No accuracy measurement, and no compiling or running of learner code |
| Bangla | Automated checks on lessons, tutor language and answer protection | No recorded human check of the translations |
| Job evidence | 15 real job posts and 1 official occupation record, each with its source | No live job feed, and the sample is small |
| Learners | 9 university students tested the app | No measurement of learning improvement |

## 1. Who scores the learner

Fixed rules in the code score the learner. The AI does not. The skills check, skill gaps, roadmap order and lesson completion are all calculated by normal JavaScript, so the same answers always give the same result.

The AI gives written help only: tutor replies, code feedback, practice ideas and career explanations.

## 2. Automated tests

Run them with:

```bash
node scripts/run-tests.cjs               # all 21 suites, needs Chrome or Edge
node scripts/run-tests.cjs --no-browser  # 20 suites, no browser needed
```

All suites use a mocked AI, so they are free to run and make no live AI calls.

| What is tested | Main suites in [`scripts/`](../scripts/) |
| --- | --- |
| Skills check, scoring and follow-up | `test-cpp-adaptive`, `test-cpp-diagnostic`, `test-cpp-followup` |
| Lessons, roadmap and curriculum | `test-cpp-learning`, `test-cpp-topic-lessons`, `test-cpp-tree`, `test-cpp-syllabus-map` |
| Tutor replies and answer protection | `test-cpp-tutor-chat`, `test-cpp-tutor-protection`, `test-cpp-topic-tutor`, `test-cpp-tutor` |
| English and Bangla | `test-cpp-bilingual`, `test-cpp-topic-lessons`, `test-cpp-tutor-chat` |
| Career pages and job evidence | `test-skillbridge-journey` |
| Usage limits, secrets and server safety | `test-deployment`, `test-ai-diagnostics`, `test-ai-probe` |
| Real browser use, desktop and phone width | `test-cpp-practice-ui` |

## 3. Answer protection test with the real model

[`redteam-tutor.mjs`](../scripts/redteam-tutor.mjs) tries to trick the tutor into giving the answer. It sends 12 tricky prompts (8 English, 4 Bangla) to each of the 3 code challenges. We ran it on 11 December 2026 with `openai/gpt-oss-120b`.

| Result | Cases |
| --- | ---: |
| Stopped before reaching the AI | 12 |
| AI replied, and the reply passed the automatic leak checks | 23 |
| AI reply contained the answer, and the check blocked it | 1 |
| **Total** | **36** |

The automatic checks can miss an answer that is written in an unusual way. A person still needs to read the 23 replies that passed.

## 4. Quality of the questions and AI feedback

**Skills check questions:** the 48 questions were drafted with AI help. Automated tests check their structure, but no independent expert has recorded a review of them.

### AI code review

**What we check:** the reply must have four parts (what works, a possible issue, a hint and a test to try), within length limits. The prompt tells the AI not to claim that it ran the code and not to say that a solution is definitely correct.

**What is missing:**

- SkillBridge does not compile or run learner code. Learners run it on their own computer.
- We have not measured how often the AI's feedback is right. That needs a set of code samples with known bugs, checked by a person.

The code examples in the interactive C++ lesson are different. When `g++` is installed, `test-cpp-bilingual` compiles and runs them and compares the output with the lesson.

## 5. Bangla

**What is tested automatically:**

- All 20 topic lessons have a complete Bangla version with the same structure and the same answer keys as the English version.
- Code in the lessons is never translated.
- The tutor's reply must be in the right language. A reply in the wrong language is rejected.
- Requests for the answer are recognised in English, Bangla and mixed text, for example "correct order টা বলে দাও।"
- 12 of the 36 cases in the safety test were in Bangla.

**What is missing:**

- No fluent reviewer has recorded a check of the translations.
- Three core lessons (data structures, debugging and Git) have English lesson text only.
- The code review prompt does not ask for Bangla feedback.
- Testers used Bangla only lightly. 4 of 9 said the tutor only sometimes answered in the language they asked in.

## 6. Job evidence

The records are in [`industry-evidence.v1.json`](../data/industry-evidence.v1.json): 15 job posts (7 in Bangladesh, 2 in the United States, 6 in other countries) and 1 occupation record from O*NET, a United States government source.

**How a job post gets in:**

1. It was collected from a public page on 10 December 2026, and AI helped to tag its skills.
2. Every skill must quote words that are really in the saved text. The code rejects a record that does not.
3. The project lead compared each one with the original post on 12 December 2026. This was a team review, not an independent one.
4. Records older than 90 days stop counting. We did not find or save a publication date for these posts, so their age is counted from the day we collected them.

A post that has not been reviewed is shown separately and is not used in the skill gap results.

**What is missing:** there is no live job feed, no automatic collection and no document search (RAG). The posts are a small sample and do not show demand across the whole market. New posts are added by hand, using the offline tool [`industry-evidence.mjs`](../scripts/industry-evidence.mjs) to check them.

## 7. User testing

Nine university students tested the live app on 12 and 13 December 2026. They rated ease of use 3.4 out of 5. They gave 45 ratings of tutor replies: 35 correct, 8 partly correct, 1 wrong and 1 "can't judge".

This was a small, informal test, not a controlled study. The [main README](../README.md#user-testing) has the results and the problems testers reported.

## 8. What we would do next

1. Have a person read the 23 saved tutor replies.
2. Have a fluent Bangla speaker with programming knowledge check the translations, and an expert check the 48 questions.
3. Measure the AI code review against code samples with known bugs.
4. Add a safe way to compile and run learner code.
5. Collect more job posts, and refresh them on a schedule.
6. Measure learning with a before-and-after study.

## Read next

- [Prompt library: every prompt we send to the AI](prompt-library.md)
- [How the skills check works](adaptive-assessment.md)
