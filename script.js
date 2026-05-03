const players = [
  p("MS Dhoni", "CSK", ["wicketkeeper", "finisher", "captain", "indian", "rightHandBat", "legend", "popular", "trophyWinner", "deathOvers"]),
  p("Virat Kohli", "RCB", ["topOrder", "anchor", "captain", "indian", "rightHandBat", "popular", "orangeCap", "chaseMaster"]),
  p("Rohit Sharma", "MI", ["opener", "captain", "indian", "rightHandBat", "popular", "trophyWinner", "powerplay"]),
  p("Jasprit Bumrah", "MI", ["fastBowler", "deathBowler", "indian", "rightArmPace", "popular", "yorker", "trophyWinner", "purpleCap"]),
  p("Hardik Pandya", "MI", ["allRounder", "finisher", "captain", "indian", "rightHandBat", "rightArmPace", "powerHitter", "popular"]),
  p("Ravindra Jadeja", "CSK", ["allRounder", "spinner", "leftHandBat", "indian", "leftArmSpin", "finisher", "popular", "trophyWinner"]),
  p("Ruturaj Gaikwad", "CSK", ["opener", "captain", "indian", "rightHandBat", "anchor", "orangeCap", "popular"]),
  p("Shivam Dube", "CSK", ["middleOrder", "leftHandBat", "indian", "powerHitter", "spinBasher"]),
  p("Matheesha Pathirana", "CSK", ["fastBowler", "deathBowler", "overseas", "rightArmPace", "slingy", "young"]),
  p("Rachin Ravindra", "CSK", ["allRounder", "opener", "leftHandBat", "overseas", "leftArmSpin", "young"]),
  p("Devon Conway", "CSK", ["opener", "wicketkeeper", "leftHandBat", "overseas", "anchor"]),
  p("Deepak Chahar", "CSK", ["fastBowler", "indian", "rightArmPace", "powerplay", "swingBowler"]),
  p("Shreyas Iyer", "KKR", ["topOrder", "captain", "indian", "rightHandBat", "anchor", "spinPlayer"]),
  p("Andre Russell", "KKR", ["allRounder", "finisher", "overseas", "rightHandBat", "rightArmPace", "powerHitter", "deathOvers", "popular"]),
  p("Sunil Narine", "KKR", ["allRounder", "spinner", "opener", "overseas", "leftHandBat", "mysterySpin", "popular"]),
  p("Rinku Singh", "KKR", ["finisher", "middleOrder", "leftHandBat", "indian", "powerHitter", "deathOvers", "popular"]),
  p("Varun Chakravarthy", "KKR", ["spinner", "indian", "mysterySpin", "middleOvers", "rightArmSpin"]),
  p("Mitchell Starc", "KKR", ["fastBowler", "deathBowler", "overseas", "leftArmPace", "popular", "yorker"]),
  p("Venkatesh Iyer", "KKR", ["allRounder", "topOrder", "leftHandBat", "indian", "mediumPace"]),
  p("Phil Salt", "KKR", ["opener", "wicketkeeper", "overseas", "rightHandBat", "powerplay"]),
  p("KL Rahul", "LSG", ["wicketkeeper", "opener", "captain", "indian", "rightHandBat", "anchor", "popular"]),
  p("Nicholas Pooran", "LSG", ["wicketkeeper", "middleOrder", "finisher", "leftHandBat", "overseas", "powerHitter"]),
  p("Marcus Stoinis", "LSG", ["allRounder", "middleOrder", "overseas", "rightHandBat", "mediumPace", "powerHitter"]),
  p("Ravi Bishnoi", "LSG", ["spinner", "indian", "legSpin", "young", "middleOvers"]),
  p("Mayank Yadav", "LSG", ["fastBowler", "indian", "rightArmPace", "young", "expressPace", "rare"]),
  p("Quinton de Kock", "LSG", ["opener", "wicketkeeper", "leftHandBat", "overseas", "powerplay"]),
  p("Ayush Badoni", "LSG", ["middleOrder", "finisher", "indian", "rightHandBat", "young", "rare"]),
  p("Shikhar Dhawan", "PBKS", ["opener", "captain", "leftHandBat", "indian", "anchor", "veteran"]),
  p("Liam Livingstone", "PBKS", ["allRounder", "middleOrder", "overseas", "rightHandBat", "powerHitter", "spinBowling"]),
  p("Sam Curran", "PBKS", ["allRounder", "leftHandBat", "overseas", "leftArmPace", "deathBowler", "young"]),
  p("Arshdeep Singh", "PBKS", ["fastBowler", "deathBowler", "leftArmPace", "indian", "yorker"]),
  p("Jitesh Sharma", "PBKS", ["wicketkeeper", "finisher", "rightHandBat", "indian", "powerHitter", "rare"]),
  p("Kagiso Rabada", "PBKS", ["fastBowler", "deathBowler", "overseas", "rightArmPace", "popular"]),
  p("Yashasvi Jaiswal", "RR", ["opener", "leftHandBat", "indian", "young", "powerplay", "popular"]),
  p("Sanju Samson", "RR", ["wicketkeeper", "captain", "topOrder", "rightHandBat", "indian", "popular"]),
  p("Jos Buttler", "RR", ["opener", "wicketkeeper", "overseas", "rightHandBat", "powerHitter", "orangeCap", "popular"]),
  p("Riyan Parag", "RR", ["middleOrder", "rightHandBat", "indian", "young", "spinBowling", "rare"]),
  p("Yuzvendra Chahal", "RR", ["spinner", "indian", "legSpin", "middleOvers", "popular", "purpleCap"]),
  p("Trent Boult", "RR", ["fastBowler", "leftArmPace", "overseas", "powerplay", "swingBowler"]),
  p("Shimron Hetmyer", "RR", ["finisher", "middleOrder", "leftHandBat", "overseas", "powerHitter", "deathOvers"]),
  p("Faf du Plessis", "RCB", ["opener", "captain", "overseas", "rightHandBat", "veteran", "powerplay"]),
  p("Glenn Maxwell", "RCB", ["allRounder", "middleOrder", "overseas", "rightHandBat", "powerHitter", "offSpin", "popular"]),
  p("Dinesh Karthik", "RCB", ["wicketkeeper", "finisher", "rightHandBat", "indian", "veteran", "deathOvers"]),
  p("Mohammed Siraj", "RCB", ["fastBowler", "rightArmPace", "indian", "powerplay", "popular"]),
  p("Rajat Patidar", "RCB", ["topOrder", "rightHandBat", "indian", "spinPlayer", "rare"]),
  p("Cameron Green", "RCB", ["allRounder", "topOrder", "rightHandBat", "overseas", "rightArmPace", "young"]),
  p("Pat Cummins", "SRH", ["fastBowler", "captain", "rightArmPace", "overseas", "lowerOrder", "popular"]),
  p("Travis Head", "SRH", ["opener", "leftHandBat", "overseas", "powerplay", "powerHitter", "popular"]),
  p("Abhishek Sharma", "SRH", ["opener", "leftHandBat", "indian", "young", "powerHitter", "leftArmSpin"]),
  p("Heinrich Klaasen", "SRH", ["wicketkeeper", "middleOrder", "finisher", "overseas", "rightHandBat", "spinBasher", "powerHitter"]),
  p("Bhuvneshwar Kumar", "SRH", ["fastBowler", "rightArmPace", "indian", "powerplay", "swingBowler", "veteran", "purpleCap"]),
  p("T Natarajan", "SRH", ["fastBowler", "deathBowler", "leftArmPace", "indian", "yorker", "rare"]),
  p("Rahul Tripathi", "SRH", ["topOrder", "rightHandBat", "indian", "aggressive", "rare"]),
  p("Shubman Gill", "GT", ["opener", "captain", "rightHandBat", "indian", "anchor", "orangeCap", "popular"]),
  p("Rashid Khan", "GT", ["spinner", "allRounder", "overseas", "legSpin", "lowerOrder", "popular", "mysterySpin"]),
  p("David Miller", "GT", ["finisher", "middleOrder", "leftHandBat", "overseas", "powerHitter", "deathOvers"]),
  p("Mohit Sharma", "GT", ["fastBowler", "deathBowler", "rightArmPace", "indian", "slowerBall", "rare", "purpleCap"]),
  p("Sai Sudharsan", "GT", ["topOrder", "leftHandBat", "indian", "young", "anchor", "rare"]),
  p("Rahul Tewatia", "GT", ["allRounder", "finisher", "leftHandBat", "indian", "legSpin", "rare"]),
  p("Rishabh Pant", "DC", ["wicketkeeper", "captain", "middleOrder", "leftHandBat", "indian", "finisher", "popular"]),
  p("David Warner", "DC", ["opener", "leftHandBat", "overseas", "veteran", "powerplay", "orangeCap", "popular"]),
  p("Axar Patel", "DC", ["allRounder", "spinner", "leftHandBat", "leftArmSpin", "indian", "finisher"]),
  p("Kuldeep Yadav", "DC", ["spinner", "leftArmSpin", "indian", "middleOvers", "popular"]),
  p("Prithvi Shaw", "DC", ["opener", "rightHandBat", "indian", "powerplay", "aggressive", "rare"]),
  p("Mukesh Kumar", "DC", ["fastBowler", "rightArmPace", "indian", "deathBowler", "rare"]),
  p("Ishan Kishan", "MI", ["opener", "wicketkeeper", "leftHandBat", "indian", "powerplay", "popular"]),
  p("Suryakumar Yadav", "MI", ["middleOrder", "rightHandBat", "indian", "360Hitter", "popular", "spinBasher"]),
  p("Tilak Varma", "MI", ["middleOrder", "leftHandBat", "indian", "young", "anchor"]),
  p("Tim David", "MI", ["finisher", "middleOrder", "rightHandBat", "overseas", "powerHitter", "deathOvers"]),
  p("Piyush Chawla", "MI", ["spinner", "legSpin", "indian", "veteran", "middleOvers", "rare"])
];

