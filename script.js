{// Endre kalenderåret til et tall, null eller "auto" for inneværende år.
const calendarYear = 2026;
// Sett til false før publisering for å låse lukene til riktig dato.
const testingMode = true;

// Skriv inn spørsmål og fasit for hver luke. En tom fasit gjør luken inaktiv.
const questions = {
  1: { question: "Hva er 2 + 2?", answer: "4" },
  2: { question: "Hva er 3 + 3?", answer: "6" },
  3: { question: "Skriv spørsmål 3 her", answer: "" },
  4: { question: "Skriv spørsmål 4 her", answer: "" },
  5: { question: "Skriv spørsmål 5 her", answer: "" },
  6: { question: "Skriv spørsmål 6 her", answer: "" },
  7: { question: "Skriv spørsmål 7 her", answer: "" },
  8: { question: "Skriv spørsmål 8 her", answer: "" },
  9: { question: "Skriv spørsmål 9 her", answer: "" },
  10: { question: "Skriv spørsmål 10 her", answer: "" },
  11: { question: "Skriv spørsmål 11 her", answer: "" },
  12: { question: "Skriv spørsmål 12 her", answer: "" },
  13: { question: "Skriv spørsmål 13 her", answer: "" },
  14: { question: "Skriv spørsmål 14 her", answer: "" },
  15: { question: "Skriv spørsmål 15 her", answer: "" },
  16: { question: "Skriv spørsmål 16 her", answer: "" },
  17: { question: "Skriv spørsmål 17 her", answer: "" },
  18: { question: "Skriv spørsmål 18 her", answer: "" },
  19: { question: "Skriv spørsmål 19 her", answer: "" },
  20: { question: "Skriv spørsmål 20 her", answer: "" },
  21: { question: "Skriv spørsmål 21 her", answer: "" },
  22: { question: "Skriv spørsmål 22 her", answer: "" },
  23: { question: "Skriv spørsmål 23 her", answer: "" },
  24: { question: "Skriv spørsmål 24 her", answer: "" }
};

Object.assign(questions, {
  1: { question: "Hvilket år ble Hæhre grunnlagt?", answer: "1974" },
  2: { question: "Hvor mange minutter lenger er et døgn på Mars enn på jorden?", answer: "40" },
  3: { question: "Hva er verdens største pattedyr?", answer: "Blåhval" },
  4: { question: "Hvilket kjemisk grunnstoff har symbolet Au?", answer: "Gull" },
  7: { question: "Hva gjør planter grønne?", answer: "Klorofyll" },
  8: { question: "Hvor høyt er Norges høyeste fjell Galdhøpiggen?", answer: "2469" },
  9: { question: "Før fotball-VM i 2026, hvilket år var Norge sist med i VM?", answer: "1998" },
  10: { question: "Hvor mange ansatte er det i Hæhre nå?", answer: "" },
  11: { question: "Hvor mye er et snes?", answer: "20" },
  14: { question: "Hvilket dyr er verdens største fugl?", answer: "Struts" },
  15: { question: "Hvilken bokstav i alfabetet starter ikke en stat i USA på?", answer: "Q" },
  16: { question: "Hvilket år landet mennesket på månen for første gang?", answer: "1969" },
  17: { question: "Hvor mange hjerter har en blekksprut?", answer: "3" },
  18: { question: "Hvilken frukt deler mennesker omtrent halvparten av genene sine med?", answer: "Banan" },
});

questions[10].answer = "1126";

// Bytt ut eksempelnavnene med navnene til deltakerne.
const participants = ["Anders Haug Aadalen", "Anders Kjærstad", "Ann-Christin Gjerdalen", "Anne Margrethe Horsrud", "Bengt Magnussen", "Brynjar Thorsby", "Camila Salvesen Ly", "Christer Giske",
  "Dan Robert Granerud",
  "Eline Victoria Granerud",
  "Elisabeth Holsbrekken",
  "Erik Sääf",
  "Espen Holte",
  "Even Stavnesli",
  "Frida Kulstad",
  "Gabriel Skjærpe",
  "Gjermund Dahl",
  "Gudmund Roen",
  "Halvor Rønneberg Bruun",
  "Hanna Svan",
  "Heidi Mørkhagen Wikøren",
  "Heiki Smestad",
  "Helene Bjerknæs Nilsen",
  "Helene Hyllestad",
  "Henrik Roll Karlsen",
  "Herman Winther",
  "Håvard Tronsen",
  "Irene Lysebo Sveva",
  "Isabell Frodesen",
  "Jan Wilhelm Skogsrud",
  "Jens Onshuus",
  "Joël Biedermann",
  "Johan Fjell",
  "Jone Barsauskaite",
  "Jonny Madsen",
  "Julian Brevig",
  "Julie Bergem-Bak",
  "Julie Kvalø Holmboe",
  "Jørn Kristiansen",
  "Jørn Steig",
  "Kai Frøyslid",
  "Kristian Nygård",
  "Kristján Einarsson",
  "Lars Christian K. Skjelvan",
  "Lene Christina Storli",
  "Lisa Cathrine Amundsen",
  "Madelen Mørk Frydenlund",
  "Malene Rosenberg",
  "Marita Grønvold",
  "Marius Fladmark Holta",
  "Marius Hæhre Ødegaard",
  "Marius Lien Killi",
  "Martha Stisen",
  "Martin Melander",
  "Martin Rundhaug Vister",
  "Martin Swan Nilsen",
  "Mathias Nordlien",
  "Mathilde Meberg Helle",
  "Mille Bakken Nerigård",
  "Mohamed Shihab",
  "Morten Engebretsen",
  "Morten Husby Sande",
  "Morten Kiran",
  "Nicolay Aarum",
  "Nils Anders Holte",
  "Nils Smetbak",
  "Nina Jakobsen",
  "Ole Bjarte Fylkesnes",
  "Per Jørgensveen",
  "Petter Brandtzæg",
  "Petter Nordby",
  "Ragni Sørensen",
  "Randi Hermann",
  "Rolf Wilhelm Engerud Lode",
  "Romeo Apetrei-Thomassen",
  "Simon Fjeldvær",
  "Sondre Tobias Wegger",
  "Stig Morten Hardeland",
  "Tania Kaur Walia",
  "Thomas Akselberg Sæve",
  "Thomas Jonsebråten",
  "Thor Gunnar Hansen",
  "Tor Sundset",
  "Tore Venåsen",
  "Torgeir Moen",
  "Trond Simensrud",
  "Trude Kristiansen",
  "Yasin Rafiq",
  "Åge Abrahamsen"];

const year = calendarYear === null || calendarYear === "auto"      
  ? new Date().getFullYear()
  : Number(calendarYear);
const storageKey = `julekalenderquiz-${year}`;
const participantStorageKey = `julekalenderquiz-${year}-participants`;
const doorsLockedStorageKey = `julekalenderquiz-${year}-doors-locked`;
const today = new Date();
const calendarGrid = document.getElementById("calendar-grid");
const calendarView = document.getElementById("calendar-view");
const singlePackageView = document.getElementById("single-package-view");
const quizView = document.getElementById("quiz-view");
const leaderboardView = document.getElementById("leaderboard-view");
const singlePackageStage = document.getElementById("single-package-stage");
const singlePackageLabel = document.getElementById("single-package-label");
const singlePackageHint = document.getElementById("single-package-hint");
const openSinglePackageButton = document.getElementById("open-single-package");
const openFullCalendarButton = document.getElementById("open-full-calendar");
const openLockButton = document.getElementById("open-lock");
const lockModal = document.getElementById("lock-modal");
const lockForm = document.getElementById("lock-form");
const lockCodeInput = document.getElementById("lock-code");
const lockError = document.getElementById("lock-error");
const lockHeading = document.getElementById("lock-heading");
const lockDescription = document.getElementById("lock-description");
const lockSubmitButton = document.getElementById("lock-submit");
const cancelLockButton = document.getElementById("cancel-lock");
const notice = document.getElementById("notice");
const resetCode = "1973";
const resetModal = document.getElementById("reset-modal");
const resetForm = document.getElementById("reset-form");
const resetCodeInput = document.getElementById("reset-code");
const resetError = document.getElementById("reset-error");
const openResetButton = document.getElementById("open-reset");
const cancelResetButton = document.getElementById("cancel-reset");
const answerForm = document.getElementById("answer-form");
const participantPicker = document.getElementById("participant-picker");
const participantInput = document.getElementById("participant-name");
const participantOptions = document.getElementById("participant-options");
const participantToggle = document.getElementById("participant-toggle");
const answerInput = document.getElementById("answer-input");
const answerResult = document.getElementById("answer-result");
const submitButton = document.getElementById("submit-answer");
const questionText = document.getElementById("question-text");
const dateLine = document.getElementById("date-line");
const views = [calendarView, singlePackageView, quizView, leaderboardView];
let answers = [];
let currentDoor = null;
let quizReturnView = calendarView;
let leaderboardReturnView = calendarView;
let doorsLocked = localStorage.getItem(doorsLockedStorageKey) === "true";
let returnTimer = null;
let isOpening = false;
let activeParticipantIndex = -1;
let storageReady = Number.isInteger(year) && year >= 2000 && year <= 9999;

function showNotice(message) {
  if (message.includes("allerede besvart")) {
    hideNotice();
    return;
  }
  notice.textContent = message;
  notice.hidden = false;
}

function hideNotice() {
  notice.textContent = "";
  notice.hidden = true;
}

function readAnswers() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some((item) =>
      !item || !Number.isInteger(item.door) || item.door < 1 || item.door > 24 ||
      typeof item.participant !== "string" || typeof item.correct !== "boolean" ||
      typeof item.answer !== "string" || typeof item.answeredAt !== "string"
    )) {
      throw new Error("Dataene har et ugyldig format.");
    }
    return parsed;
  } catch (error) {
    storageReady = false;
    showNotice(`Kan ikke lese lagrede svar. Svar er slått av for å beskytte dataene. ${error.message}`);
    return [];
  }
}

