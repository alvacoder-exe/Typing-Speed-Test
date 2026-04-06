const startButton = document.getElementById('start-button');
const goAgainButton = document.getElementById('go-again-button');
const inputArea = document.getElementById('input-area');

let data = {
  "easy": [
    {
      "id": "easy-1",
      "text": "The sun rose over the quiet town. Birds sang in the trees as people woke up and started their day. It was going to be a warm and sunny morning."
    },
    {
      "id": "easy-2",
      "text": "She walked to the store to buy some bread and milk. The shop was busy but she found what she needed quickly. On her way home, she saw a friend and waved."
    },
    {
      "id": "easy-3",
      "text": "The dog ran across the park chasing a ball. He was fast and loved to play. After a while, he got tired and lay down in the cool shade of a big oak tree."
    },
    {
      "id": "easy-4",
      "text": "I like to read books before I go to sleep. It helps me relax after a long day. My favorite stories are about adventure and travel to far away places."
    },
    {
      "id": "easy-5",
      "text": "The kitchen smelled of fresh coffee and toast. Mom was making breakfast while dad read the news. It was a normal morning in their small but cozy home."
    },
    {
      "id": "easy-6",
      "text": "We went to the beach last summer. The water was blue and the sand was warm. We built a big sand castle and looked for shells along the shore."
    },
    {
      "id": "easy-7",
      "text": "The cat sat on the window sill watching the rain. Drops fell down the glass one by one. She seemed happy to be inside where it was dry and warm."
    },
    {
      "id": "easy-8",
      "text": "My best friend lives next door to me. We play games together after school. Sometimes we ride our bikes around the block or sit and talk for hours."
    },
    {
      "id": "easy-9",
      "text": "Spring is my favorite time of year. Flowers start to bloom and the days get longer. I love to see the trees turn green again after the cold winter months."
    },
    {
      "id": "easy-10",
      "text": "The music played softly in the room. She closed her eyes and let the sounds wash over her. It was a simple song but it made her feel at peace."
    }
  ],
  "medium": [
    {
      "id": "medium-1",
      "text": "Learning a new skill takes patience and consistent practice. Whether you're studying a language, picking up an instrument, or mastering a sport, the key is to show up every day. Small improvements compound over time, and before you know it, you'll have made remarkable progress."
    },
    {
      "id": "medium-2",
      "text": "The old lighthouse had stood on the cliff for over a century, guiding sailors safely through treacherous waters. Its beam cut through the fog each night, a reassuring presence for those navigating the rocky coastline. Many storms had tested its structure, but it remained steadfast."
    },
    {
      "id": "medium-3",
      "text": "Coffee culture has evolved dramatically in recent decades. What was once a simple morning ritual has become an art form, with baristas crafting intricate latte designs and roasters sourcing beans from remote mountain villages. The humble cup of coffee now tells a global story."
    },
    {
      "id": "medium-4",
      "text": "Urban gardens are transforming city landscapes around the world. Residents are converting rooftops, balconies, and abandoned lots into thriving green spaces. These initiatives not only provide fresh produce but also create communities, reduce stress, and help combat the urban heat island effect."
    },
    {
      "id": "medium-5",
      "text": "The documentary explored how technology shapes our daily habits. From the moment we wake to an alarm on our phones to the podcasts we fall asleep to, digital tools have woven themselves into the fabric of modern life. The question is: are we in control?"
    },
    {
      "id": "medium-6",
      "text": "Traveling by train offers a unique perspective on the countryside. Unlike flying, which reduces landscapes to abstract patterns, rail journeys let you witness the gradual transitions between regions. You see farms give way to forests, and small towns emerge from rolling hills."
    },
    {
      "id": "medium-7",
      "text": "The chef believed that great cooking starts with quality ingredients. She visited local farmers each week, selecting vegetables at their peak ripeness. Her menu changed with the seasons, reflecting what the land offered. Diners appreciated the freshness they could taste in every bite."
    },
    {
      "id": "medium-8",
      "text": "Libraries have reinvented themselves for the digital age. Beyond lending books, they now offer coworking spaces, 3D printers, recording studios, and coding workshops. These community hubs have become places where people of all ages come to learn, create, and connect with others."
    },
    {
      "id": "medium-9",
      "text": "The architect designed buildings that worked with nature rather than against it. Large windows captured natural light, reducing the need for electricity. Green roofs absorbed rainwater and provided insulation. Her philosophy was simple: sustainable design should be beautiful, functional, and accessible to everyone."
    },
    {
      "id": "medium-10",
      "text": "Night markets come alive after sunset in cities across Asia. Vendors set up stalls selling everything from grilled skewers to handmade crafts. The air fills with enticing aromas and the buzz of conversation. Locals and tourists alike wander through, sampling street food and hunting for bargains."
    }
  ],
  "hard": [
    {
      "id": "hard-1",
      "text": "The philosopher's argument hinged on a seemingly paradoxical assertion: that absolute freedom, pursued without constraint, inevitably undermines itself. \"Consider,\" she wrote, \"how the libertarian ideal—when taken to its logical extreme—produces conditions in which the powerful dominate the weak, thereby eliminating freedom for the majority.\" Her critics dismissed this as sophistry; her supporters hailed it as profound."
    },
    {
      "id": "hard-2",
      "text": "Quantum entanglement—Einstein's \"spooky action at a distance\"—continues to perplex physicists and philosophers alike. When two particles become entangled, measuring one instantaneously affects the other, regardless of the distance separating them. This phenomenon doesn't violate relativity (no information travels faster than light), yet it challenges our intuitions about locality, causality, and the nature of reality itself."
    },
    {
      "id": "hard-3",
      "text": "The Renaissance polymath's correspondence reveals a mind of extraordinary breadth: in a single week's letters, he discussed astronomical observations, critiqued a colleague's architectural drawings, proposed improvements to the city's sewage system, and composed a sonnet for a patron's daughter. \"Specialization,\" he remarked wryly, \"is for insects.\" His contemporaries found him exhausting; posterity finds him inspirational."
    },
    {
      "id": "hard-4",
      "text": "Algorithmic trading has fundamentally restructured financial markets. High-frequency systems execute thousands of transactions per second, exploiting minute price discrepancies across exchanges. Critics argue this creates systemic fragility—the 2010 \"Flash Crash\" saw the Dow Jones plummet 1,000 points in minutes before recovering. Proponents counter that algorithms provide liquidity and reduce spreads, ultimately benefiting retail investors."
    },
    {
      "id": "hard-5",
      "text": "The biographer faced an ethical dilemma: her subject's private journals—recently discovered in an attic—contained revelations that would overturn his carefully cultivated public image. Should she publish them? \"Biography,\" she mused, \"exists in tension between truth-telling and respect for the dead.\" After months of deliberation, she chose disclosure, reasoning that sanitized history serves no one."
    },
    {
      "id": "hard-6",
      "text": "Microplastics have infiltrated virtually every ecosystem on Earth, from the Mariana Trench to Arctic ice cores. These polymer fragments—smaller than 5mm in diameter—originate from degrading consumer products, synthetic textiles, and industrial processes. Researchers have detected them in human blood, placental tissue, and breast milk; their long-term health implications remain disturbingly unclear. The ubiquity of plastic pollution represents an unprecedented experiment on planetary biology."
    },
    {
      "id": "hard-7",
      "text": "The conductor's interpretation of Mahler's Ninth Symphony emphasized its prophetic qualities—the premonition of catastrophe, the aching nostalgia for a world about to vanish. \"Mahler composed this knowing he was dying,\" she explained in the program notes, \"but he also intuited, somehow, that European civilization itself stood at the precipice.\" The orchestra's performance—hushed, trembling, transcendent—left the audience in stunned silence."
    },
    {
      "id": "hard-8",
      "text": "Constitutional scholars continue debating the \"counter-majoritarian difficulty\": how can judicial review—whereby unelected judges overturn legislation passed by democratic representatives—be reconciled with popular sovereignty? Some argue courts protect minority rights against tyrannical majorities; others contend this reasoning masks ideological preferences in neutral-sounding jurisprudence. The tension, perhaps, is irresolvable; democratic systems must balance competing values rather than optimize for any single principle."
    },
    {
      "id": "hard-9",
      "text": "The novelist's prose style—elliptical, fragmented, punctuated by abrupt temporal shifts—reflected her thematic preoccupations: memory's unreliability, identity's fluidity, the impossibility of objective narration. \"Every story,\" she declared in an interview, \"is simultaneously true and false; it reveals by concealing, illuminates by casting shadows.\" Critics accused her of obscurantism; she responded that clarity itself can be a form of deception."
    },
    {
      "id": "hard-10",
      "text": "The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic—all discovered in a single Mycenaean tomb—suggested commercial connections far more extensive than previously hypothesized. \"We've underestimated ancient peoples' navigational capabilities and their appetite for luxury goods,\" the lead researcher observed. \"Globalization isn't as modern as we assume.\""
    }
  ]
};
let currentText = '';
let startTime;
let timer;
let correctChars = 0;
let totalChars = 0;
let mode;
let personalBest = parseInt(localStorage.getItem('personalBest')) || 0;
let hasCompletedTest = localStorage.getItem('hasCompletedTest') === 'true';
let testStarted = false;