const questions = [
  choiceQ(
    "primaryRole",
    "First reveal: what is your player's main IPL identity?",
    "This is the master filter. Once I know the main role, I can ask smarter batting, bowling, keeping, and all-rounder questions.",
    [
      choice("Batsman", ["opener", "topOrder", "middleOrder", "finisher", "anchor", "powerHitter", "leftHandBat", "rightHandBat"], ["fastBowler", "spinner"], "Batsman"),
      choice("Bowler", ["fastBowler", "spinner", "deathBowler", "powerplay", "middleOvers", "leftArmPace", "rightArmPace", "legSpin", "leftArmSpin", "mysterySpin", "yorker"], ["wicketkeeper", "opener", "topOrder"], "Bowler"),
      choice("Wicket keeper", ["wicketkeeper"], ["fastBowler", "spinner"], "Keeper"),
      choice("All-rounder", ["allRounder"], ["wicketkeeper"], "All-rounder"),
      choice("Not sure", [], [], "Unknown")
    ],
    "core"
  ),
  choiceQ(
    "battingZone",
    "Where does your player usually create batting impact?",
    "Batting position separates openers, anchors, middle-order hitters, and finishers.",
    [
      choice("Opener", ["opener", "powerplay"], ["middleOrder", "finisher"], "Opening"),
      choice("Top order", ["topOrder", "anchor"], ["deathBowler"], "Top order"),
      choice("Middle order", ["middleOrder", "spinBasher"], ["opener"], "Middle"),
      choice("Finisher", ["finisher", "deathOvers", "powerHitter"], ["opener", "anchor"], "Finisher"),
      choice("Not a batter", ["fastBowler", "spinner"], ["opener", "topOrder", "middleOrder", "finisher"], "Bowling role"),
      choice("Don't know", [], [], "Unknown")
    ],
    "batting"
  ),
  choiceQ(
    "bowlingStyle",
    "If your player bowls, what kind of bowler are they?",
    "Bowling type is a huge shortcut because pace, spin, and death specialists rarely overlap.",
    [
      choice("Fast bowler", ["fastBowler", "rightArmPace", "leftArmPace"], ["spinner"], "Pace"),
      choice("Spinner", ["spinner", "legSpin", "leftArmSpin", "mysterySpin"], ["fastBowler"], "Spin"),
      choice("Death bowler", ["deathBowler", "yorker"], ["opener", "wicketkeeper"], "Death overs"),
      choice("Part-time bowler", ["allRounder", "spinBowling", "mediumPace", "offSpin"], ["deathBowler"], "Part-time"),
      choice("Doesn't bowl much", ["opener", "topOrder", "wicketkeeper"], ["fastBowler", "spinner", "allRounder"], "Non-bowler"),
      choice("Don't know", [], [], "Unknown")
    ],
    "bowling"
  ),
  choiceQ(
    "handProfile",
    "Which hand clue fits your player best?",
    "Handedness and bowling angle eliminate many lookalike players.",
    [
      choice("Left-hand batter", ["leftHandBat"], ["rightHandBat"], "LHB"),
      choice("Right-hand batter", ["rightHandBat"], ["leftHandBat"], "RHB"),
      choice("Left-arm bowler", ["leftArmPace", "leftArmSpin"], ["rightArmPace", "rightArmSpin"], "Left-arm"),
      choice("Right-arm bowler", ["rightArmPace", "rightArmSpin", "legSpin", "offSpin"], ["leftArmPace", "leftArmSpin"], "Right-arm"),
      choice("Don't know", [], [], "Unknown")
    ],
    "identity"
  ),
  choiceQ(
    "teamMemory",
    "Which IPL team memory feels closest?",
    "Team association is one of the strongest human-memory clues in IPL guessing.",
    [
      teamChoice("CSK"), teamChoice("MI"), teamChoice("RCB"), teamChoice("KKR"), teamChoice("RR"),
      teamChoice("SRH"), teamChoice("GT"), teamChoice("DC"), teamChoice("LSG"), teamChoice("PBKS"),
      choice("Not sure", [], [], "Unknown")
    ],
    "team"
  ),
  choiceQ(
    "statusSignal",
    "What kind of fame signal does your player have?",
    "This separates legends, captains, award-level batters, and underrated rare picks.",
    [
      choice("Captain", ["captain"], [], "Captain"),
      choice("Orange Cap level", ["orangeCap", "anchor", "popular"], [], "Orange Cap"),
      choice("Purple Cap level", ["purpleCap", "deathBowler", "popular"], [], "Purple Cap"),
      choice("IPL trophy memory", ["trophyWinner", "popular"], [], "Champion"),
      choice("Very popular", ["popular"], ["rare"], "Popular"),
      choice("Less popular", ["rare", "young"], ["popular"], "Rare"),
      choice("Don't know", [], [], "Unknown")
    ],
    "identity"
  ),
  q("opener", "Does your player usually open the batting?", "This separates powerplay specialists from middle-order finishers."),
  q("wicketkeeper", "Is your player a wicketkeeper?", "This instantly removes most pure batters and bowlers."),
  q("captain", "Has your player captained an IPL side recently?", "Leadership is a strong identity clue for popular IPL stars."),
  q("finisher", "Is your player known as a finisher?", "This finds death-over batters who close matches under pressure."),
  q("fastBowler", "Is your player mainly a fast bowler?", "This splits pace bowlers away from batters, keepers, and spinners."),
  q("spinner", "Is your player mainly a spinner?", "This differentiates middle-over controllers from pace and batting profiles."),
  q("allRounder", "Is your player an all-rounder?", "This tests whether batting and bowling both matter to the profile."),
  q("leftHandBat", "Does your player bat left-handed?", "Batting hand removes a large chunk of similar role players."),
  q("overseas", "Is your player an overseas player?", "Nationality status is one of the fastest IPL filters."),
  q("indian", "Is your player Indian?", "This balances the overseas filter and improves confidence on local stars."),
  q("deathBowler", "Is your player trusted in the death overs as a bowler?", "This isolates yorker specialists and pressure pace bowlers."),
  q("powerHitter", "Is your player famous for big six-hitting?", "This separates explosive hitters from anchors and control bowlers."),
  q("young", "Is your player considered a young or rising IPL name?", "This helps rare mode find emerging players instead of only legends."),
  q("veteran", "Is your player a veteran with many IPL seasons?", "Experience narrows the field toward long-running IPL identities."),
  q("popular", "Is your player a very popular household name?", "This decides whether I should chase superstar priors or long-tail names."),
  q("leftArmPace", "Does your player bowl left-arm pace?", "This is a rare bowling signature and eliminates many right-arm pacers."),
  q("legSpin", "Is your player a leg-spinner?", "This identifies wicket-taking spin profiles."),
  q("mysterySpin", "Is your player known for mystery spin?", "This is a high-signal clue for unusual spin bowlers."),
  q("powerplay", "Is your player especially important in the powerplay?", "This distinguishes opening batters and new-ball swing bowlers."),
  q("orangeCap", "Has your player been strongly associated with Orange Cap level batting?", "This separates elite run-makers from support-role players."),
  q("purpleCap", "Has your player been strongly associated with Purple Cap level bowling?", "This identifies elite wicket-taking bowlers and separates them from support pacers."),
  q("trophyWinner", "Is your player strongly associated with IPL-winning teams?", "This connects the player to high-profile championship memories."),
  q("rare", "Would casual fans sometimes miss this player?", "This helps me switch from obvious stars to underrated names."),
  q("spinBasher", "Is your player especially strong against spin?", "This differentiates middle-order spin hitters from anchors and bowlers."),
  q("yorker", "Is the yorker a major part of your player's identity?", "This is a sharp clue for death-over pace specialists.")
];