function saveAnswers(nextAnswers) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextAnswers));
    answers = nextAnswers;
    return true;
  } catch (error) {
    showNotice(`Svaret kunne ikke lagres i nettleseren. Prøv igjen. ${error.message}`);
    return false;
  }
}

function openResetModal() {
  resetError.hidden = true;
  resetError.textContent = "";
  resetCodeInput.value = "";
  resetModal.hidden = false;
  resetCodeInput.focus();
}

function closeResetModal() {
  resetModal.hidden = true;
}

function resetCalendar() {
  localStorage.removeItem(storageKey);
  localStorage.removeItem(participantStorageKey);
  answers = [];
  renderCalendar();
  renderLeaderboard();
  hideNotice();
  closeResetModal();
  document.querySelector(".top-menu")?.removeAttribute("open");
  showView(calendarView);
}

function openLockModal() {
  lockError.hidden = true;
  lockError.textContent = "";
  lockCodeInput.value = "";
  lockHeading.textContent = doorsLocked ? "Lås opp lukene" : "Lås lukene";
  lockDescription.textContent = doorsLocked
    ? "Skriv inn passordet for å låse opp alle lukene."
    : "Etter låsing kan bare dagens luke åpnes.";
  lockSubmitButton.textContent = doorsLocked ? "Lås opp lukene" : "Lås lukene";
  lockModal.hidden = false;
  lockCodeInput.focus();
}

