const footballTeam ={
  team: "Nepal",
  year: 2026,
  headCoach: "Pramis Raya",
  players: [{name: "PramisRaya", position: "forward", isCaptain: true}, {name: "ramisaya", position: "midfielder", isCaptain: false},{name: "TechnoHord", position: "defender", isCaptain: false},{name: "Checkvolter", position: "goalkeeper", isCaptain: false}]
};

const teamName = document.getElementById("team");
const year = document.getElementById("year");
const headCoach = document.getElementById("head-coach");
const filterTeam = document.getElementById("players");
const players = document.querySelector("#player-cards");

teamName.innerText = footballTeam.team;
year.innerText = footballTeam.year;
headCoach.innerText = footballTeam.headCoach;

function changeIntoHTML(players){
  return players.map((player) => 
    `<div class="player-card">
  <h2>${player.isCaptain ? "(Captain)" : ""} ${player.name}</h2>
  <p>Position: ${player.position}</p>
</div>`
  ).join("");
}
function filterPlayer(players,value){
  return 
}

function findPlayer(value){
  const filtered = footballTeam.players.filter((player) => value === player.position);
    players.innerHTML = changeIntoHTML(filtered);
}

filterTeam.addEventListener("change",(event) => {
  if(event.target.value === "all"){
    players.innerHTML = changeIntoHTML(footballTeam.players);
  } else {
    findPlayer(event.target.value);
  }

});

