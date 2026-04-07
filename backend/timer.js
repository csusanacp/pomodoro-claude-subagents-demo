let state = "focus";
let sessions = 0;

function nextSession() {
  if (state === "focus") {
    state = "break";
  } else {
    state = "focus";
    sessions++;
  }

  return { state, sessions };
}

function reset() {
  state = "focus";
  sessions = 0;
}

function getSessionCount() {
  return sessions;
}

module.exports = { nextSession, reset, getSessionCount };