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
    let id = 0
    agentData.forEach((agent) => {
      id += 1;
      let {displayName: displayName,isPlayableCharacter: playable,role : role,displayIcon = displayIcon} = agent;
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

        card.className = "card";
        card.append(characterImg,name, roleH);
        let body = document.querySelector("body");
        body.append(card);
      }
    });
  } catch (error) {
    console.error(error);
  }
}

dataManipulation(dataFetch());