function closeLockModal() {
  lockModal.hidden = true;
}

function updateLockButton() {
  openLockButton.textContent = doorsLocked ? "Lås opp lukene" : "Lås lukene";
}

function setDoorsLocked(locked) {
  doorsLocked = locked;
  if (locked) {
    localStorage.setItem(doorsLockedStorageKey, "true");
  } else {
    localStorage.removeItem(doorsLockedStorageKey);
  }
  renderCalendar();
  renderSinglePackage();
  updateLockButton();
  closeLockModal();
  closeTopMenu();
}

function loadCustomParticipants() {
  try {
    const saved = JSON.parse(localStorage.getItem(participantStorageKey) || "[]");
    if (!Array.isArray(saved)) return;
    for (const name of saved) {
      if (typeof name !== "string" || !name.trim()) continue;
      if (!participants.some((participant) => normalizedName(participant) === normalizedName(name))) {
        participants.push(name.trim().replace(/\s+/g, " "));
      }
    }
  } catch {
    // Egne navn er et tillegg; kalenderen skal fortsatt fungere uten dem.
  }
}

function saveCustomParticipant(name) {
  const cleanName = name.trim().replace(/\s+/g, " ");
  try {
    const saved = JSON.parse(localStorage.getItem(participantStorageKey) || "[]");
    const customNames = Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
    if (!customNames.some((item) => normalizedName(item) === normalizedName(cleanName))) {
      customNames.push(cleanName);
      localStorage.setItem(participantStorageKey, JSON.stringify(customNames));
    }
    if (!participants.some((participant) => normalizedName(participant) === normalizedName(cleanName))) {
      participants.push(cleanName);
    }
    return true;
  } catch (error) {
    showNotice(`Navnet kunne ikke lagres i nettleseren. ${error.message}`);
    return false;
  }
}