const moods = [
  "I am getting closer. The dressing room clues are lining up.",
  "This one is tricky, but the probabilities are starting to talk.",
  "Let me think deeply. Your answers are changing the shape of the player pool.",
  "I can almost hear the stadium announcer now.",
  "Aha. That answer moved a few big names out of the spotlight."
];

const questionOpeners = [
  "I am seeing a flash from the pitch...",
  "The crystal is showing me a role clue...",
  "Listen carefully, this one can break the case...",
  "The stadium lights are pointing here...",
  "A risky question, but powerful..."
];

const answerReactions = {
  yes: [
    "That answer lit up the crystal. Big signal.",
    "Perfect. A few suspects just vanished.",
    "Good. I can feel the player profile getting sharper."
  ],
  no: [
    "Interesting. That removes a whole lane of players.",
    "A bold no. The model just changed direction.",
    "Nice. I am cutting away the wrong shadows."
  ],
  maybe: [
    "No worries, I will treat that as a soft clue.",
    "Maybe is useful too. I will lower certainty, not ignore it.",
    "That is exactly how real guessing works. I will adjust the confidence."
  ],
  unknown: [
    "No problem. I will skip the hard commitment and keep the field open.",
    "Unknown accepted. The spell becomes probabilistic.",
    "That is fine. I will ask around the uncertainty."
  ]
};

