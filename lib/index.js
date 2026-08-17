// dsh-workspace-dock — host half.
// This plugin's work is browser-surface (the left rail + sidebar filtering),
// so the host half is a no-op cordis plugin that only satisfies the entry
// contract. All state lives in the browser half (lib/client.js).

export const name = "workspace-dock";
export const inject = [];

export function apply() {
  // intentionally empty: no host services needed
}