fetch('data.json')
  .then(response => response.json())
  .then(json => data = json);

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('text-section').style.display = 'none';
  document.getElementById('test-complete').style.display = 'none';
  updatePersonalBestDisplay();
  setInitialStats();
});

function setInitialStats() {
  const currentStats = document.querySelector('.current-stats');
  if (currentStats) {
    currentStats.querySelector('p:nth-child(1)').innerHTML = '<span style="color: grey">WPM:</span> 0';
    currentStats.querySelector('p:nth-child(2)').innerHTML = '<span style="color: grey">Accuracy:</span> 100%';
    currentStats.querySelector('p:nth-child(3)').innerHTML = '<span style="color: grey">Time:</span> 0:60';
  }
}

startButton.addEventListener('click', () => startTest(true));
goAgainButton.addEventListener('click', () => startTest(true));
inputArea.addEventListener('input', () => {
  if (!testStarted) {
    startTest(false);
  }
  updateStats();
});

document.getElementById('text-display').addEventListener('click', () => {
  if (!testStarted) {
    startTest(false);
  }
  inputArea.focus();
});

function startTest(forceNew = false) {
  if (testStarted && !forceNew) return;

  const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
  mode = document.querySelector('input[name="mode"]:checked').value;

  const texts = data[difficulty];
  const randomText = texts[Math.floor(Math.random() * texts.length)].text;
  currentText = randomText;

  document.getElementById('text-display').innerHTML = currentText.split('').map(char => `<span>${char}</span>`).join('');
  inputArea.value = '';
  inputArea.focus();

  startTime = Date.now();
  correctChars = 0;
  totalChars = 0;

  testStarted = true;
  if (mode === 'timed') {
    let timeLeft = 60;
    document.querySelector('.current-stats p:nth-child(3)').textContent = `Time: ${timeLeft}s`;
    timer = setInterval(() => {
      timeLeft--;
      document.querySelector('.current-stats p:nth-child(3)').textContent = `Time: ${timeLeft}s`;
      if (timeLeft <= 0) {
        endTest();
      }
    }, 1000);
  } else {
    document.querySelector('.current-stats p:nth-child(3)').textContent = 'Time: 0s';
  }

  // Hide start section, show text section
  document.getElementById('start-section').style.display = 'none';
  document.getElementById('text-section').style.display = 'block';
  document.getElementById('test-complete').style.display = 'none';
}

