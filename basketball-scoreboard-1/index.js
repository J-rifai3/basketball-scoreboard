let homePointsEl = document.getElementById("home-pnts")
let guestPointsEl = document.getElementById("guest-pnts")
let homeLeaderEl = document.getElementById("home-leader")
let guestLeaderEl = document.getElementById("guest-leader")
let homePoints = 0;
let guestPoints = 0;

function increasePnts(num, team) {
  if (team === "home") {
    homePoints += num;
    homePointsEl.textContent = homePoints;
  } else if (team === "guest") {
    guestPoints += num;
    guestPointsEl.textContent = guestPoints;
  }
  
  if (homePoints > guestPoints) {
    homeLeaderEl.textContent = "Winning!";
    guestLeaderEl.textContent = "Losing...";
    homeLeaderEl.classList.add("winning");
    homeLeaderEl.classList.remove("losing");
    guestLeaderEl.classList.remove("winning");
    guestLeaderEl.classList.add("losing");
  } else if (homePoints < guestPoints) {
    homeLeaderEl.textContent = "Losing...";
    guestLeaderEl.textContent = "Winning!";
    homeLeaderEl.classList.remove("winning");
    homeLeaderEl.classList.add("losing");
    guestLeaderEl.classList.add("winning");
    guestLeaderEl.classList.remove("losing");
  } else {
    homeLeaderEl.textContent = "Tied";
    guestLeaderEl.textContent = "Tied";
    homeLeaderEl.classList.remove("winning");
    homeLeaderEl.classList.remove("losing");
    guestLeaderEl.classList.remove("winning");
    guestLeaderEl.classList.remove("losing");
    
  }
}

function reset() {
    homePoints = 0;
    homePointsEl.textContent = homePoints;
    guestPoints = 0;
    guestPointsEl.textContent = guestPoints;
    homeLeaderEl.textContent = "Tied";
    guestLeaderEl.textContent = "Tied";
    homeLeaderEl.classList.remove("winning");
    homeLeaderEl.classList.remove("losing");
    guestLeaderEl.classList.remove("winning");
    guestLeaderEl.classList.remove("losing");
    
}