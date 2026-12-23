let wishes = JSON.parse(localStorage.getItem("christmasWishes")) || [];

const quizQuestions = [
    {
        question: "Who was the mother of Jesus?",
        options: ["Mary", "Martha", "Elizabeth", "Sarah"],
        answer: "Mary",
        round: 1
    },
    {
        question: "Where was Jesus born?",
        options: ["Nazareth", "Bethlehem", "Jerusalem", "Egypt"],
        answer: "Bethlehem",
        round: 1
    },
    {
        question: "Who was Mary's husband?",
        options: ["Peter", "John", "Joseph", "David"],
        answer: "Joseph",
        round: 1
    },
    {
        question: "Who announced Jesus' birth to the shepherds?",
        options: ["An angel", "A king", "A soldier", "A priest"],
        answer: "An angel",
        round: 1
    },
    {
        question: "Where was baby Jesus laid?",
        options: ["Bed", "Manger", "Basket", "Chair"],
        answer: "Manger",
        round: 1
    },
    {
        question: "What guided the Wise Men?",
        options: ["Moon", "Sun", "Star", "Cloud"],
        answer: "Star",
        round: 1
    },
    {
        question: "What gifts did the Wise Men bring?",
        options: ["Gold, Silver, Diamonds", "Gold, Frankincense, Myrrh", "Food, Clothes, Gold", "Silver, Myrrh, Water"],
        answer: "Gold, Frankincense, Myrrh",
        round: 1
    },
    {
        question: "Which king wanted to find baby Jesus?",
        options: ["King David", "King Solomon", "King Herod", "King Saul"],
        answer: "King Herod",
        round: 1
    },
    {
        question: "What does Emmanuel mean?",
        options: ["God is Love", "God with us", "God is Great", "God is King"],
        answer: "God with us",
        round: 1
    },
    {
        question: "In which town did Jesus grow up?",
        options: ["Bethlehem", "Nazareth", "Rome", "Capernaum"],
        answer: "Nazareth",
        round: 1
    },
    {
        question: "When is Christmas celebrated?",
        options: ["December 24", "December 25", "January 1", "December 31"],
        answer: "December 25",
        round: 2
    },
    {
        question: "What colour is Santa's traditional suit?",
        options: ["Blue", "Green", "Red", "Yellow"],
        answer: "Red",
        round: 2
    },
    {
        question: "What is the name of the reindeer with a red nose?",
        options: ["Dasher", "Rudolph", "Comet", "Blitzen"],
        answer: "Rudolph",
        round: 2
    },
    {
        question: "What do people decorate with lights and ornaments?",
        options: ["Christmas Tree", "Car", "Table", "Door"],
        answer: "Christmas Tree",
        round: 2
    },
    {
        question: "What do people hang near the fireplace?",
        options: ["Shoes", "Stockings", "Bags", "Hats"],
        answer: "Stockings",
        round: 2
    },
    {
        question: "What is the day before Christmas called?",
        options: ["New Year's Eve", "Christmas Eve", "Boxing Day", "Good Friday"],
        answer: "Christmas Eve",
        round: 2
    },
    {
        question: "Where does Santa traditionally live?",
        options: ["South Pole", "North Pole", "London", "Paris"],
        answer: "North Pole",
        round: 2
    },
    {
        question: "Which plant is associated with Christmas kissing?",
        options: ["Rose", "Sunflower", "Mistletoe", "Lily"],
        answer: "Mistletoe",
        round: 2
    },
    {
        question: "What do people exchange during Christmas?",
        options: ["Gifts", "Homework", "Exams", "Bills"],
        answer: "Gifts",
        round: 2
    },
    {
        question: "Which song starts with 'Jingle bells, jingle bells'?",
        options: ["Silent Night", "Jingle Bells", "Joy to the World", "We Wish You a Merry Christmas"],
        answer: "Jingle Bells",
        round: 2
    }
];


function startQuiz() {
    alert("🎄 Welcome to Christmas Quiz!");

    document.querySelector(".welcome").innerHTML = `
        <h2>🎅 Christmas Quiz</h2>
        <p>Are you ready to test your Christmas knowledge?</p>
        <button onclick="showQuiz()">Start Playing 🎮</button>
        <button onclick="location.reload()">Back to Home 🏠</button>
    `;
}

function openWishes() {
    document.querySelector(".welcome").innerHTML = `
        <h2>❤️ Christmas Wish Wall</h2>
        <p>Share your love, happiness and wishes!</p>

        <input type="text" id="wishName" placeholder="Your Name (Optional)">

        <br><br>

        <textarea id="wishMessage" placeholder="Write your Christmas wish..."></textarea>

        <br><br>

        <button onclick="submitWish()">Submit Wish 🎁</button>
        <button onclick="location.reload()">Back to Home 🏠</button>

        <div id="wishList"></div>
    `;

    displayWishes();
}