const state = {
  started: false,
  rareMode: false,
  currentQuestion: null,
  asked: [],
  answers: {},
  scores: new Map(),
  trail: [],
  hintFeatures: [],
  pendingReaction: ""
};

const $ = (id) => document.getElementById(id);
const els = {
  magician: $("magicianBtn"),
  moodBadge: $("moodBadge"),
  crystalText: $("crystalText"),
  answerGrid: $("answerGrid"),
  rareMode: $("rareMode"),
  roundLabel: $("roundLabel"),
  confidenceLabel: $("confidenceLabel"),
  questionText: $("questionText"),
  whyText: $("whyText"),
  moodLine: $("moodLine"),
  totalPlayers: $("totalPlayers"),
  remainingPlayers: $("remainingPlayers"),
  progressFill: $("progressFill"),
  eliminationText: $("eliminationText"),
  trailList: $("trailList"),
  candidateList: $("candidateList"),
  startBtn: $("startBtn"),
  skipBtn: $("skipBtn"),
  resetBtn: $("resetBtn"),
  mindRead: $("mindRead"),
  mindReadText: $("mindReadText"),
  hintRight: $("hintRight"),
  hintUnsure: $("hintUnsure"),
  dialog: $("guessDialog"),
  guessName: $("guessName"),
  guessReason: $("guessReason"),
  guessTags: $("guessTags"),
  correctBtn: $("correctBtn"),
  wrongBtn: $("wrongBtn"),
  wrongPanel: $("wrongPanel"),
  actualPlayer: $("actualPlayer"),
  similarityText: $("similarityText"),
  closeDialog: $("closeDialog")
};

function p(name, team, tags) {
  return { name, team, tags: new Set(tags) };
}

function q(tag, text, why) {
  return { tag, text, why, kind: "binary", phase: "adaptive" };
}

function choiceQ(tag, text, why, choices, phase) {
  return { tag, text, why, choices, phase, kind: "choice" };
}

function choice(label, yesTags, noTags, badge) {
  return { label, yesTags, noTags, badge };
}

function teamChoice(team) {
  return {
    label: team,
    yesTags: [],
    noTags: [],
    team,
    badge: team
  };
}

function resetGame() {
  state.started = false;
  state.currentQuestion = null;
  state.asked = [];
  state.answers = {};
  state.trail = [];
  state.hintFeatures = [];
  state.pendingReaction = "";
  els.mindRead.classList.add("hidden");
  els.wrongPanel.classList.add("hidden");
  if (els.dialog.open) els.dialog.close();
  initializeScores();
  setMagicianMood("idle", "Ready", "?");
  renderOpening();
  renderIntelligence();
}

function initializeScores() {
  state.rareMode = els.rareMode.checked;
  state.scores = new Map(players.map((player) => {
    let score = 1;
    if (state.rareMode) score *= player.tags.has("rare") ? 1.6 : player.tags.has("popular") ? 0.72 : 1.05;
    return [player.name, score];
  }));
}

