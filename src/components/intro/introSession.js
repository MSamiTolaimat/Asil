const SEEN_KEY = "aseel-intro-seen";

export function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* Storage unavailable (e.g. private browsing): ignore */
  }
}
