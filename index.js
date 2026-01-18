
let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let homeScoreCount = 0

function addOneHome() {
    homeScoreCount += 1
    homeScore.textContent = homeScoreCount
}
function addTwoHome() {
    homeScoreCount += 2
    homeScore.textContent = homeScoreCount
}
function addThreeHome() {
    homeScoreCount += 3
    homeScore.textContent = homeScoreCount
}

let guestScoreCount = 0

function addOneGuest() {
    guestScoreCount += 1
    guestScore.textContent = guestScoreCount
}
function addTwoGuest() {
    guestScoreCount += 2
    guestScore.textContent = guestScoreCount
}
function addThreeGuest() {
    guestScoreCount += 3
    guestScore.textContent = guestScoreCount
}


function homePenalty() {
    homeScoreCount -= 1
    homeScore.textContent = homeScoreCount
}

function guestPenalty() {
    guestScoreCount -= 1
    guestScore.textContent = guestScoreCount
}

function newGame() {
    homeScoreCount = 0
    guestScoreCount = 0
    homeScore.textContent = 0
    guestScore.textContent = 0
}
