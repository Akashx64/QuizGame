// ── 50 Questions: C, C++, HTML, JavaScript, Software Engineering ──────────
var questions = [

    // ── C (10 questions) ──────────────────────────────────────────────────
    {
        q: "Which header file is needed to use printf() in C?",
        a: ["stdio.h", "math.h", "stdlib.h", "string.h"],
        c: "stdio.h"
    },
    {
        q: "What does the * symbol mean when placed before a variable name in C?",
        a: ["It is a pointer", "It multiplies only", "It declares an array", "It prints the value"],
        c: "It is a pointer"
    },
    {
        q: "Which keyword is used to stop a loop immediately in C?",
        a: ["break", "stop", "exit", "end"],
        c: "break"
    },
    {
        q: "What does malloc() do in C?",
        a: ["Allocates memory", "Frees memory", "Copies memory", "Prints memory address"],
        c: "Allocates memory"
    },
    {
        q: "What is the output of: printf(\"%d\", 5 + 3);",
        a: ["8", "53", "5+3", "Error"],
        c: "8"
    },
    {
        q: "Which operator accesses a struct member through a pointer?",
        a: ["->", ".", "::", "&"],
        c: "->"
    },
    {
        q: "What is the size of a char data type in C?",
        a: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
        c: "1 byte"
    },
    {
        q: "What does 'return 0;' at the end of main() mean in C?",
        a: ["Program ran successfully", "Program crashed", "Restart the program", "Skip the main function"],
        c: "Program ran successfully"
    },
    {
        q: "Which loop checks its condition AFTER executing the code block?",
        a: ["do-while", "for", "while", "if"],
        c: "do-while"
    },
    {
        q: "What does the 'free()' function do in C?",
        a: ["Releases allocated memory", "Allocates new memory", "Copies memory", "Clears the screen"],
        c: "Releases allocated memory"
    },

    // ── C++ (10 questions) ────────────────────────────────────────────────
    {
        q: "What is the correct way to print text to the console in C++?",
        a: ["cout << \"Hello\";", "print(\"Hello\");", "printf(\"Hello\");", "System.out.println(\"Hello\");"],
        c: "cout << \"Hello\";"
    },
    {
        q: "Which symbol is the scope resolution operator in C++?",
        a: ["::", "->", ".", ":"],
        c: "::"
    },
    {
        q: "What is a constructor in C++?",
        a: ["A function that runs when an object is created", "A function that deletes an object", "A type of loop", "A global variable"],
        c: "A function that runs when an object is created"
    },
    {
        q: "What does 'new' keyword do in C++?",
        a: ["Allocates memory on the heap", "Creates a new file", "Declares a new variable type", "Prints a new line"],
        c: "Allocates memory on the heap"
    },
    {
        q: "What is function overloading in C++?",
        a: ["Same function name, different parameters", "Calling a function too many times", "A function with no return value", "A loop inside a function"],
        c: "Same function name, different parameters"
    },
    {
        q: "Which header file is needed for cout in C++?",
        a: ["iostream", "stdio.h", "conio.h", "cmath"],
        c: "iostream"
    },
    {
        q: "What is a destructor in C++?",
        a: ["A function that runs when an object is destroyed", "A function that builds objects", "A type of loop", "An error handler"],
        c: "A function that runs when an object is destroyed"
    },
    {
        q: "What does OOP stand for?",
        a: ["Object-Oriented Programming", "Open Output Processing", "Ordered Operation Program", "Online Object Protocol"],
        c: "Object-Oriented Programming"
    },
    {
        q: "What is a virtual function in C++?",
        a: ["A function that can be overridden in a child class", "A function that does not exist", "A private function", "A static function"],
        c: "A function that can be overridden in a child class"
    },
    {
        q: "Which keyword is used to inherit a class in C++?",
        a: ["class Child : Parent", "extends", "inherits", "from"],
        c: "class Child : Parent"
    },

    // ── HTML (10 questions) ───────────────────────────────────────────────
    {
        q: "What does HTML stand for?",
        a: ["HyperText Markup Language", "High Transfer Markup Language", "HyperText Making Language", "Hyper Tool Modern Language"],
        c: "HyperText Markup Language"
    },
    {
        q: "Which tag creates the largest heading in HTML?",
        a: ["<h1>", "<h6>", "<head>", "<header>"],
        c: "<h1>"
    },
    {
        q: "Which tag is used to create a hyperlink?",
        a: ["<a>", "<link>", "<href>", "<url>"],
        c: "<a>"
    },
    {
        q: "Which attribute tells a hyperlink where to go?",
        a: ["href", "src", "link", "go"],
        c: "href"
    },
    {
        q: "Which tag creates a bullet (unordered) list?",
        a: ["<ul>", "<ol>", "<li>", "<list>"],
        c: "<ul>"
    },
    {
        q: "Which tag is used to display an image?",
        a: ["<img>", "<image>", "<pic>", "<src>"],
        c: "<img>"
    },
    {
        q: "What does the 'alt' attribute in an <img> tag do?",
        a: ["Shows text if the image fails to load", "Sets the image size", "Links the image to a page", "Styles the image"],
        c: "Shows text if the image fails to load"
    },
    {
        q: "Which tag creates a paragraph in HTML?",
        a: ["<p>", "<para>", "<pg>", "<paragraph>"],
        c: "<p>"
    },
    {
        q: "Which tag is used to link an external CSS file?",
        a: ["<link rel=\"stylesheet\">", "<style src=\"\">", "<css>", "<script>"],
        c: "<link rel=\"stylesheet\">"
    },
    {
        q: "Which tag wraps all the visible content of a webpage?",
        a: ["<body>", "<html>", "<head>", "<main>"],
        c: "<body>"
    },

    // ── JavaScript (10 questions) ─────────────────────────────────────────
    {
        q: "Which keyword declares a block-scoped variable in JavaScript?",
        a: ["let", "var", "int", "define"],
        c: "let"
    },
    {
        q: "What does DOM stand for?",
        a: ["Document Object Model", "Data Object Method", "Display Output Mode", "Dynamic Object Map"],
        c: "Document Object Model"
    },
    {
        q: "Which array method adds an element to the END of an array?",
        a: ["push()", "pop()", "shift()", "add()"],
        c: "push()"
    },
    {
        q: "What does === (triple equals) check in JavaScript?",
        a: ["Value AND type (strict equality)", "Only the value", "Only the type", "Assignment"],
        c: "Value AND type (strict equality)"
    },
    {
        q: "What is the output of: typeof null in JavaScript?",
        a: ["\"object\"", "\"null\"", "\"undefined\"", "\"string\""],
        c: "\"object\""
    },
    {
        q: "Which method is used to find an HTML element by its id?",
        a: ["getElementById()", "getElement()", "findById()", "selectId()"],
        c: "getElementById()"
    },
    {
        q: "What does NaN stand for in JavaScript?",
        a: ["Not a Number", "Null and None", "New and Null", "Not any Node"],
        c: "Not a Number"
    },
    {
        q: "Which method converts a string like \"42\" into the integer 42?",
        a: ["parseInt()", "toInt()", "strToInt()", "Number.parse()"],
        c: "parseInt()"
    },
    {
        q: "How do you write a single-line comment in JavaScript?",
        a: ["// comment", "<!-- comment -->", "# comment", "** comment"],
        c: "// comment"
    },
    {
        q: "Which event attribute runs code when a button is clicked in HTML/JS?",
        a: ["onclick", "onhover", "onpress", "ontouch"],
        c: "onclick"
    },

    // ── Software Engineering (10 questions) ──────────────────────────────
    {
        q: "What does SDLC stand for?",
        a: ["Software Development Life Cycle", "System Data Logic Cycle", "Software Design Language Concept", "Standard Development Level Code"],
        c: "Software Development Life Cycle"
    },
    {
        q: "What does API stand for?",
        a: ["Application Programming Interface", "Application Process Input", "Automated Program Interface", "Advanced Programming Index"],
        c: "Application Programming Interface"
    },
    {
        q: "What is a 'bug' in software?",
        a: ["An error or flaw in the code", "A new feature request", "A type of loop", "A security update"],
        c: "An error or flaw in the code"
    },
    {
        q: "What is the main purpose of Git?",
        a: ["Track changes in code (version control)", "Compile code", "Design user interfaces", "Automatically test code"],
        c: "Track changes in code (version control)"
    },
    {
        q: "What is 'debugging'?",
        a: ["Finding and fixing errors in code", "Writing new features", "Designing a database", "Deploying an application"],
        c: "Finding and fixing errors in code"
    },
    {
        q: "What does IDE stand for?",
        a: ["Integrated Development Environment", "Internal Design Engine", "Internet Data Exchange", "Interface Design Element"],
        c: "Integrated Development Environment"
    },
    {
        q: "What is 'open source' software?",
        a: ["Software whose source code is publicly available", "Software that is always free to use", "Software with no bugs", "Software that only runs online"],
        c: "Software whose source code is publicly available"
    },
    {
        q: "What is an algorithm?",
        a: ["Step-by-step instructions to solve a problem", "A type of variable", "A programming language", "A type of database"],
        c: "Step-by-step instructions to solve a problem"
    },
    {
        q: "What does 'responsive design' mean?",
        a: ["A website that adapts to different screen sizes", "A website that loads very fast", "A website with animations", "A website with high security"],
        c: "A website that adapts to different screen sizes"
    },
    {
        q: "What is a 'framework' in programming?",
        a: ["A pre-built structure that helps you build apps faster", "A type of database", "A computer hardware component", "A testing tool only"],
        c: "A pre-built structure that helps you build apps faster"
    }
];

