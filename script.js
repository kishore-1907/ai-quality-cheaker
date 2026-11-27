
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const ratingElement = document.getElementById("rating");
const suggestionList = document.getElementById("suggestionList");
const errorMessage = document.getElementById("errorMessage");

const components = {
    role: {
        keywords: ["role", "act as", "you are", "expert", "teacher", "developer"],
        suggestion: "Add a Role: Tell AI who it should act as. Example: Act as a professional web developer."
    },

    task: {
        keywords: ["task", "create", "write", "explain", "develop", "design", "generate", "build"],
        suggestion: "Add a Task: Clearly explain what you want the AI to do. Example: Create a portfolio website."
    },

    context: {
        keywords: ["context", "college student", "designed for", "purpose", "background", "application"],
        suggestion: "Add Context: Explain the background or purpose of your prompt. Example: This website is designed for college students."
    },

    constraints: {
        keywords: ["constraints", "must", "should", "avoid", "limit", "requirements", "using", "only"],
        suggestion: "Add Constraints: Mention rules or limitations. Example: Use only HTML, CSS and JavaScript."
    },

    output: {
        keywords: ["output format", "format", "provide", "display", "table", "bullet points", "html", "code"],
        suggestion: "Add Output Format: Specify how the answer should be presented. Example: Provide the complete code in separate sections."
    }
};

const samplePrompt = `Act as a professional frontend web developer.

Task: Create a modern personal portfolio website using HTML, CSS and JavaScript.

Context: This website is designed for college students to showcase their skills, projects and education.

Constraints: The website should be responsive, user-friendly and use only HTML, CSS and JavaScript.

Output Format: Provide complete HTML, CSS and JavaScript code in separate sections with explanations.`;


checkBtn.addEventListener("click", checkPrompt);

sampleBtn.addEventListener("click", () => {
    promptInput.value = samplePrompt;
    errorMessage.textContent = "";
});

clearBtn.addEventListener("click", clearAll);


function checkPrompt() {

    const prompt = promptInput.value.trim().toLowerCase();

    if (prompt === "") {
        errorMessage.textContent = "⚠️ Please enter a prompt before checking!";
        return;
    }

    errorMessage.textContent = "";

    let totalScore = 0;
    let suggestions = [];

    for (let key in components) {

        const component = components[key];

        const detected = component.keywords.some(keyword =>
            prompt.includes(keyword.toLowerCase())
        );

        const element = document.getElementById(key);
        const status = element.querySelector(".status");
        const marks = element.querySelector(".marks");

        if (detected) {

            totalScore += 20;

            element.className = "component success";
            status.textContent = "✅";
            marks.textContent = "20/20";

        } else {

            element.className = "component failed";
            status.textContent = "❌";
            marks.textContent = "0/20";

            suggestions.push(component.suggestion);
        }
    }

    // Display total score
    scoreElement.textContent = totalScore;

    // Animate progress bar
    progressBar.style.width = "0%";

    setTimeout(() => {
        progressBar.style.width = totalScore + "%";
    }, 100);

    // Display rating
    if (totalScore === 100) {
        ratingElement.textContent = "🏆 Excellent!";
    }
    else if (totalScore === 80) {
        ratingElement.textContent = "🌟 Very Good!";
    }
    else if (totalScore === 60) {
        ratingElement.textContent = "👍 Good!";
    }
    else if (totalScore === 40) {
        ratingElement.textContent = "🙂 Average!";
    }
    else {
        ratingElement.textContent = "📚 Needs Improvement!";
    }

    // Display suggestions
    suggestionList.innerHTML = "";

    if (suggestions.length === 0) {

        suggestionList.innerHTML =
            "<li>🎉 Excellent! Your prompt contains all five components.</li>";

    } else {

        suggestions.forEach(suggestion => {

            const li = document.createElement("li");

            li.textContent = suggestion;

            suggestionList.appendChild(li);

        });
    }
}


// Clear all fields and results
function clearAll() {

    promptInput.value = "";

    scoreElement.textContent = "0";

    progressBar.style.width = "0%";

    ratingElement.textContent = "Waiting for analysis...";

    errorMessage.textContent = "";

    suggestionList.innerHTML =
        "<li>Check your prompt to get improvement suggestions.</li>";

    for (let key in components) {

        const element = document.getElementById(key);

        element.className = "component";

        element.querySelector(".status").textContent = "❌";

        element.querySelector(".marks").textContent = "0/20";

    }
}
