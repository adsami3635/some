/* =====================================================
   STAR BACKGROUND
===================================================== */

const starsContainer =
    document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star =
        document.createElement("span");

    star.className = "star";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.top =
        Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    star.style.opacity =
        Math.random();

    starsContainer.appendChild(star);
}


/* =====================================================
   SCREEN SYSTEM
===================================================== */

const screens =
    document.querySelectorAll(".step");

function showScreen(id) {

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    document
        .getElementById(id)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================================
   AUDIO
===================================================== */

const memeAudio =
    document.getElementById("memeAudio");

const memeAudio2 =
    document.getElementById("memeAudio2");

const memoryMusic =
    document.getElementById("memoryMusic");


function stopAllAudio() {

    if (memeAudio) {

        memeAudio.pause();
        memeAudio.currentTime = 0;

    }

    if (memeAudio2) {

        memeAudio2.pause();
        memeAudio2.currentTime = 0;

    }

}


/* =====================================================
   STEP 1 → FIRST MEME
===================================================== */

const showButton =
    document.getElementById("showButton");

showButton.addEventListener("click", () => {

    showScreen("memeScreen");

    stopAllAudio();

    memeAudio.currentTime = 0;

    memeAudio
        .play()
        .catch(error => {

            console.log(
                "Audio:",
                error
            );

        });

});


/* =====================================================
   FIRST MEME → MATH
===================================================== */

document
    .getElementById("continueButton")
    .addEventListener("click", () => {

        stopAllAudio();

        showScreen("step2");

    });


/* =====================================================
   MATH
===================================================== */

const mathInput =
    document.getElementById("mathInput");

const mathResult =
    document.getElementById("mathResult");


function submitMath() {

    const answer =
        mathInput.value.trim();

    if (!answer) {

        mathResult.innerHTML = `
            <span style="color:#ffd76a">
                Enter an answer first 😭
            </span>
        `;

        return;
    }

    mathResult.innerHTML = `
        <span style="color:#ff6d91">
            ❌ WRONG! 😂 😂 😂
            <br><br>
            Press Next →
        </span>
    `;
}


document
    .getElementById("submitMath")
    .addEventListener(
        "click",
        submitMath
    );


mathInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            submitMath();

        }

    }
);


/* =====================================================
   MATH BACK
===================================================== */

document
    .getElementById("mathBack")
    .addEventListener("click", () => {

        showScreen("memeScreen");

        memeAudio.currentTime = 0;

        memeAudio
            .play()
            .catch(() => {});

    });


/* =====================================================
   MATH NEXT
===================================================== */

document
    .getElementById("mathNext")
    .addEventListener("click", () => {

        if (!mathInput.value.trim()) {

            mathResult.innerHTML = `
                <span style="color:#ffd76a">
                    Enter an answer first 😭
                </span>
            `;

            return;
        }

        showScreen("wrongScreen");

    });


/* =====================================================
   WRONG ANSWER
===================================================== */

document
    .getElementById("wrongBack")
    .addEventListener("click", () => {

        showScreen("step2");

    });


document
    .getElementById("wrongNext")
    .addEventListener("click", () => {

        showScreen("paymentScreen");

    });


/* =====================================================
   PAYMENT PRANK
===================================================== */

document
    .getElementById("paymentBack")
    .addEventListener("click", () => {

        showScreen("wrongScreen");

    });


document
    .getElementById("payButton")
    .addEventListener("click", () => {

        const result =
            document.getElementById(
                "paymentResult"
            );

        result.innerHTML = `

            😂 Just kidding!

            <br><br>

            Kanjos kabi 10 rupe nhi dete to 500 kaha se doge?
            Pehle mere 30k dedo per ye charges dena😎

            <br><br>

            <button
                class="nav-button next-button"
                id="continueAfterPayment"
            >
                Okay, continue →
            </button>

        `;

        document
            .getElementById(
                "continueAfterPayment"
            )
            .addEventListener(
                "click",
                () => {

                    showScreen("step3");

                }
            );

    });


/* =====================================================
   MINI GAME
===================================================== */

const gameArea =
    document.getElementById("gameArea");

const target =
    document.getElementById("target");

const gameScore =
    document.getElementById("gameScore");

const gameResult =
    document.getElementById("gameResult");

let score = 0;

let gameTimer = null;

let gameRunning = false;