// ── Game state ──────────────────────────────────────────
var score = 0;
var wrongCount = 0;
var currentIndex = 0;
var selected = [];   // questions chosen for this round

// ── Helper: hide all screens, show only the one we want ─
function show(id) {
    document.getElementById("setup").classList.add("hide");
    document.getElementById("game").classList.add("hide");
    document.getElementById("result").classList.add("hide");
    document.getElementById(id).classList.remove("hide");
}

// ── Start the quiz ──────────────────────────────────────
function startQuiz() {
    var total = parseInt(document.getElementById("quiz-length").value);

    // Shuffle questions randomly using Fisher-Yates shuffle
    var shuffled = questions.slice();  // copy the array
    for (var i = shuffled.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = temp;
    }

    selected = shuffled.slice(0, total);
    score = 0;
    wrongCount = 0;
    currentIndex = 0;

    document.getElementById("score").innerText = 0;
    show("game");
    showQuestion();
}

// ── Display the current question and answer buttons ─────
function showQuestion() {
    var data = selected[currentIndex];

    // Update the progress bar
    var pct = Math.round((currentIndex / selected.length) * 100);
    document.getElementById("prog-bar").style.width = pct + "%";

    // Update "Question X of Y" text
    document.getElementById("progress").innerText =
        "Question " + (currentIndex + 1) + " of " + selected.length;

    document.getElementById("question").innerText = data.q;

    // Clear old buttons, then build new ones
    var answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    for (var i = 0; i < data.a.length; i++) {
        var btn = document.createElement("button");
        btn.className = "ans-btn";
        btn.innerText = data.a[i];
        btn.onclick = function () { checkAnswer(this); };
        answersDiv.appendChild(btn);
    }

    document.getElementById("next-btn").classList.add("hide");
}