function normalizedName(name) {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("nb-NO");
}

function normalizedAnswer(answer) {
  return answer.trim().replace(/\s+/g, " ").toLocaleLowerCase("nb-NO");
}

const alternativeAnswers = {
  3: ["blåhval", "blåhvalen"],
  7: ["klorofyll", "klorofyl"],
  14: ["struts", "strutsen"],
  18: ["banan", "bananen"],
};

function answerIsCorrect(door, answer) {
  const acceptedAnswers = alternativeAnswers[door] || [questions[door].answer];
  return acceptedAnswers.some((acceptedAnswer) => normalizedAnswer(answer) === normalizedAnswer(acceptedAnswer));
}

function renderParticipantOptions(query = participantInput.value) {
  const search = normalizedName(query);
  const uniqueNames = new Map();
  for (const participant of participants) {
    const name = participant.trim().replace(/\s+/g, " ");
    const key = normalizedName(name);
    if (name && !uniqueNames.has(key)) uniqueNames.set(key, name);
  }
  const matches = [...uniqueNames.values()].filter((name) =>
    normalizedName(name).includes(search)
  );
  participantOptions.replaceChildren();
  activeParticipantIndex = -1;
  participantInput.removeAttribute("aria-activedescendant");

  if (matches.length === 0) {
    const queryName = query.trim().replace(/\s+/g, " ");
    if (queryName) {
      const option = document.createElement("li");
      option.className = "participant-option";
      option.setAttribute("role", "option");
      option.textContent = `Bruk «${queryName}» som nytt navn`;
      option.addEventListener("mousedown", (event) => event.preventDefault());
      option.addEventListener("click", () => selectParticipant(queryName));
      participantOptions.append(option);
    } else {
      const empty = document.createElement("li");
      empty.className = "participant-empty";
      empty.setAttribute("role", "presentation");
      empty.textContent = "Ingen navn funnet.";
      participantOptions.append(empty);
    }
    return;
  }

  for (const [index, name] of matches.entries()) {
    const option = document.createElement("li");
    option.id = `participant-option-${index}`;
    option.className = "participant-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(normalizedName(name) === normalizedName(participantInput.value)));
    option.textContent = name;
    option.addEventListener("mousedown", (event) => event.preventDefault());
    option.addEventListener("click", () => selectParticipant(name));
    participantOptions.append(option);
  }
}

function showParticipantOptions(query = participantInput.value) {
  renderParticipantOptions(query);
  participantOptions.hidden = false;
  participantInput.setAttribute("aria-expanded", "true");
  participantToggle.setAttribute("aria-expanded", "true");
}

function hideParticipantOptions() {
  participantOptions.hidden = true;
  participantInput.setAttribute("aria-expanded", "false");
  participantInput.removeAttribute("aria-activedescendant");
  participantToggle.setAttribute("aria-expanded", "false");
  activeParticipantIndex = -1;
}

function setActiveParticipant(index) {
  const options = [...participantOptions.querySelectorAll('[role="option"]')];
  if (options.length === 0) return;
  activeParticipantIndex = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => {
    option.classList.toggle("is-active", optionIndex === activeParticipantIndex);
  });
  const activeOption = options[activeParticipantIndex];
  participantInput.setAttribute("aria-activedescendant", activeOption.id);
  activeOption.scrollIntoView({ block: "nearest" });
}

function selectParticipant(name) {
  participantInput.value = name;
  participantInput.focus();
  hideParticipantOptions();
  updateParticipantNotice();
}

function findAnswer(door, name) {
  const key = normalizedName(name);
  return answers.find((item) => item.door === door && normalizedName(item.participant) === key);
}