function moveTarget() {

    const maxX =
        gameArea.clientWidth -
        target.offsetWidth -
        10;

    const maxY =
        gameArea.clientHeight -
        target.offsetHeight -
        10;

    target.style.left =
        Math.max(
            5,
            Math.random() * maxX
        ) + "px";

    target.style.top =
        Math.max(
            5,
            Math.random() * maxY
        ) + "px";
}


function startGame() {

    score = 0;

    gameRunning = true;

    target.style.display =
        "block";

    gameScore.textContent =
        "Score: 0 / 5";

    gameResult.textContent =
        "";

    moveTarget();

    clearTimeout(gameTimer);

    gameTimer =
        setTimeout(() => {

            if (!gameRunning) return;

            gameRunning = false;

            target.style.display =
                "none";

            gameResult.innerHTML = `
                <span style="color:#ff6d91">
                    Time's up 😭
                    Press Start Game to try again.
                </span>
            `;

        }, 20000);
}


document
    .getElementById("startGame")
    .addEventListener(
        "click",
        startGame
    );


target.addEventListener(
    "click",
    () => {

        if (!gameRunning) return;

        score++;

        gameScore.textContent =
            `Score: ${score} / 5`;

        if (score >= 5) {

            gameRunning = false;

            clearTimeout(gameTimer);

            target.style.display =
                "none";

            gameResult.innerHTML = `
                <span style="color:#79e7a7">
                    🏆 Challenge completed!
                </span>
            `;

            setTimeout(() => {

                createPuzzle();

                showScreen("step4");

            }, 1000);

            return;
        }

        moveTarget();

    }
);


/* =====================================================
   PUZZLE
===================================================== */

function createPuzzle() {

    const grid =
        document.getElementById(
            "oddGrid"
        );

    const result =
        document.getElementById(
            "puzzleResult"
        );

    grid.innerHTML = "";

    result.textContent = "";

    const oddIndex =
        Math.floor(
            Math.random() * 9
        );

    for (let i = 0; i < 9; i++) {

        const tile =
            document.createElement(
                "button"
            );

        tile.className =
            "odd-tile";

        tile.textContent =
            i === oddIndex
                ? "◆"
                : "◇";

        tile.addEventListener(
            "click",
            () => {

                if (i === oddIndex) {

                    result.innerHTML = `
                        <span style="color:#79e7a7">
                            Correct! 👀
                        </span>
                    `;

                    setTimeout(() => {

                        showScreen("step5");

                    }, 900);

                } else {

                    result.innerHTML = `
                        <span style="color:#ff6d91">
                            Nope 😂 Try again.
                        </span>
                    `;

                }

            }
        );

        grid.appendChild(tile);
    }
}

createPuzzle();


/* =====================================================
   MIND READER
===================================================== */

const mindCards =
    document.querySelectorAll(
        ".mind-card"
    );

const mindResult =
    document.getElementById(
        "mindResult"
    );


mindCards.forEach(card => {

    card.addEventListener(
        "click",
        () => {

            const selected =
                card.dataset.card;

            mindResult.innerHTML = `

                I knew you'd pick
                <strong>${selected}</strong>. 😎

                <br><br>

                Wait...

                <br>

                You actually believed
                I could read your mind? 😂

            `;

            setTimeout(() => {

                showScreen("step6");

            }, 1800);

        }
    );

});


/* =====================================================
   FAKE END → FIRST COUNTDOWN
===================================================== */

document
    .getElementById("goodbyeButton")
    .addEventListener("click", () => {

        showScreen("countdownScreen");

        const display =
            document.getElementById(
                "countdownNumber"
            );

        const firstCountdown = [
            5,
            4,
            3,
            2,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ];

        let index = 0;

        display.textContent =
            firstCountdown[index];

        const firstTimer =
            setInterval(() => {

                index++;

                if (
                    index >=
                    firstCountdown.length
                ) {

                    clearInterval(
                        firstTimer
                    );

                    setTimeout(() => {

                        showMathFailMessage();

                    }, 700);

                    return;
                }

                display.textContent =
                    firstCountdown[index];

                display.style.animation =
                    "none";

                void display.offsetWidth;

                display.style.animation =
                    "countPulse .7s ease";

            }, 700);

    });


/* =====================================================
   FUNNY MATH FAIL
===================================================== */