function recalculateScores() {
  const savedAnswers = { ...state.answers };
  initializeScores();
  Object.entries(savedAnswers).forEach(([tag, answer]) => {
    if (typeof answer === "object") applyChoiceAnswer(answer);
    else applyAnswer(tag, answer);
  });
}

function startGame() {
  state.started = true;
  initializeScores();
  state.asked = [];
  state.answers = {};
  state.trail = [];
  state.hintFeatures = [];
  state.pendingReaction = "";
  els.startBtn.textContent = "Make final guess";
  els.moodLine.textContent = state.rareMode
    ? "Rare mode on. I will avoid the obvious superstar trap."
    : "Picture your player clearly. I will follow the cricket fingerprints.";
  setMagicianMood("thinking", "Scanning", "...");
  nextQuestion();
}

function chooseQuestion() {
  const required = questions.find((item) => item.kind === "choice" && !state.asked.includes(item.tag) && shouldAskChoiceQuestion(item));
  if (required) return required;
  const top = rankedPlayers().slice(0, Math.min(18, players.length));
  const unanswered = questions.filter((item) => item.kind === "binary" && !state.asked.includes(item.tag) && shouldAskBinaryQuestion(item));
  let best = unanswered[0];
  let bestScore = -Infinity;

  for (const item of unanswered) {
    const yesWeight = top.reduce((sum, player) => sum + (player.tags.has(item.tag) ? getScore(player) : 0), 0);
    const totalWeight = top.reduce((sum, player) => sum + getScore(player), 0) || 1;
    const split = yesWeight / totalWeight;
    let information = 1 - Math.abs(0.5 - split) * 2;
    if (state.rareMode && ["rare", "young", "leftArmPace", "deathBowler", "mysterySpin"].includes(item.tag)) {
      information += 0.12;
    }
    if (information > bestScore) {
      bestScore = information;
      best = item;
    }
  }
  return best || questions.find((item) => !state.asked.includes(item.tag));
}

function shouldAskChoiceQuestion(question) {
  if (question.tag === "primaryRole") return true;
  if (question.tag === "battingZone") return answerSuggests(["Batsman", "Keeper", "All-rounder"]);
  if (question.tag === "bowlingStyle") return answerSuggests(["Bowler", "All-rounder"]) || topHasAny(["fastBowler", "spinner", "deathBowler"]);
  if (question.tag === "handProfile") return state.asked.includes("primaryRole");
  if (question.tag === "teamMemory") return state.asked.length >= 3;
  if (question.tag === "statusSignal") return state.asked.length >= 4;
  return true;
}

function shouldAskBinaryQuestion(question) {
  const role = state.answers.primaryRole?.badge;
  const tag = question.tag;
  if (role === "Batsman" && ["fastBowler", "spinner", "deathBowler", "leftArmPace", "legSpin", "mysterySpin", "yorker", "purpleCap"].includes(tag)) return false;
  if (role === "Bowler" && ["opener", "finisher", "orangeCap", "spinBasher"].includes(tag)) return false;
  if (role === "Keeper" && ["fastBowler", "spinner", "deathBowler", "leftArmPace", "legSpin", "mysterySpin", "yorker", "purpleCap"].includes(tag)) return false;
  return true;
}

function answerSuggests(badges) {
  return badges.includes(state.answers.primaryRole?.badge);
}

function topHasAny(tags) {
  return rankedPlayers().slice(0, 8).some((player) => tags.some((tag) => player.tags.has(tag)));
}

function nextQuestion() {
  if (shouldGuess()) {
    showGuess();
    return;
  }
  const question = chooseQuestion();
  state.currentQuestion = question;
  state.asked.push(question.tag);
  els.roundLabel.textContent = `Question ${state.asked.length}`;
  els.questionText.textContent = dramaticQuestion(question);
  els.whyText.textContent = `${question.why} It can eliminate about ${estimateElimination(question)}% of remaining possibilities.`;
  els.confidenceLabel.textContent = confidenceLabel();
  els.moodLine.textContent = state.pendingReaction || moods[state.asked.length % moods.length];
  state.pendingReaction = "";
  setMagicianMood(moodFromConfidence(), moodBadgeFromConfidence(), crystalFromConfidence());
  renderAnswerButtons(question);
  renderMindRead();
  renderIntelligence();
}

function estimateElimination(question) {
  const remaining = likelyPlayers();
  if (remaining.length < 2) return 0;
  if (question.kind === "choice") {
    const bestChoice = question.choices.reduce((best, item) => {
      const matched = remaining.filter((player) => choiceMatchesPlayer(item, player)).length;
      return matched > best.matched ? { item, matched } : best;
    }, { item: null, matched: 0 });
    return Math.round(((remaining.length - bestChoice.matched) / remaining.length) * 100);
  }
  const yes = remaining.filter((player) => player.tags.has(question.tag)).length;
  const no = remaining.length - yes;
  return Math.round((Math.min(yes, no) / remaining.length) * 100);
}

function answerCurrent(answer) {
  if (!state.started || !state.currentQuestion) return;
  pulseInterface();
  const before = likelyPlayers().length;
  const question = state.currentQuestion;
  const tag = question.tag;
  const answerValue = question.kind === "choice"
    ? question.choices[Number(answer)]
    : answer;
  state.answers[tag] = question.kind === "choice" ? answerValue : answer;
  if (question.kind === "choice") applyChoiceAnswer(answerValue);
  else applyAnswer(tag, answer);
  const after = likelyPlayers().length;
  state.trail.unshift({
    q: state.currentQuestion.text,
    answer: question.kind === "choice" ? answerValue.label : answer,
    before,
    after
  });
  if (answer === "maybe" || answer === "unknown" || answerValue?.badge === "Unknown") {
    setMagicianMood("unsure", "Adjusting", "~");
  } else {
    setMagicianMood("thinking", "Calculating", "...");
  }
  state.pendingReaction = question.kind === "choice"
    ? `Good. I will now ask like your player is closer to: ${answerValue.label}.`
    : randomLine(answerReactions[answer]);
  nextQuestion();
}