function isDoorAvailable(door) {
  if (doorsLocked) {
    return today.getMonth() === 11 && today.getDate() === door;
  }
  return testingMode || today >= new Date(year, 11, door);
}

function formatToday() {
  return new Intl.DateTimeFormat("nb-NO", { dateStyle: "long" }).format(today);
}

function renderCalendar() {
  calendarGrid.replaceChildren();
  for (let door = 1; door <= 24; door += 1) {
    const button = document.createElement("button");
    const isAvailable = isDoorAvailable(door);
    button.type = "button";
    button.className = "door";
    button.dataset.door = String(door);
    button.disabled = !isAvailable;
    button.setAttribute("aria-label", `Luke ${door}, ${isAvailable ? "åpen" : "låst"}`);

    const box = document.createElement("span");
    box.className = "door-box";
    box.setAttribute("aria-hidden", "true");
    const lid = document.createElement("span");
    lid.className = "door-lid";
    const bow = document.createElement("span");
    bow.className = "door-bow";
    bow.setAttribute("aria-hidden", "true");
    const bowKnot = document.createElement("span");
    bowKnot.className = "door-bow-knot";
    bow.append(bowKnot);
    const stars = ["star-one", "star-two", "star-three"].map((position) => {
      const star = document.createElement("span");
      star.className = `door-star ${position}`;
      star.setAttribute("aria-hidden", "true");
      star.textContent = "✦";
      return star;
    });
    const number = document.createElement("span");
    number.className = "door-number";
    number.textContent = String(door);
    const status = document.createElement("span");
    status.className = "door-status";
    status.textContent = isAvailable ? "Åpen" : "🔒 Låst";

    button.append(box, lid, bow, ...stars, number, status);
    button.addEventListener("click", () => openDoor(door, button));
    calendarGrid.append(button);
  }
}

function getSinglePackageDoor() {
  if (today.getMonth() === 11 && today.getDate() >= 1 && today.getDate() <= 24) {
    return today.getDate();
  }
  return !doorsLocked && testingMode ? 1 : null;
}

function renderSinglePackage() {
  singlePackageStage.replaceChildren();
  const door = getSinglePackageDoor();
  if (door === null) {
    singlePackageLabel.textContent = "Dagens pakke";
    singlePackageHint.textContent = "Det er ingen kalenderluke i dag. Lukene åpnes fra 1. til 24. desember.";
    return;
  }

  singlePackageLabel.textContent = testingMode && (today.getMonth() !== 11 || today.getDate() > 24)
    ? `Testvisning · Luke ${door}`
    : `Luke ${door} · ${formatToday()}`;
  singlePackageHint.textContent = "Trykk på pakken for å åpne dagens spørsmål.";
  const source = calendarGrid.querySelector(`[data-door="${door}"]`);
  if (!source) return;
  const packageButton = document.createElement("button");
  packageButton.type = "button";
  packageButton.className = "door single-package-door";
  packageButton.disabled = source.disabled;
  packageButton.setAttribute("aria-label", `Åpne luke ${door}`);
  packageButton.append(...[...source.children].map((child) => child.cloneNode(true)));
  packageButton.addEventListener("click", () => openDoor(door, packageButton));
  singlePackageStage.append(packageButton);
}

function showView(view) {
  for (const section of views) section.hidden = section !== view;
}

function makeBurst(button) {
  if (!button) return;
  const rect = button.getBoundingClientRect();
  const burst = document.getElementById("gift-burst");
  burst.replaceChildren();
  burst.style.left = `${rect.left + rect.width / 2}px`;
  burst.style.top = `${rect.top + rect.height / 2}px`;
  for (let i = 0; i < 18; i += 1) {
    const flake = document.createElement("span");
    flake.className = "burst-flake";
    flake.style.setProperty("--drift-x", `${Math.round(Math.random() * 110 - 55)}px`);
    flake.style.setProperty("--drift-y", `${Math.round(Math.random() * 85 + 15)}px`);
    burst.append(flake);
  }
  window.setTimeout(() => burst.replaceChildren(), 800);
}