function showMathFailMessage() {

    const screen =
        document.getElementById(
            "countdownScreen"
        );

    screen.innerHTML = `

        <div class="top-label">
            WAIT...
        </div>

        <div class="one-more-time">

            Ohh shit 😭

            <br>

            Ye accelator kaam Q nhi kar raha. 😂

        </div>

        <div
            class="eye-row"
            style="font-size:28px;"
        >
            😂 😂 😂
        </div>

        <p
            class="intro"
            style="margin-top:25px;"
        >
            Phir se start karte hain...
        </p>

    `;

    setTimeout(() => {

        restartCountdown();

    }, 2200);

}


/* =====================================================
   SECOND COUNTDOWN
===================================================== */

function restartCountdown() {

    const screen =
        document.getElementById(
            "countdownScreen"
        );

    screen.innerHTML = `

        <div class="top-label">
            OKAY... NOW FOR REAL
        </div>

        <div
            class="countdown-number"
            id="countdownNumber"
        >
            1
        </div>

    `;

    const display =
        document.getElementById(
            "countdownNumber"
        );

    const secondCountdown = [
        1,
        2,
        3,
        4,
        5,
        6,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        49,
        50,
        51,
        52,
        97,
        98,
        99,
        100
    ];

    let index = 0;

    display.textContent =
        secondCountdown[index];

    const secondTimer =
        setInterval(() => {

            index++;

            if (
                index >=
                secondCountdown.length
            ) {

                clearInterval(
                    secondTimer
                );

                setTimeout(() => {

                    showFinalCountdownMessage();

                }, 800);

                return;
            }

            display.textContent =
                secondCountdown[index];

            display.style.animation =
                "none";

            void display.offsetWidth;

            display.style.animation =
                "countPulse .10s ease";

        }, 650);

}


/* =====================================================
   COUNTDOWN FINISH
===================================================== */

function showFinalCountdownMessage() {

    const screen =
        document.getElementById(
            "countdownScreen"
        );

    screen.innerHTML = `

        <div class="top-label">
            YEAH!
        </div>

        <div class="one-more-time">
            Yeah! 😂
        </div>

        <div class="eye-row">
            👀 👀 👀
        </div>

        <p
            class="intro"
            style="margin-top:25px;"
        >
            Me maths class me me MAM ko dekhta ta
            es lye abi ye hal he...
        </p>

    `;

    setTimeout(() => {

        showSecondMeme();

    }, 2200);

}


/* =====================================================
   SECOND MEME + AUDIO
===================================================== */

function showSecondMeme() {

    showScreen("fakeMemeScreen");

    stopAllAudio();

    memeAudio2.currentTime = 0;

    memeAudio2
        .play()
        .catch(error => {

            console.log(
                "Second audio:",
                error
            );

        });

}


document
    .getElementById("afterFakeMeme")
    .addEventListener("click", () => {

        stopAllAudio();

        showScreen("step7");

    });


/* =====================================================
   STEP 7 → MEMORY BOOK
===================================================== */

document
    .getElementById("openBook")
    .addEventListener("click", () => {

        showScreen("step8");

        /* Start Memory Book Music */

        if (memoryMusic) {

            memoryMusic.currentTime = 0;

            memoryMusic
                .play()
                .catch(error => {

                    console.log(
                        "Memory music:",
                        error
                    );

                });

        }

        currentPage = 0;

        updateBook();

    });


/* =====================================================
   THREE PAGE MEMORY BOOK
===================================================== */

const pages = [

    {
        title:
            "From the beginning...",

        photo1:
            "b1.jpg",

        photo2:
            "b7.jpg",

        text:
            "Some people enter your life as friends. Somehow, you became family."

    },

    {

        title:
            "All these years...",

        photo1:
            "b3.jpg",

        photo2:
            "b4.jpg",

        text:
            "We've collected more memories, jokes and crazy moments than I could ever count."

    },

    {

        title:
            "And here's to what's next...",

        photo1:
            "b5.jpg",

        photo2:
            "b6.jpg",

        text:
            "No matter how much time passes, some bonds only get stronger. ❤️"

    }

];


let currentPage = 0;


/* =====================================================
   UPDATE MEMORY BOOK
===================================================== */