let currentQuestionIndex = 0;
let quizScore = 0;
let participantName = "Anonymous";

function showQuiz() {
    const name = prompt("Enter your name to start the quiz:");

    if (name === null) {
        return;
    }

    participantName = name.trim() || "Anonymous";

    currentQuestionIndex = 0;
    quizScore = 0;

    displayQuestion();
}


function displayQuestion() {

    const question = quizQuestions[currentQuestionIndex];

    document.querySelector(".welcome").innerHTML = `
        <h2>🎄 Christmas Quiz</h2>

        <p>Round ${question.round} | Question ${currentQuestionIndex + 1} / 20</p>

        <h3>${question.question}</h3>

        <div class="options">
            ${question.options.map((option, index) => `
                <button onclick="checkAnswer(${index})">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p>⭐ Score: ${quizScore}</p>
    `;
}

function checkAnswer(selectedIndex) {

    const question = quizQuestions[currentQuestionIndex];

    if (question.options[selectedIndex] === question.answer) {
        quizScore += 10;
        alert("Correct Answer! 🎉 +10 Points");
    } else {
        alert("Wrong Answer! Better luck next time ❤️");
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }
}



function finishQuiz() {

    let leaderboard = JSON.parse(
        localStorage.getItem("christmasLeaderboard")
    ) || [];

    leaderboard.push({
        name: participantName,
        score: quizScore
    });

    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem(
        "christmasLeaderboard",
        JSON.stringify(leaderboard)
    );

    document.querySelector(".welcome").innerHTML = `
        <h2>🏆 Quiz Completed!</h2>

        <h3>Congratulations, ${participantName}!</h3>

        <h1>${quizScore} / 200</h1>

        <p>Your Christmas Quiz score ❤️</p>

        <button onclick="displayLeaderboard()">
            View Leaderboard 🏆
        </button>

        <button onclick="location.reload()">
            Back to Home 🏠
        </button>
    `;
}

function displayLeaderboard() {

    const leaderboard = JSON.parse(
        localStorage.getItem("christmasLeaderboard")
    ) || [];

    const topPlayers = leaderboard.slice(0, 10);

    document.querySelector(".welcome").innerHTML = `
        <h2>🏆 Christmas Leaderboard</h2>

        <div id="leaderboardList"></div>

        <button onclick="location.reload()">
            Back to Home 🏠
        </button>
    `;

    const list = document.getElementById("leaderboardList");

    topPlayers.forEach((player, index) => {

        const card = document.createElement("div");

        card.className = "wish-card";

        const position = index === 0 ? "🥇" :
                         index === 1 ? "🥈" :
                         index === 2 ? "🥉" : "⭐";

        card.textContent =
            position + " " + player.name +
            " — " + player.score + " / 200";

        list.appendChild(card);
    });

    if (topPlayers.length === 0) {
        list.textContent = "No participants yet!";
    }
}



function submitWish() {
    const name = document.getElementById("wishName").value.trim();
    const message = document.getElementById("wishMessage").value.trim();

    if (message === "") {
        alert("Please enter your Christmas wish!");
        return;
    }

    wishes.push({
        name: name || "Anonymous",
        message: message
    });

    localStorage.setItem("christmasWishes", JSON.stringify(wishes));
    displayTreeWishes();

    document.getElementById("wishName").value = "";
    document.getElementById("wishMessage").value = "";

    displayWishes();

    alert("Your wish has been added! ❤️");
}

function displayWishes() {
    const wishList = document.getElementById("wishList");

    wishList.innerHTML = "<h3>✨ Christmas Wishes ✨</h3>";

    wishes.forEach(wish => {
        const card = document.createElement("div");
        card.className = "wish-card";

        const name = document.createElement("h4");
        name.textContent = "❤️ " + wish.name;

        const message = document.createElement("p");
        message.textContent = wish.message;

        card.appendChild(name);
        card.appendChild(message);

        wishList.appendChild(card);
    });
}


// Display Christmas wishes on the homepage tree
function displayTreeWishes() {
    const treeOrnaments = document.getElementById("treeOrnaments");

    if (!treeOrnaments) return;

    treeOrnaments.innerHTML = "";

    if (wishes.length === 0) {
        treeOrnaments.textContent = "Waiting for Christmas wishes...";
        return;
    }

    wishes.forEach((wish) => {
        const ornament = document.createElement("button");

        ornament.className = "wish-ornament";

        const shortWish = wish.message.length > 45
            ? wish.message.slice(0, 45) + "..."
            : wish.message;

        ornament.textContent = wish.name + "\n" + shortWish;

        ornament.title = "Read " + wish.name + "'s wish";

        ornament.onclick = () => {
            alert("❤️ " + wish.name + "\n\n" + wish.message);
        };

        treeOrnaments.appendChild(ornament);
    });
}

// Load saved wishes onto the tree when the homepage opens
displayTreeWishes();