function applyAnswer(tag, answer) {
  for (const player of players) {
    const hasTag = player.tags.has(tag);
    let factor = 1;
    if (answer === "yes") factor = hasTag ? 1.23 : 0.54;
    if (answer === "no") factor = hasTag ? 0.54 : 1.15;
    if (answer === "maybe") factor = hasTag ? 1.06 : 0.94;
    if (answer === "unknown") factor = 0.995;
    if (state.rareMode && player.tags.has("rare")) factor *= 1.015;
    state.scores.set(player.name, getScore(player) * factor);
  }
}

function applyChoiceAnswer(answer) {
  for (const player of players) {
    let factor = 1;
    if (answer.team) {
      factor *= player.team === answer.team ? 1.75 : 0.78;
    }
    for (const tag of answer.yesTags) {
      factor *= player.tags.has(tag) ? 1.22 : 0.88;
    }
    for (const tag of answer.noTags) {
      factor *= player.tags.has(tag) ? 0.72 : 1.04;
    }
    if (!answer.team && answer.yesTags.length === 0 && answer.noTags.length === 0) {
      factor *= 0.995;
    }
    if (state.rareMode && player.tags.has("rare")) factor *= 1.01;
    state.scores.set(player.name, getScore(player) * factor);
  }
}

function choiceMatchesPlayer(answer, player) {
  if (answer.team) return player.team === answer.team;
  if (answer.yesTags.length === 0) return true;
  return answer.yesTags.some((tag) => player.tags.has(tag));
}

function renderMindRead() {
  const rank = rankedPlayers();
  const top = rank[0];
  if (!top || state.asked.length < 3 || state.asked.length % 3 !== 0) {
    els.mindRead.classList.add("hidden");
    return;
  }
  const readable = [
    ["finisher", "a finisher who loves pressure"],
    ["opener", "someone who attacks the powerplay"],
    ["wicketkeeper", "a wicketkeeper-batter"],
    ["deathBowler", "a death-over specialist"],
    ["spinner", "a spinner controlling the middle overs"],
    ["allRounder", "an all-rounder"],
    ["rare", "a less obvious IPL name"],
    ["captain", "a leader-type player"]
  ].find(([tag]) => top.tags.has(tag) && !state.hintFeatures.includes(tag));

  if (!readable) {
    els.mindRead.classList.add("hidden");
    return;
  }
  state.hintFeatures.push(readable[0]);
  els.mindReadText.textContent = `Mind reading illusion: I think you are thinking about ${readable[1]}. Am I right?`;
  els.mindRead.dataset.tag = readable[0];
  els.mindRead.classList.remove("hidden");
  setMagicianMood("confident", "I sense it", "!");
}

function applyHint(strength) {
  const tag = els.mindRead.dataset.tag;
  if (!tag) return;
  for (const player of players) {
    const hasTag = player.tags.has(tag);
    const factor = strength === "right" ? (hasTag ? 1.12 : 0.92) : (hasTag ? 0.98 : 1.01);
    state.scores.set(player.name, getScore(player) * factor);
  }
  els.mindRead.classList.add("hidden");
  els.moodLine.textContent = strength === "right"
    ? "Aha, the crystal reacted. I will trust that instinct."
    : "Interesting. I will keep that clue lighter and ask smarter.";
  setMagicianMood(strength === "right" ? "confident" : "unsure", strength === "right" ? "Locked clue" : "Soft clue", strength === "right" ? "!" : "~");
  renderIntelligence();
}

function shouldGuess() {
  const rank = rankedPlayers();
  if (state.asked.length < 5) return false;
  const top = getScore(rank[0]);
  const second = getScore(rank[1] || rank[0]);
  const confidence = top / (top + second);
  return confidence > 0.68 || state.asked.length >= 10 || likelyPlayers().length <= 3;
}

function showGuess() {
  const top = rankedPlayers()[0];
  setMagicianMood("guessing", "Final spell", top.team);
  els.guessName.textContent = top.name;
  els.guessReason.textContent = buildGuessReason(top);
  els.guessTags.innerHTML = "";
  [...top.tags].slice(0, 7).forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = labelTag(tag);
    els.guessTags.appendChild(span);
  });
  populateActualPlayers(top.name);
  els.wrongPanel.classList.add("hidden");
  els.moodLine.textContent = `Do not blink. My final spell points to ${top.name}.`;
  if (!els.dialog.open) els.dialog.showModal();
}

function buildGuessReason(player) {
  const matched = Object.entries(state.answers)
    .filter(([tag, answer]) => answer === "yes" && player.tags.has(tag))
    .map(([tag]) => labelTag(tag));
  const maybe = Object.entries(state.answers)
    .filter(([tag, answer]) => answer === "maybe" && player.tags.has(tag))
    .map(([tag]) => labelTag(tag));
  const choiceClues = Object.values(state.answers)
    .filter((answer) => typeof answer === "object" && answer.badge && answer.badge !== "Unknown")
    .map((answer) => answer.badge);
  const parts = matched.slice(0, 3);
  choiceClues.slice(0, 2).forEach((clue) => parts.unshift(clue));
  if (maybe[0]) parts.push(`soft clue: ${maybe[0]}`);
  return parts.length
    ? `I chose this player because your strongest clues point toward ${parts.join(", ")}.`
    : "The probability map points here after balancing your yes, no, maybe, and unknown answers.";
}

