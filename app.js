function login() {
    var userName = document.getElementById("name");
    var password = document.getElementById("password");

    if (userName.value.trim() && password.value.trim()) {
        Swal.fire({
            icon: "success",
            title: "Login Successful!",
            showConfirmButton: false,
            timer: 1000
        }).then(() => {
            window.location.href = "quiz.html"
        })
    } else {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Name & Roll Number cannot be empty!"
        })
    }
}

var questionsArray = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        option1: "var",
        option2: "init",
        option3: "string",
        option4: "declare",
        answer: "var"
    },

    {
        question: "What will typeof null return?",
        option1: "null",
        option2: "object",
        option3: "undefined",
        option4: "number",
        answer: "object"
    },

    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        option1: "<!-- -->",
        option2: "//",
        option3: "##",
        option4: "**",
        answer: "//"
    },

    {
        question: "What will this code output? \nconsole.log(2 + '2');",
        option1: 4,
        option2: 22,
        option3: "error",
        option4: "undefined",
        answer: "22"
    },

    {
        question: "Which method converts JSON to a JavaScript object?",
        option1: "JSON.stringify()",
        option2: "JSON.parse()",
        option3: "JSON.convert()",
        option4: "JSON.toObject()",
        answer: "JSON.parse()"
    },

    {
        question: "What type of language is JavaScript?",
        option1: "Programming Language",
        option2: "Markup Language",
        option3: "Styling Language",
        option4: "Database",
        answer: "Programming Language"
    },

    {
        question: "Which function is used to display output in the console?",
        option1: "print()",
        option2: "console.log()",
        option3: "echo()",
        option4: "write()",
        answer: "console.log()"
    },

    {
        question: "What is the file extension of JavaScript?",
        option1: ".java",
        option2: ".js",
        option3: ".html",
        option4: ".css",
        answer: ".js"
    },

    {
        question: "Where does JavaScript run?",
        option1: "Server",
        option2: "Database",
        option3: "Browser",
        option4: "compiler",
        answer: "Browser"
    },

    {
        question: "What is let used for?",
        option1: "Creating functions",
        option2: "Declaring variables",
        option3: "Loops",
        option4: "Objects",
        answer: "Declaring variables"
    },

]

var currentQuestion = 0;
var score = 0;

function loadQuestions() {
    var questionData = questionsArray[currentQuestion];
    document.getElementById("question").innerText = questionData.question;
    var optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questionData.options.forEach((option, index) => {
        optionsDiv.innerHTML += `
                <label class="option">
                    <input type="radio" name="answer" value="${index}">
                    ${option}
                </label>
            `;
    });


}