function openDoor(door, button) {
  if (!isDoorAvailable(door)) {
    if (doorsLocked) {
      const todaysDoor = today.getMonth() === 11 && today.getDate() >= 1 && today.getDate() <= 24
        ? today.getDate()
        : null;
      showNotice(todaysDoor === null
        ? "Det er ingen luke som kan åpnes i dag."
        : `I dag kan bare luke ${todaysDoor} åpnes.`);
      return;
    }
    showNotice(`Luke ${door} er låst til ${door}. desember ${year}.`);
    return;
  }
  if (isOpening) return;
  window.clearTimeout(returnTimer);
  hideNotice();
  isOpening = true;
  const packageButton = button || (!calendarView.hidden
    ? calendarGrid.querySelector(`[data-door="${door}"]`)
    : null);
  quizReturnView = singlePackageView.hidden ? calendarView : singlePackageView;
  const shouldAnimate = packageButton && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (shouldAnimate) {
    packageButton.classList.add("is-opening");
    makeBurst(packageButton);
  }
  window.setTimeout(() => {
    isOpening = false;
    if (shouldAnimate) packageButton.classList.remove("is-opening");
    currentDoor = door;
    displayQuestion(door);
    showView(quizView);
  }, shouldAnimate ? 950 : 0);
}

function displayQuestion(door) {
  const item = questions[door];
  const isConfigured = item && item.question.trim() && item.answer.trim() &&
    !item.question.toLocaleLowerCase("nb-NO").includes("skriv spørsmål");
  document.getElementById("quiz-day-label").textContent = `Luke ${door} · ${year}`;
  questionText.textContent = item.question;
  answerForm.reset();
  hideParticipantOptions();
  answerResult.hidden = true;
  answerResult.className = "answer-result";
  answerResult.replaceChildren();
  participantInput.disabled = false;
  participantToggle.disabled = false;
  answerInput.disabled = false;
  submitButton.disabled = false;
  submitButton.textContent = "Send svar";

  const previousAnswers = answers.filter((answer) => answer.door === door);
  if (!storageReady) {
    showNotice("Svar kan ikke registreres før lokal lagring virker.");
    submitButton.disabled = true;
  } else if (!isConfigured) {
    showNotice(`Spørsmålet for luke ${door} er ikke klart ennå. Legg inn spørsmål og riktig svar øverst i script.js.`);
    submitButton.disabled = true;
  } else if (previousAnswers.length > 0) {
    showNotice("Denne luka er allerede besvart. Velg navnet ditt for å sjekke om svaret ditt er registrert.");
  } else {
    hideNotice();
  }
  answerInput.focus();
}

function showResult(correct, response, alreadyAnswered) {
  answerResult.hidden = false;
  answerResult.className = `answer-result ${correct ? "is-correct" : "is-incorrect"}`;
  const title = document.createElement("span");
  title.className = "result-title";
  title.textContent = alreadyAnswered
    ? (correct ? "Gratulerer! Dette svaret er allerede registrert." : "Dette svaret er allerede registrert.")
    : (correct ? "Gratulerer!" : "Feil svar");
  answerResult.append(title);
  if (!correct) {
    const detail = document.createElement("span");
    detail.textContent = `Riktig svar: ${questions[currentDoor].answer}`;
    answerResult.append(detail);
  }
  if (alreadyAnswered) {
    const savedAnswer = document.createElement("p");
    savedAnswer.textContent = `Registrert svar: ${response}`;
    answerResult.append(savedAnswer);
  }
}

function participantHasAnswered(name) {
  return Boolean(currentDoor && name.trim() && findAnswer(currentDoor, name));
}

function updateParticipantNotice() {
  if (!currentDoor) return;
  const name = participantInput.value.trim();
  const existing = name ? findAnswer(currentDoor, name) : null;
  if (existing) {
    showNotice(`Du har allerede svart på luke ${currentDoor}. Du kan ikke svare flere ganger på samme luke.`);
    submitButton.disabled = true;
    return;
  }
  if (!storageReady) {
    showNotice("Svar kan ikke registreres før lokal lagring virker.");
    submitButton.disabled = true;
    return;
  }
  const item = questions[currentDoor];
  if (!item || !item.question.trim() || !item.answer.trim() ||
      item.question.toLocaleLowerCase("nb-NO").includes("skriv spørsmål")) {
    showNotice(`Spørsmålet for luke ${currentDoor} er ikke klart ennå. Legg inn spørsmål og riktig svar øverst i script.js.`);
    submitButton.disabled = true;
    return;
  }
  submitButton.disabled = false;
  const previousAnswers = answers.filter((answer) => answer.door === currentDoor);
  if (previousAnswers.length > 0) {
    showNotice("Denne luka er allerede besvart. Velg navnet ditt for å sjekke om svaret ditt er registrert.");
  } else {
    hideNotice();
  }
}

function renderLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const empty = document.getElementById("empty-leaderboard");
  list.replaceChildren();
  const people = new Map();
  for (const item of answers) {
    const key = normalizedName(item.participant);
    if (!people.has(key)) people.set(key, { name: item.participant, correct: 0, answered: 0 });
    const person = people.get(key);
    person.answered += 1;
    if (item.correct) person.correct += 1;
  }
  const sorted = [...people.values()].sort((a, b) =>
    b.correct - a.correct || a.name.localeCompare(b.name, "nb")
  );
  const topFive = sorted.slice(0, 5);
  empty.hidden = topFive.length > 0;
  for (const person of topFive) {
    const row = document.createElement("li");
    row.className = "leaderboard-row";
    const name = document.createElement("span");
    name.className = "leaderboard-name";
    name.textContent = person.name;
    const score = document.createElement("span");
    score.className = "leaderboard-score";
    score.textContent = String(person.correct);
    const count = document.createElement("span");
    count.className = "leaderboard-score";
    count.textContent = String(person.answered);
    row.append(name, score, count);
    list.append(row);
  }
}

function openTodaysDoor() {
  if (today.getMonth() !== 11 || today.getDate() > 24) {
    showNotice("Det er ingen luke for dagens dato. Kalenderlukene åpnes fra 1. til 24. desember.");
    return;
  }
  const door = today.getDate();
  if (!isDoorAvailable(door)) {
    showNotice(`Luke ${door} blir tilgjengelig ${door}. desember ${year}.`);
    return;
  }
  openDoor(door);
}

function initialize() {
  if (!storageReady) {
    showNotice("Kalenderåret må være et gyldig årstall, eller settes til null eller «auto» i script.js.");
  }
  answers = readAnswers();
  loadCustomParticipants();
  dateLine.textContent = `${formatToday()} · Julekalender ${year}`;
  participantOptions.replaceChildren();
  renderCalendar();
  renderLeaderboard();
  updateLockButton();
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    window.clearTimeout(returnTimer);
    hideNotice();
    if (button.dataset.view === "leaderboard") {
      leaderboardReturnView = button.closest("#single-package-view")
        ? singlePackageView
        : calendarView;
      renderLeaderboard();
      showView(leaderboardView);
    } else if (button.closest("#leaderboard-view")) {
      if (leaderboardReturnView === singlePackageView) renderSinglePackage();
      showView(leaderboardReturnView);
    } else if (button.closest("#quiz-view")) {
      if (quizReturnView === singlePackageView) renderSinglePackage();
      showView(quizReturnView);
    } else {
      showView(calendarView);
    }
  });
});

function closeTopMenu() {
  document.querySelector(".top-menu")?.removeAttribute("open");
}

openSinglePackageButton.addEventListener("click", () => {
  window.clearTimeout(returnTimer);
  hideNotice();
  renderSinglePackage();
  showView(singlePackageView);
  closeTopMenu();
});
openFullCalendarButton.addEventListener("click", () => {
  window.clearTimeout(returnTimer);
  hideNotice();
  showView(calendarView);
  closeTopMenu();
});
openLockButton.addEventListener("click", openLockModal);
cancelLockButton.addEventListener("click", closeLockModal);
lockModal.addEventListener("click", (event) => {
  if (event.target === lockModal) closeLockModal();
});
lockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (lockCodeInput.value !== resetCode) {
    lockError.textContent = "Feil passord. Prøv igjen.";
    lockError.hidden = false;
    lockCodeInput.select();
    return;
  }
  setDoorsLocked(!doorsLocked);
});
openResetButton.addEventListener("click", openResetModal);
cancelResetButton.addEventListener("click", closeResetModal);
resetModal.addEventListener("click", (event) => {
  if (event.target === resetModal) closeResetModal();
});
document.addEventListener("click", (event) => {
  const menu = document.querySelector(".top-menu");
  if (menu?.open && !menu.contains(event.target)) menu.removeAttribute("open");
});
resetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (resetCodeInput.value !== resetCode) {
    resetError.textContent = "Feil passord. Prøv igjen.";
    resetError.hidden = false;
    resetCodeInput.select();
    return;
  }
  resetCalendar();
});

