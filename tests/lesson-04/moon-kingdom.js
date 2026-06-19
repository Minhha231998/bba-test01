// Bài 1

let createCharacters = [
    {name: "Mr a", level: 5, health: 100},
    {name: "Mr b", level: 6, health: 300},
    {name: "Mr c", level: 7, health: 500},
    {name: "Mr a", level: 8, health: 700},
    {name: "Mr a", level: 9, health: 800},
];

let charactersPowerUp = createCharacters.map(char => {
    return {
        name: char.name.toUpperCase(),
        level: char.level * 2,
        health: char.health * 3
    };
});

let possibleWinners = charactersPowerUp.filter(char => char.health >= 1000);

console.log(possibleWinners);

//Bài 2

const players = [
    {name: "Mario", score: 1000},
    {name: "Luigi", score: 800},
    {name: "Peach", score: 1200},
    {name: "Luigi", score: 600},
    {name: "Jake Nguyen", score: 750}
];

function createLeaderBoard(players){
    let result = [];

    players.sort((a, b) => b.score - a.score);

    players.forEach((player, index) => {

        let rank = index + 1;
        let medal = "";
        if (rank === 1){
            medal = "🥇"
        } else if (rank === 2){
            medal = "🥈"
        } else if (rank === 3){
            medal = "🥉"
        } else {
            medal = ""
        };

        let line = `${medal} ${rank}. ${player.name} - ${player.score} pts`;
        result.push(line);
    });

    return result 
}

console.log(createLeaderBoard(players));