// ── Check the clicked answer, reveal correct answer ─────
function checkAnswer(btn) {
    var correct = selected[currentIndex].c;
    var buttons = document.getElementById("answers").children;

    if (btn.innerText === correct) {
        btn.classList.add("correct");    // clicked button turns green
        score++;
        document.getElementById("score").innerText = score;
    } else {
        btn.classList.add("wrong");      // clicked button turns red
        wrongCount++;

        // Also highlight the correct answer in green so user can learn
        for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].innerText === correct) {
                buttons[i].classList.add("correct");
            }
        }
    }

    // Disable all buttons so user cannot click again
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    document.getElementById("next-btn").classList.remove("hide");
}

// ── Move to next question, or show results ──────────────
function nextQuestion() {
    currentIndex++;
    if (currentIndex < selected.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// ── Show the final results screen ───────────────────────
function showResult() {
    var pct = Math.round((score / selected.length) * 100);

    // Fill progress bar to 100%
    document.getElementById("prog-bar").style.width = "100%";

    // Pick emoji based on score percentage
    if (pct >= 80) {
        document.getElementById("result-icon").innerText = "🎉";
    } else if (pct >= 50) {
        document.getElementById("result-icon").innerText = "😅";
    } else {
        document.getElementById("result-icon").innerText = "😬";
    }

    // Show big percentage
    document.getElementById("result-pct").innerText = pct + "%";

    // Show correct and wrong counts
    document.getElementById("right-count").innerText = score;
    document.getElementById("wrong-count").innerText = wrongCount;

    // Show a message based on performance
    if (pct >= 80) {
        document.getElementById("result-sub").innerText = "Excellent work! You really know your stuff.";
    } else if (pct >= 50) {
        document.getElementById("result-sub").innerText = "Good effort! Review the ones you missed.";
    } else {
        document.getElementById("result-sub").innerText = "Keep practising — you'll get there!";
    }

    show("result");
}

// ── Go back to the start screen ─────────────────────────
function restartQuiz() {
    show("setup");
}

// ── Toggle dark / light mode ────────────────────────────
function toggleTheme() {
    document.body.classList.toggle("dark");

    var btn = document.getElementById("theme-btn");
    if (document.body.classList.contains("dark")) {
        btn.innerText = "☀️ Light Mode";
    } else {
        btn.innerText = "🌙 Dark Mode";
    }
}
