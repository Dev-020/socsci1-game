// Character profiles and lore for the Game Information page (#006, #018, #020).
// Display text only: nothing here changes the game. Keyed by the character's
// name in CHARACTERS (src/data.ts). An empty string or list shows "Coming soon."
// on the page, so the team can fill the fields one at a time.

export interface Source {
  title: string;
  url?: string; // web address, when the source has one
}

// Who the character is as a person (#020), written by the team.
export interface CharacterProfile {
  nickname?: string; // optional; shown under the name when filled
  hook: string; // one line on the character's card in Characters & Lore
  quote: string; // something they would say
  age: string;
  occupation: string; // school or work
  home: string; // where they live, and who with
  route: string; // their daily commute, door to door
  carries: string[]; // what's in their bag
  typicalDay: string[]; // paragraphs
  likes: string[];
  dislikes: string[];
  worries: string[];
}

export interface CharacterLore {
  profile: CharacterProfile;
  background: string[]; // paragraphs: who they are, where they come from, their household (#018)
  commuting: string[]; // paragraphs: what commuting in Metro Manila is like for them (#018)
  sources: Source[]; // real-world sources for the background and commuting (#018)
}

// Fill each field with the team's writing. Leave "" or [] for anything not
// written yet. The optional nickname can be added as nickname: "...".
export const LORE: Record<string, CharacterLore> = {
  Student: {
    profile: {
      hook: "",
      quote: "",
      age: "",
      occupation: "",
      home: "",
      route: "",
      carries: [],
      typicalDay: [],
      likes: [],
      dislikes: [],
      worries: [],
    },
    background: [],
    commuting: [],
    sources: [],
  },
  Worker: {
    profile: {
      hook: "",
      quote: "",
      age: "",
      occupation: "",
      home: "",
      route: "",
      carries: [],
      typicalDay: [],
      likes: [],
      dislikes: [],
      worries: [],
    },
    background: [],
    commuting: [],
    sources: [],
  },
  // The PWD is a PWD student: a student with a disability (owner, 2026-12-06).
  PWD: {
    profile: {
      hook: "",
      quote: "",
      age: "",
      occupation: "",
      home: "",
      route: "",
      carries: [],
      typicalDay: [],
      likes: [],
      dislikes: [],
      worries: [],
    },
    background: [],
    commuting: [],
    sources: [],
  },
};
