// Character background and lore for the Game Information page (#006).
// Display text only: nothing here changes the game. Keyed by the character's
// name in CHARACTERS (src/data.ts). Empty lists show "Coming soon" on the page.

export interface Source {
  title: string;
  url?: string; // web address, when the source has one
}

export interface CharacterLore {
  background: string[]; // paragraphs: who they are, where they come from, their household
  commuting: string[]; // paragraphs: what commuting in Metro Manila is like for them
  sources: Source[];
}

export const LORE: Record<string, CharacterLore> = {
  Student: { background: [], commuting: [], sources: [] },
  Worker: { background: [], commuting: [], sources: [] },
  PWD: { background: [], commuting: [], sources: [] },
};
