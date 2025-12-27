let clicks = 0;

const creeper = document.getElementById("creeper");
const gameScreen = document.getElementById("gameScreen");
const explosionScreen = document.getElementById("explosionScreen");
const birthdayScreen = document.getElementById("birthdayScreen");

creeper.addEventListener("click", () => {
  clicks++;

  if (clicks === 2) {
    // Show explosion
    gameScreen.style.display = "none";
    explosionScreen.style.display = "block";

    // Show birthday screen after explosion
    setTimeout(() => {
      explosionScreen.style.display = "none";
      birthdayScreen.style.display = "flex";
      birthdayScreen.style.flexDirection = "column";
      birthdayScreen.style.justifyContent = "center";
      birthdayScreen.style.alignItems = "center";
    }, 1500);
  }
});