function populateActualPlayers(excludeName) {
  els.actualPlayer.innerHTML = "";
  players
    .filter((player) => player.name !== excludeName)
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((player) => {
      const option = document.createElement("option");
      option.value = player.name;
      option.textContent = `${player.name} (${player.team})`;
      els.actualPlayer.appendChild(option);
    });
}

function explainSimilarity() {
  const guessed = rankedPlayers()[0];
  const actual = players.find((player) => player.name === els.actualPlayer.value);
  if (!guessed || !actual) return;
  const shared = [...guessed.tags].filter((tag) => actual.tags.has(tag)).map(labelTag);
  const strongest = shared.slice(0, 3);
  els.similarityText.textContent = strongest.length
    ? `Ah, ${actual.name} is similar to ${guessed.name} because both match ${strongest.join(", ")}. That is why the model leaned that way.`
    : `${actual.name} and ${guessed.name} sit far apart in the player map, so I would ask more role-specific questions next time.`;
}

function rankedPlayers() {
  return [...players].sort((a, b) => getScore(b) - getScore(a));
}

function getScore(player) {
  return state.scores.get(player.name) || 1;
}

function likelyPlayers() {
  const rank = rankedPlayers();
  const topScore = getScore(rank[0] || players[0]);
  return rank.filter((player) => getScore(player) >= topScore * 0.36);
}

function confidenceLabel() {
  const rank = rankedPlayers();
  const top = getScore(rank[0]);
  const second = getScore(rank[1] || rank[0]);
  const confidence = Math.round((top / (top + second)) * 100);
  if (confidence < 54) return "Confidence forming";
  if (confidence < 62) return `${confidence}% signal`;
  return `${confidence}% confident`;
}

function renderOpening() {
  els.answerGrid.innerHTML = "";
  els.answerGrid.classList.remove("answer-grid-wide");
  els.startBtn.textContent = "Start reading";
  els.roundLabel.textContent = "Ready";
  els.confidenceLabel.textContent = "Confidence warming up";
  els.questionText.textContent = "Think of an IPL player. I will read the dressing room clues.";
  els.whyText.textContent = "I will ask adaptive questions, show eliminations live, and explain why each clue matters.";
  els.moodLine.textContent = "Tap me anytime during the game. I react to your answers and confidence.";
}

