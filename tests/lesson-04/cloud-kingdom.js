let powerUp = "Mushroom";
let effect = ""


if (powerUp === "Mushroom"){
    effect = "Mario become super!";
} else if(powerUp === "flower"){
    effect =  "Mario can shoot fireballs!";
} else if (powerUp === "Star"){
    effect = "Mario is invincible!";
} else if (powerUp === "None"){
    effect = "Mario is normal";
} else {
    effect = "Unknown powerup";
};

console.log(effect);