function updateStats() {
  const input = inputArea.value;
  totalChars = input.length;
  correctChars = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === currentText[i]) {
      correctChars++;
    }
  }

  const timeElapsed = (Date.now() - startTime) / 1000;
  const wpm = Math.round((correctChars / 5) / (timeElapsed / 60)) || 0;
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

  document.querySelector('.current-stats p:nth-child(1)').innerHTML =
  `WPM: <span style="color: lightblue">${wpm}</span>`;
  document.querySelector('.current-stats p:nth-child(2)').textContent = `Accuracy: ${accuracy}%`;
  document.querySelector('.current-stats p:nth-child(3)').textContent = `Time: ${mode === 'timed' ? Math.max(0, 60 - Math.round((Date.now() - startTime) / 1000)) : Math.round(timeElapsed)}s`;

  // Update text display colors
  const spans = document.querySelectorAll('#text-display span');
  for (let i = 0; i < spans.length; i++) {
    spans[i].classList.remove('correct', 'incorrect', 'current');
    if (i < input.length) {
      if (input[i] === currentText[i]) {
        spans[i].classList.add('correct');
      } else {
        spans[i].classList.add('incorrect');
      }
    } else if (i === input.length) {
      spans[i].classList.add('current');
    }
  }

  if (mode === 'passage') {
    document.querySelector('.current-stats p:nth-child(3)').textContent = `Time: ${Math.round(timeElapsed)}s`;
    if (totalChars === currentText.length) {
      endTest();
    }
  } else if (mode === 'timed') {
    if (totalChars === currentText.length) {
      endTest();
    }
  }
}

function endTest() {
  clearInterval(timer);
  // Show test complete
  document.getElementById('text-section').style.display = 'none';
  document.getElementById('test-complete').style.display = 'block';
  testStarted = false;

  // Update final stats
  const finalWpm = document.querySelector('.current-stats p:nth-child(1)').textContent;
  const finalAccuracy = document.querySelector('.current-stats p:nth-child(2)').textContent;
  document.querySelector('#test-complete p:nth-child(3)').textContent = finalWpm;
  document.querySelector('#test-complete p:nth-child(4)').textContent = finalAccuracy;

  // Characters correct/incorrect
  const incorrect = totalChars - correctChars;
  document.querySelector('#test-complete p:nth-child(5)').textContent = `Characters: ${correctChars}/${incorrect}`;

  // Update personal best
  const currentWpm = parseInt(finalWpm.split(' ')[1]);
  let oldPersonalBest = personalBest;
  if (currentWpm > personalBest) {
    personalBest = currentWpm;
    localStorage.setItem('personalBest', personalBest);
    updatePersonalBestDisplay();
  }

  // Determine message
  let message;
  let encouragementMessage;
  if (!hasCompletedTest) {
    message = "Baseline Established!";
    encouragementMessage = "Great start! Your baseline is set.";
    hasCompletedTest = true;
    localStorage.setItem('hasCompletedTest', 'true');
  } else if (currentWpm > oldPersonalBest) {
    message = "High Score Smashed!";
    encouragementMessage = "Amazing! You've smashed your high score!";
    confetti();
  } else {
    message = "Test Complete!";
    encouragementMessage = "Solid run. Keep pushing to beat your high score.";
  }
  document.querySelector('#test-complete h2').textContent = message;
  document.querySelector('#test-complete p:nth-child(2)').textContent = encouragementMessage;
}

function updatePersonalBestDisplay() {
  const personalBestElement = document.querySelector('.personal-best p');
  if (personalBestElement) {
    personalBestElement.textContent = `Personal best: ${personalBest} WPM`;
  }
}