function renderIntelligence() {
  const total = players.length;
  const remaining = likelyPlayers().length;
  els.totalPlayers.textContent = total;
  els.remainingPlayers.textContent = remaining;
  els.progressFill.style.width = `${Math.max(4, Math.round(((total - remaining) / total) * 100))}%`;
  els.eliminationText.textContent = state.started
    ? `Narrowing possibilities: ${total} -> ${remaining}. The model is weighing soft answers, not just deleting names.`
    : "Live elimination appears after the first answer.";

  els.trailList.innerHTML = "";
  state.trail.slice(0, 5).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.before} -> ${item.after} after "${item.answer}"`;
    els.trailList.appendChild(li);
  });

  els.candidateList.innerHTML = "";
  rankedPlayers().slice(0, 5).forEach((player) => {
    const pill = document.createElement("span");
    pill.className = "candidate-pill";
    pill.textContent = `${player.name} - ${Math.round(getScore(player) * 10) / 10}`;
    els.candidateList.appendChild(pill);
  });
}

function renderAnswerButtons(question) {
  els.answerGrid.innerHTML = "";
  const answers = question.kind === "choice"
    ? question.choices.map((item, index) => ({
        label: item.label,
        value: String(index),
        className: index % 4 === 0 ? "yes" : index % 4 === 1 ? "maybe" : index % 4 === 2 ? "unknown" : "no"
      }))
    : [
        { label: "Yes", value: "yes", className: "yes" },
        { label: "Maybe", value: "maybe", className: "maybe" },
        { label: "Don't know", value: "unknown", className: "unknown" },
        { label: "No", value: "no", className: "no" }
      ];

  els.answerGrid.classList.toggle("answer-grid-wide", question.kind === "choice" && answers.length > 6);
  answers.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `answer ${item.className}`;
    button.dataset.answer = item.value;
    button.textContent = item.label;
    button.addEventListener("click", () => answerCurrent(item.value));
    els.answerGrid.appendChild(button);
  });
}

function dramaticQuestion(question) {
  if (question.kind === "choice") {
    const opener = questionOpeners[(state.asked.length + question.tag.length) % questionOpeners.length];
    return `${opener} ${question.text}`;
  }
  const opener = questionOpeners[(state.asked.length + question.tag.length) % questionOpeners.length];
  const rewrites = {
    opener: "is your player the kind who walks out first and attacks the new ball?",
    wicketkeeper: "does your player wear the gloves behind the stumps?",
    captain: "has your player carried the captain's pressure in the IPL?",
    finisher: "does your player become dangerous when the chase reaches the final overs?",
    fastBowler: "does your player thunder in as a pace bowler?",
    spinner: "does your player trap batters with spin through the middle overs?",
    allRounder: "does your player hurt teams with both bat and ball?",
    leftHandBat: "does your player hold the bat left-handed?",
    overseas: "did your player come into the IPL as an overseas star?",
    indian: "is your player one of India's IPL names?",
    deathBowler: "would captains trust your player with the final over?",
    powerHitter: "does your player make six-hitting look almost unfair?",
    young: "is your player part of the new IPL generation?",
    veteran: "has your player survived many IPL seasons and still stayed relevant?",
    popular: "would even casual fans recognize your player quickly?",
    leftArmPace: "does your player bring the rare angle of left-arm pace?",
    legSpin: "does your player spin it away as a leg-spinner?",
    mysterySpin: "does your player hide the ball like a mystery spinner?",
    powerplay: "does your player do major damage in the powerplay?",
    orangeCap: "is your player linked with elite run-scoring seasons?",
    purpleCap: "is your player linked with elite wicket-taking seasons?",
    trophyWinner: "does your player smell like championship memories?",
    rare: "is this a clever, less obvious IPL pick?",
    spinBasher: "does your player attack spin like they already know the next ball?",
    yorker: "is the yorker one of your player's signature weapons?"
  };
  return `${opener} ${rewrites[question.tag] || question.text}`;
}

function moodFromConfidence() {
  const rank = rankedPlayers();
  const top = getScore(rank[0]);
  const second = getScore(rank[1] || rank[0]);
  const confidence = top / (top + second);
  if (confidence > 0.66) return "confident";
  if (confidence < 0.54 && state.asked.length > 2) return "thinking";
  return "thinking";
}

function moodBadgeFromConfidence() {
  const rank = rankedPlayers();
  const top = getScore(rank[0]);
  const second = getScore(rank[1] || rank[0]);
  const confidence = Math.round((top / (top + second)) * 100);
  if (confidence > 66) return "I know it";
  if (confidence > 58) return "Getting close";
  return "Thinking";
}

function crystalFromConfidence() {
  const rank = rankedPlayers();
  const top = getScore(rank[0]);
  const second = getScore(rank[1] || rank[0]);
  const confidence = Math.round((top / (top + second)) * 100);
  if (!state.started) return "?";
  if (confidence > 66) return "!";
  if (confidence > 58) return `${confidence}`;
  return "...";
}

function setMagicianMood(mood, badge, crystal) {
  const moods = ["idle", "thinking", "confident", "guessing", "celebrate", "unsure", "surprised"];
  moods.forEach((item) => els.magician.classList.remove(`magician-${item}`));
  els.magician.classList.add(`magician-${mood}`);
  els.moodBadge.textContent = badge;
  els.crystalText.textContent = crystal;
}

function pulseInterface() {
  document.body.classList.remove("answer-pulse");
  window.requestAnimationFrame(() => {
    document.body.classList.add("answer-pulse");
    window.setTimeout(() => document.body.classList.remove("answer-pulse"), 430);
  });
}

function randomLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function labelTag(tag) {
  return tag
    .replace(/([A-Z0-9])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}

document.querySelectorAll(".answer").forEach((button) => {
  button.addEventListener("click", () => answerCurrent(button.dataset.answer));
});

els.startBtn.addEventListener("click", () => {
  if (state.started) showGuess();
  else startGame();
});
els.skipBtn.addEventListener("click", () => {
  if (state.started) nextQuestion();
});
els.resetBtn.addEventListener("click", resetGame);
els.magician.addEventListener("click", () => {
  if (!state.started) {
    els.moodLine.textContent = "I am ready. Think of the player, then press Start reading.";
    setMagicianMood("celebrate", "Ready", "?");
    window.setTimeout(() => setMagicianMood("idle", "Ready", "?"), 800);
    return;
  }
  const top = rankedPlayers()[0];
  const remaining = likelyPlayers().length;
  els.moodLine.textContent = `Secret whisper: my strongest shadow is ${top.team}, but ${remaining} possibilities are still alive.`;
  setMagicianMood("surprised", "Whisper", top.team);
  window.setTimeout(() => setMagicianMood(moodFromConfidence(), moodBadgeFromConfidence(), crystalFromConfidence()), 1000);
});
els.rareMode.addEventListener("change", () => {
  if (!state.started) {
    initializeScores();
    renderIntelligence();
  } else {
    recalculateScores();
    els.moodLine.textContent = state.rareMode
      ? "Rare mode engaged mid-game. I am giving underrated clues more importance."
      : "Rare mode off. I am balancing back toward the full IPL pool.";
    setMagicianMood(state.rareMode ? "surprised" : "thinking", state.rareMode ? "Rare hunt" : "Full pool", state.rareMode ? "R" : "...");
    els.confidenceLabel.textContent = confidenceLabel();
    renderIntelligence();
  }
});
els.hintRight.addEventListener("click", () => applyHint("right"));
els.hintUnsure.addEventListener("click", () => applyHint("unsure"));
els.correctBtn.addEventListener("click", () => {
  els.guessReason.textContent = "Perfect. The probability spell landed cleanly.";
  els.wrongPanel.classList.add("hidden");
  els.moodLine.textContent = "Yes. I knew the player was hiding there.";
  setMagicianMood("celebrate", "Nailed it", "WIN");
});
els.wrongBtn.addEventListener("click", () => {
  els.wrongPanel.classList.remove("hidden");
  els.moodLine.textContent = "Interesting. Tell me the real player and I will explain the similarity.";
  setMagicianMood("unsure", "Learning", "~");
  explainSimilarity();
});
els.actualPlayer.addEventListener("change", explainSimilarity);
els.closeDialog.addEventListener("click", resetGame);

initializeScores();
setMagicianMood("idle", "Ready", "?");
renderOpening();
renderIntelligence();
