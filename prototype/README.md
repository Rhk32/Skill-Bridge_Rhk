# SkillBridge web app

This folder holds the pages, lessons and scoring rules of the SkillBridge web app. The main description of the project is in the [main README](../README.md).

## Open it

From the main project folder, with Node.js 22:

```bash
node server.mjs
```

Then open `http://localhost:4173`. The lessons, skills check and roadmap work without an AI key. AI features need a `GROQ_API_KEY`.

## Pages

| Page | What it does |
| --- | --- |
| `journey.html` | First page: explore careers, see job evidence, skill gaps, plan and impact |
| `cpp.html` | Skills check, AI practice and progress |
| `cpp-roadmap.html` | The Software Engineer learning roadmap |
| `cpp-lesson.html` | Lessons, knowledge checks and the AI tutor |
| `docs.html` | Technical documentation, shown at `/docs` |

## Main code

| File or folder | What it does |
| --- | --- |
| `careers/` | Careers, skills, question banks and lessons in English and Bangla |
| `cpp-adaptive.js`, `cpp-assessment.js` | Choose questions and score the skills check |
| `career-journey-model.js` | Works out skill gaps and the study plan |
| `industry-engine.js` | Checks job evidence and removes old records |
| `cpp-ai-tutor-ui.js`, `cpp-topic-tutor.js` | The AI tutor panels |

The AI calls are made on the server, in [`services/`](../services/). See the [prompt library](../docs/prompt-library.md) and the [evaluation page](../docs/evaluation.md).

## The older data analyst prototype

`index.html`, `app.js`, `lesson.html`, `lesson.js` and `ai_prompt_v1.txt` are the first version from October 2026. They are kept as history and still open at `/index.html`. They are not part of the Software Engineer path. The [October version of this page](https://github.com/Tanjiroultra/Skill-Bridge/blob/468c752/prototype/README.md) describes them.