function updateBook() {

    const page =
        pages[currentPage];

    document
        .getElementById("pageIndicator")
        .textContent =
        `PAGE ${currentPage + 1} OF 3`;

    document
        .getElementById("bookTitle")
        .textContent =
        page.title;


    const photo1 =
        document.getElementById(
            "photo1"
        );

    const photo2 =
        document.getElementById(
            "photo2"
        );


    /* Reset animation */

    photo1.style.animation =
        "none";

    photo2.style.animation =
        "none";

    void photo1.offsetWidth;


    /* Use BD folder images */

    photo1.src =
        page.photo1;

    photo2.src =
        page.photo2;


    /* Image error check */

    photo1.onerror = function () {

        console.log(
            "Could not load:",
            page.photo1
        );

    };

    photo2.onerror = function () {

        console.log(
            "Could not load:",
            page.photo2
        );

    };


    /* Animation */

    photo1.style.animation =
        "photoReveal 1.8s ease both";

    photo2.style.animation =
        "photoReveal 1.8s ease .35s both";


    /* Text */

    document
        .getElementById("bookText")
        .textContent =
        page.text;


    /* Previous */

    const previous =
        document.getElementById(
            "previousPage"
        );

    previous.style.display =
        currentPage === 0
            ? "none"
            : "block";


    /* Next */

    const next =
        document.getElementById(
            "nextPage"
        );

    if (currentPage === 2) {

        next.textContent =
            "Open the final surprise →";

    } else {

        next.textContent =
            "Next Page →";

    }

}


/* =====================================================
   NEXT PAGE
===================================================== */

document
    .getElementById("nextPage")
    .addEventListener("click", () => {

        if (currentPage < 2) {

            currentPage++;

            updateBook();

        } else {

            /* Stop memory music before final wish */

            if (memoryMusic) {

                memoryMusic.pause();
                memoryMusic.currentTime = 0;

            }

            showBirthday();

        }

    });


/* =====================================================
   PREVIOUS PAGE
===================================================== */

document
    .getElementById("previousPage")
    .addEventListener("click", () => {

        if (currentPage > 0) {

            currentPage--;

            updateBook();

        }

    });


/* =====================================================
   BIRTHDAY REVEAL
===================================================== */

function showBirthday() {

    showScreen("finalWish");

    createConfetti(120);

}


/* =====================================================
   PARTY QUESTION
===================================================== */

document
    .getElementById("partyButton")
    .addEventListener("click", () => {

        showScreen("partyScreen");

    });


function partyAnswer() {

    const result =
        document.getElementById(
            "partyResult"
        );

    result.innerHTML = `

        😂 Excellent choice!

        <br>

        <strong>
            Party officially confirmed. ✅
        </strong>

        <br><br>

        Payment method:
        <strong>
            Friendship Credit™
        </strong>

        <br>

        Due date:
        <strong>
            Whenever I ask. 😎💸
        </strong>

        <br><br>

        I knew you'd choose wisely.
        😂

    `;

    createConfetti(80);

    setTimeout(() => {

        showScreen("finalEnd");

    }, 4000);

}


document
    .getElementById("yesOne")
    .addEventListener(
        "click",
        partyAnswer
    );


document
    .getElementById("yesTwo")
    .addEventListener(
        "click",
        partyAnswer
    );


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti(amount) {

    const container =
        document.createElement("div");

    container.style.position =
        "fixed";

    container.style.inset =
        "0";

    container.style.pointerEvents =
        "none";

    container.style.zIndex =
        "100";

    document.body.appendChild(
        container
    );


    for (let i = 0; i < amount; i++) {

        const piece =
            document.createElement(
                "span"
            );

        piece.style.position =
            "absolute";

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.top =
            "-20px";

        piece.style.width =
            "8px";

        piece.style.height =
            "14px";

        piece.style.background =
            `hsl(
                ${Math.random() * 360},
                85%,
                65%
            )`;

        piece.style.borderRadius =
            "2px";

        piece.style.transform =
            `rotate(
                ${Math.random() * 360}deg
            )`;

        piece.style.animation =
            `
                confettiFall
                ${3 + Math.random() * 2}s
                linear
                forwards
            `;

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        container.appendChild(
            piece
        );

    }


    setTimeout(() => {

        container.remove();

    }, 6000);

}


/* =====================================================
   CONFETTI ANIMATION
===================================================== */

const style =
    document.createElement("style");

style.textContent = `

@keyframes confettiFall {

    to {

        transform:
            translateY(110vh)
            rotate(720deg);

        opacity: 0;

    }

}

`;

document.head.appendChild(style);