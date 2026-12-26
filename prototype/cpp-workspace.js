function addCppWorkspaces(plan, output, storageKey = "skillbridge.cpp.work.v1", lessonId = null, getLabels = () => ({}), tutorLessonId = null) {

    const WORK_STORAGE_KEY = storageKey;
    const messages = new Map(), editorLabels = [], mistakeHelp = [];
    function translated(node, key, fallback, suffix = "") {
        messages.set(node, { key, fallback, suffix });
        node.textContent = (getLabels()[key] || fallback) + suffix;
    }

    const pageLanguage = () => { try { return localStorage.getItem("skillbridge.cpp.lessonLanguage.v1") === "bn" ? "bn" : "en"; } catch { return "en"; } };
    // Lessons about the learner's own life: there is nothing to review line by line.
    const isPersonal = ["career_hr", "career_portfolio"].includes(tutorLessonId);

    // Identify the plan these solutions belong to
    const isLesson = lessonId && storageKey === "skillbridge.cpp.lessonWork." + lessonId + ".v1" &&
        plan.tasks.length === 1 && plan.tasks[0].skill_id === lessonId;
    const planSignature = isLesson ? JSON.stringify({ lessonId }) : JSON.stringify(plan);
    function matchesSavedPlan(stored) {
        if (stored?.planSignature === planSignature) return true;
        if (!isLesson) return false;
        // Older lesson work used the entire English exercise as its signature.
        // Recognize that same lesson in its own key without rewriting saved data.
        try {
            const previous = JSON.parse(stored?.planSignature);
            return previous.summary === "Guided practice" && previous.tasks?.length === 1 &&
                previous.tasks[0].skill_id === lessonId;
        } catch { return false; }
    }

    let savedWork = {};

    // Restore saved solutions for this particular plan
    try {
        const stored = JSON.parse(
            localStorage.getItem(WORK_STORAGE_KEY)
        );

        if (matchesSavedPlan(stored)) {
            savedWork = stored.solutions || {};
        }

    } catch (error) {
        console.warn("Could not restore saved work:", error);
    }

    const exerciseCards = output.querySelectorAll(
        "article.skill-card"
    );

    exerciseCards.forEach((card, index) => {

        // Workspace heading
        const heading = document.createElement("h4");
        const isGit = plan.tasks[index].skill_id === "git";
        const isSelfCheck = plan.tasks[index].review === "self";
        translated(heading, "solution", isSelfCheck ? "Your Answer" : isGit ? "Your Git Commands and Explanation" : "Your C++ Solution");

        // Code editor
        const editor = document.createElement("textarea");

        editor.rows = 12;
        editor.spellcheck = false;
        editor.style.width = "100%";
        editor.style.fontFamily = "Consolas, monospace";
        editor.style.padding = "12px";
        editor.style.marginTop = "12px";

        editor.placeholder = isSelfCheck ? "Write your answer, code or commands here..." : isGit ? "Write your Git terminal commands and explanation here..." : "Write or paste your C++ solution here...";
        const originalPlaceholder = editor.placeholder;
        editorLabels.push(() => { editor.placeholder = getLabels().placeholder || originalPlaceholder; });
        editorLabels[editorLabels.length - 1]();
        editor.setAttribute("aria-label", heading.textContent + ": " + plan.tasks[index].title);

        // Restore previous solution
        editor.value = savedWork[index] || "";

        // Save button
        const saveButton = document.createElement("button");

        saveButton.type = "button";
        saveButton.className = "button button-primary";
        translated(saveButton, "save", "Save My Solution");

        // Status message
        const status = document.createElement("p");
        status.setAttribute("role", "status");

        // Save solution when clicked
        saveButton.addEventListener("click", () => {

            try {
                const latest = JSON.parse(localStorage.getItem(WORK_STORAGE_KEY));
                if (matchesSavedPlan(latest)) savedWork = latest.solutions || {};
            } catch { /* The existing save error handler reports unavailable storage. */ }
            // An empty box used to say "saved successfully", which looked like the answer was lost.
            if (!editor.value.trim() && !(savedWork[index] || "").trim()) {
                translated(status, "nothingToSave", "Write your answer in the box first, then save it.");
                editor.focus?.();
                return;
            }
            savedWork[index] = editor.value;

            const data = {
                planSignature: planSignature,
                solutions: savedWork,
                savedAt: new Date().toISOString()
            };

            try {

                localStorage.setItem(
                    WORK_STORAGE_KEY,
                    JSON.stringify(data)
                );

                translated(status, "saved", "Your solution has been saved successfully.");
                editor.dispatchEvent?.(new CustomEvent('cpp-solution-saved', { bubbles: true }));

            } catch (error) {

                translated(status, "saveFailed", "Unable to save your solution.");

                console.error(error);
            }

        });

        card.appendChild(heading);
        const submissionHelp = document.createElement("p");
        translated(submissionHelp, "submissionHelp", "This workspace accepts pasted code or Git commands and plain-text test notes. " +
            "File and screenshot uploads are not supported. If an older exercise asks for an attachment, describe the relevant result as text here.");
        card.appendChild(submissionHelp);
        card.appendChild(editor);
        card.appendChild(saveButton);
        card.appendChild(status);
        // AI review button
const reviewButton = document.createElement("button");

reviewButton.type = "button";
reviewButton.className = "button button-primary";
translated(reviewButton, "review", isGit ? "Review My Git Work with AI" : isSelfCheck ? "Review My Work with AI" : "Review My Code with AI");

reviewButton.style.marginTop = "12px";

// Area for AI feedback
const reviewStatus = document.createElement("p");
reviewStatus.setAttribute("role", "status");

const reviewOutput = document.createElement("div");

// Inform learners that their code will be sent to an AI service
const privacyNotice = document.createElement("p");

translated(privacyNotice, "privacy",
    "AI review sends your code to an AI service (GroqCloud, or Google Gemini as a backup). " +
    "Do not include passwords, API keys, or confidential code.");

// Handle AI review requests
reviewButton.addEventListener("click", async () => {

    const code = editor.value.trim();

    // Validate the submission
    if (!code) {
        translated(reviewStatus, "empty", isGit ? "Please write your Git commands and explanation first." : isSelfCheck ? "Please write your answer first." : "Please write your C++ solution first.");
        return;
    }

    if (code.length > 6000) {
        translated(reviewStatus, "tooLong", "Your submission must be under 6000 characters.");
        return;
    }

    reviewButton.disabled = true;

    translated(reviewStatus, "reviewing", "AI is reviewing your code...");

    reviewOutput.replaceChildren();

    try {

        // Identify the exercise being reviewed
        const exercise = plan.tasks[index];

        // Send code and exercise to our backend
        const response = await fetch("/api/cpp/review", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            // On a lesson page the server looks the exercise up; an AI-written exercise is sent along.
            body: JSON.stringify({
                ...(tutorLessonId ? { lessonId: tutorLessonId } : { exercise: { skill_id: exercise.skill_id, title: exercise.title, detail: exercise.detail } }),
                language: pageLanguage(),
                code: code
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error([429, 503].includes(response.status) && typeof CppMistakeHelp !== "undefined"
                ? CppMistakeHelp.limitedText(response, pageLanguage())
                : data.error || "AI review failed.");
        }

        // Verdict, mistakes, every line explained, honest weak points and the next step.
        CodeReview.render(reviewOutput, data.review);

        translated(reviewStatus, "reviewed",
            "AI review completed. Feedback is advisory; " +
            (isGit ? "the commands have not been executed." : isSelfCheck ? "nothing has been run." : "the code has not been compiled or executed."));

    } catch (error) {

        translated(reviewStatus, "reviewFailed", "Unable to review code: ", error.message);

    } finally {

        reviewButton.disabled = false;

    }

});

// Add the review interface to each exercise. Exercises about the learner's own experience are self-checked.
if (isPersonal) {
    const selfCheck = document.createElement("p");
    selfCheck.className = "muted";
    translated(selfCheck, "selfCheck", "This exercise is about you, so check it against the exercise steps and the lesson's key takeaways. For honest feedback, press Explain my mistake.");
    card.appendChild(selfCheck);
} else {
card.appendChild(privacyNotice);
card.appendChild(reviewButton);
card.appendChild(reviewStatus);
card.appendChild(reviewOutput);
}
// After an attempt, the tutor shows the mistake and the right form. On a lesson page the server looks
// the exercise up; an AI-written exercise is sent along with the attempt.
if (typeof CppMistakeHelp !== "undefined") {
    const task = plan.tasks[index];
    mistakeHelp.push(CppMistakeHelp.mount(card, {
        key: "work:" + storageKey + ":" + index + ":" + task.title,
        request: () => {
            const attempt = CppMistakeHelp.attempt(editor.value);
            if (attempt.problem) return attempt;
            return tutorLessonId
                ? { lessonId: tutorLessonId, activityId: "practice", interaction: { type: "work", ...attempt } }
                : { lessonId: task.skill_id, activityId: "ai-practice", interaction: { type: "work", exercise: { title: task.title, detail: task.detail }, ...attempt } };
        }
    }));
}

    });
    // Update only labels/status text. Keep editors, their drafts and request state mounted.
    return () => {
        for (const [node, message] of messages) node.textContent = (getLabels()[message.key] || message.fallback) + message.suffix;
        editorLabels.forEach(update => update());
        mistakeHelp.forEach(render => render());
    };
}