participantInput.addEventListener("focus", () => showParticipantOptions());
participantInput.addEventListener("input", () => {
  updateParticipantNotice();
  if (!participantOptions.hidden) showParticipantOptions(participantInput.value);
});
participantInput.addEventListener("change", updateParticipantNotice);
participantInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (participantOptions.hidden) showParticipantOptions();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = activeParticipantIndex < 0
      ? (direction > 0 ? 0 : participantOptions.querySelectorAll('[role="option"]').length - 1)
      : activeParticipantIndex + direction;
    setActiveParticipant(nextIndex);
  } else if (event.key === "Enter" && !participantOptions.hidden && activeParticipantIndex >= 0) {
    event.preventDefault();
    const activeOption = participantOptions.querySelectorAll('[role="option"]')[activeParticipantIndex];
    if (activeOption) selectParticipant(activeOption.textContent);
  } else if (event.key === "Escape" && !participantOptions.hidden) {
    event.preventDefault();
    hideParticipantOptions();
  }
});

participantToggle.addEventListener("click", () => {
  if (participantOptions.hidden) {
    participantInput.focus();
    showParticipantOptions("");
  } else {
    hideParticipantOptions();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!participantPicker.contains(event.target)) hideParticipantOptions();
});

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentDoor || !storageReady) {
    showNotice("Svaret kan ikke registreres. Kontroller lagringen i nettleseren.");
    return;
  }
  const participant = participantInput.value.trim().replace(/\s+/g, " ");
  const answer = answerInput.value.trim().replace(/\s+/g, " ");
  if (!participant) {
    showNotice("Skriv inn navnet ditt.");
    participantInput.focus();
    return;
  }
  const selectedName = participants.find((name) => normalizedName(name) === normalizedName(participant)) || participant;
  const isNewParticipant = !participants.some((name) => normalizedName(name) === normalizedName(selectedName));
  if (isNewParticipant && !saveCustomParticipant(selectedName)) {
    participantInput.focus();
    return;
  }
  if (!selectedName) {
    showNotice("Velg et navn fra deltakerlisten før du sender svaret.");
    participantInput.focus();
    return;
  }
  if (participantHasAnswered(selectedName)) {
    showNotice(`${selectedName} har allerede svart på luke ${currentDoor}.`);
    return;
  }
  if (!answer) {
    showNotice("Skriv inn et svar før du sender.");
    answerInput.focus();
    return;
  }
  const correct = answerIsCorrect(currentDoor, answer);
  const record = {
    door: currentDoor,
    participant: selectedName.trim().replace(/\s+/g, " "),
    answer,
    correct,
    answeredAt: new Date().toISOString()
  };
  const nextAnswers = [...answers, record];
  if (!saveAnswers(nextAnswers)) return;
  hideNotice();
  showResult(correct, answer, false);
  participantInput.disabled = true;
  participantToggle.disabled = true;
  answerInput.disabled = true;
  submitButton.disabled = true;
  renderCalendar();
  renderLeaderboard();
  window.clearTimeout(returnTimer);
  returnTimer = window.setTimeout(() => {
    if (quizReturnView === singlePackageView) renderSinglePackage();
    showView(quizReturnView);
    currentDoor = null;
  }, 3000);
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
  const isActivatingControl = target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement;
  if (event.key === "Enter" && !event.repeat && !isTyping && !isActivatingControl) {
    event.preventDefault();
    openTodaysDoor();
  }
});

function createSnowfall() {
  const snowfall = document.getElementById("snowfall");
  for (let i = 0; i < 70; i += 1) {
    const flake = document.createElement("span");
    const size = Math.random() * 4 + 2;
    flake.className = "snowflake";
    flake.style.left = `${Math.random() * 98}%`;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.animationDuration = `${Math.random() * 12 + 10}s`;
    flake.style.animationDelay = `${Math.random() * -20}s`;
    snowfall.append(flake);
  }
}

initialize();
createSnowfall();

}
