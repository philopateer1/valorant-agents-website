async function dataFetch() {
  try {
    let url = "https://valorant-api.com/v1/agents/";
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("can't reach the data ;(");
    }

    let data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

async function dataManipulation(agents) {
  try {
    let data = await agents;
    let agentData = await data.data;
    agentData.forEach((agent) => {
      let {
        displayName: displayName,
        isPlayableCharacter: playable,
        role: role,
        displayIcon = displayIcon,
      } = agent;
      if (playable == false) {
        return;
      } else {
        let card = document.createElement("div");
        let name = document.createElement("h1");
        name.textContent = displayName;
        let roleH = document.createElement("h2");
        roleH.textContent = role?.displayName;
        let characterImg = document.createElement("img");
        characterImg.src = displayIcon;
        let roleImg = document.createElement("img");
        roleImg.src = role?.displayIcon;
        roleImg.style.width = "3rem";
        roleImg.style.height = "3rem";

        card.classList.add("card", role?.displayName);
        card.append(characterImg, name, roleH, roleImg);
        let body = document.querySelector("body");
        body.append(card);

        let duelistBtn = document.getElementById("duelist");
        let sentinelBtn = document.getElementById("sentinel");
        let initiatorBtn = document.getElementById("initiator");
        let controllerBtn = document.getElementById("controller");
        let allBtn = document.getElementById("all");
        duelistBtn.addEventListener("click", () => {
          if (
            card.classList.contains("Initiator") ||
            card.classList.contains("Sentinel") ||
            card.classList.contains("Controller")
          ) {
            card.classList.add("invisible");
          } else {
            card.classList.remove("invisible");
          }
        });
        sentinelBtn.addEventListener("click", () => {
          if (
            card.classList.contains("Initiator") ||
            card.classList.contains("Duelist") ||
            card.classList.contains("Controller")
          ) {
            card.classList.add("invisible");
          } else {
            card.classList.remove("invisible");
          }
        });
        initiatorBtn.addEventListener("click", () => {
          if (
            card.classList.contains("Sentinel") ||
            card.classList.contains("Duelist") ||
            card.classList.contains("Controller")
          ) {
            card.classList.add("invisible");
          } else {
            card.classList.remove("invisible");
          }
        });
        controllerBtn.addEventListener("click", () => {
          if (
            card.classList.contains("Initiator") ||
            card.classList.contains("Duelist") ||
            card.classList.contains("Sentinel")
          ) {
            card.classList.add("invisible");
          } else {
            card.classList.remove("invisible");
          }
        });
        allBtn.addEventListener("click", () => {
          card.classList.remove("invisible");
        });
      }
    });
    let randomBtn = document.getElementById("randomChoose");
    randomBtn.addEventListener("click", async () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach((card) => card.classList.add("invisible"));

      const randomIndex = Math.floor(Math.random() * allCards.length);
      const selectedCard = allCards[randomIndex];

      selectedCard.classList.remove("invisible");
    });
  } catch (error) {
    console.error(error);
  }
}

dataManipulation(dataFetch());
