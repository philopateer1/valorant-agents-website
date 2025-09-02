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

// Debounce function to limit rapid calls
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

async function dataManipulation(agents) {
  try {
    let data = await agents;
    let agentData = await data.data;
    let agentsMap = {}; // Store agent data for modal

    agentData.forEach((agent, index) => {
      let {
        displayName : displayName,
        isPlayableCharacter : playable,
        description : description,
        role : role,
        displayIcon : displayIcon,
        abilities : abilities
      } = agent;

      if (playable == false) {
        return;
      } else {
        let card = document.createElement("div");
        card.setAttribute('data-agent-index', index); // For identifying agent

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

        // Store agent data
        agentsMap[index] = { displayName, description, role: role?.displayName, abilities };
      }
    });

    // Filter button event listeners (moved outside loop)
    let duelistBtn = document.getElementById("duelist");
    let sentinelBtn = document.getElementById("sentinel");
    let initiatorBtn = document.getElementById("initiator");
    let controllerBtn = document.getElementById("controller");
    let allBtn = document.getElementById("all");

    duelistBtn.addEventListener("click", () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach(card => {
        if (card.classList.contains("Initiator") || card.classList.contains("Sentinel") || card.classList.contains("Controller")) {
          card.classList.add("invisible");
        } else {
          card.classList.remove("invisible");
        }
      });
    });

    sentinelBtn.addEventListener("click", () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach(card => {
        if (card.classList.contains("Initiator") || card.classList.contains("Duelist") || card.classList.contains("Controller")) {
          card.classList.add("invisible");
        } else {
          card.classList.remove("invisible");
        }
      });
    });

    initiatorBtn.addEventListener("click", () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach(card => {
        if (card.classList.contains("Sentinel") || card.classList.contains("Duelist") || card.classList.contains("Controller")) {
          card.classList.add("invisible");
        } else {
          card.classList.remove("invisible");
        }
      });
    });

    controllerBtn.addEventListener("click", () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach(card => {
        if (card.classList.contains("Initiator") || card.classList.contains("Duelist") || card.classList.contains("Sentinel")) {
          card.classList.add("invisible");
        } else {
          card.classList.remove("invisible");
        }
      });
    });

    allBtn.addEventListener("click", () => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach(card => card.classList.remove("invisible"));
    });

    // Random button with debouncing
    let randomBtn = document.getElementById("randomChoose");
    const debouncedRandom = debounce(() => {
      const allCards = document.querySelectorAll(".card");
      allCards.forEach((card) => card.classList.add("invisible"));

      const randomIndex = Math.floor(Math.random() * allCards.length);
      const selectedCard = allCards[randomIndex];

      selectedCard.classList.remove("invisible");
    }, 300); // 300ms debounce

    randomBtn.addEventListener("click", debouncedRandom);

    // Store agentsMap globally for modal use
    window.agentsMap = agentsMap;
  } catch (error) {
    console.error(error);
  }
}

// Function to close modal
function closeModal() {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.classList.remove('active');
  });
}

// Function to open specific modal
function openModal(modal) {
  modal.classList.add('active');
  const modalContent = modal.querySelector('.modal-content');
  if (modalContent) {
    modalContent.scrollTop = 0;
  }
}

// Add click event to cards to open modal
document.addEventListener('click', (e) => {
  // Close modal when clicking on close button
  if (e.target.classList.contains('close')) {
    closeModal();
    return;
  }

  // Close modal when clicking outside modal content
  if (e.target.classList.contains('modal')) {
    closeModal();
    return;
  }

  // Open modal when clicking on card
  if (e.target.closest('.card') && !e.target.closest('.modal-content')) {
    const card = e.target.closest('.card');
    const agentIndex = card.getAttribute('data-agent-index');
    if (agentIndex !== null && window.agentsMap[agentIndex]) {
      const agent = window.agentsMap[agentIndex];
      // Update modal content
      document.getElementById('modal-title').textContent = agent.displayName;
      document.getElementById('modal-role').textContent = agent.role;
      document.getElementById('modal-description').textContent = agent.description;
      const abilitiesContainer = document.getElementById('abilities-container');
      abilitiesContainer.innerHTML = '';
      agent.abilities.forEach(ability => {
        let abilityElement = document.createElement("div");
        abilityElement.innerHTML = `<h3>${ability.slot}</h3><strong>${ability.displayName}</strong>: ${ability.description}`;
        abilitiesContainer.appendChild(abilityElement);
      });
      // Open the modal
      openModal(document.getElementById('modal'));
    }
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

dataManipulation(dataFetch());
