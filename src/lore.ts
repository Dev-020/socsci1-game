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
  background: string[]; // paragraphs: who they are, where they come from, their household, and (optional) their daily commute told as their own story (#018, #026)
  sources: Source[]; // real-world sources behind the background (#018)
}

// Fill each field with the team's writing. Leave "" or [] for anything not
// written yet. The optional nickname can be added as nickname: "...".
// The profiles and backgrounds come from the team's finalized masterlist (#027);
// each hook is the character's quote. Daily route and sources aren't written yet.
export const LORE: Record<string, CharacterLore> = {
  Student: {
    profile: {
      nickname: "Bea",
      hook: "“Life's too short to worry about what everyone thinks. Besides, I have places to be, outfits to wear, and a life to live!”",
      quote: "“Life's too short to worry about what everyone thinks. Besides, I have places to be, outfits to wear, and a life to live!”",
      age: "22 years old",
      occupation: "College",
      home: "Lives in an apartment sharing rent with a fellow classmate",
      route: "",
      carries: ["Phone", "wallet", "makeup pouch", "earphones", "power bank", "accessories"],
      typicalDay: ["Classes, requirements, part-time work, and occasionally meets up with friends."],
      likes: ["Fashion", "photography", "exploring", "trying new things", "spending time with friends"],
      dislikes: ["Rats (they eat my clothes!)", "Rainy days", "Judgmental people", "restrictive rules"],
      worries: ["Money", "independence", "academic responsibilities", "missing out on experiences"],
    },
    background: [
      "Back in high school, she always disliked the restrictions imposed by her school's uniform policy. She had always enjoyed expressing her individuality, whether through dyeing her hair or adding accessories to her uniform, much to the disapproval of her teachers. She was frequently called out for these little acts of rebellion, but that never stopped her from wanting to express herself.",
      "When college came around, it felt like a whole new world of opportunities. Finally, she could experiment with different styles, visit new places, and try things she had never experienced before. However, her conservative parents weren't particularly supportive of her newfound freedom. They regularly criticized her outfits, often calling them inappropriate or vulgar. Eventually, unable to tolerate the constant disapproval, she decided to move out.",
      "Of course, independence wasn't easy. As an average student pursuing a non-STEM degree, securing scholarships to support herself proved difficult. She had to sell some of her old clothes and take on part-time work just to make ends meet. Even then, she often found herself having to decline outings with friends she once eagerly joined simply because she couldn't afford them. Sometimes, she couldn't help but wonder if all of this was worth it. Wouldn't life be easier if she simply returned to her parents?",
      "But despite the difficulties, she couldn't bring herself to give up the freedom she had fought so hard for. She wanted to express herself, explore the world, and experience life on her own terms. After all, who would she be if she had to suppress such a fundamental part of herself just to make others comfortable?",
      "A year passed, and her parents eventually reached out to her. Things between them were still somewhat strained, but they were slowly making an effort to understand her better. They still wanted to be part of her life, and while she welcomed the possibility of rebuilding their relationship, she made one thing clear: she wasn't going to apologize for being herself.",
    ],
    sources: [],
  },
  Worker: {
    profile: {
      nickname: "Mateo",
      hook: "“Life is better with money. However, it should always be the means and not the goal. The blush of my partner, the laughter of my siblings, and the smiles of my parents-these to me are worth working everyday for.”",
      quote: "“Life is better with money. However, it should always be the means and not the goal. The blush of my partner, the laughter of my siblings, and the smiles of my parents-these to me are worth working everyday for.”",
      age: "26 years old",
      occupation: "Business Process Outsourcing Call Center",
      home: "Lives with his family, partner, and dogs Suki and Gizmo.",
      route: "",
      carries: ["Smartphone", "headset", "jacket", "water bottle", "packed lunch", "messenger bag"],
      typicalDay: ["Works, gets coffee, walks during breaks, occasionally assists siblings with schoolwork"],
      likes: ["His partner", "Suki", "Gizmo", "coffee", "learning random facts"],
      dislikes: ["Loud noises", "unnecessary expenses", "days where the sun decides to be a laser death ray", "tardiness"],
      worries: ["Finances", "siblings' college funds", "dogs' emergency expenses", "returning to college"],
    },
    background: [
      "Dropping out of college wasn't Mateo's first choice. He was actually a diligent student who loved discovering something new every day. He enjoyed learning random facts to share with his friends and was resourceful enough to help troubleshoot and repair other people's gadgets by watching tutorials online and figuring things out himself.",
      "However, as his younger siblings grew older, his family's circumstances eventually called for another source of income. His parents never explicitly asked him to give up his education, but being the observant and practical person he was, he understood their situation. He willingly stepped up to help.",
      "He never blamed his circumstances or allowed them to define him. Even if he wasn't financially fortunate, he considered himself blessed in other ways: he had a family worth supporting, friends who stood by him, and a loving partner who continued to believe in him.",
      "He's determined to earn enough to return to college and eventually help his siblings finish their own education. He dreams of having a house of his own, spending peaceful days with his beloved partner, and having enough free time to enjoy life and hang out with his friends.",
      "For now, he's content knowing that every day of hard work brings him a little closer to the future he's working towards.",
    ],
    sources: [],
  },
  // The PWD is a PWD student: a student with a disability (owner, 2026-12-06).
  PWD: {
    profile: {
      nickname: "Dawn",
      hook: "“I might not be able to do everything I used to, but there's still so much I haven't tried.”",
      quote: "“I might not be able to do everything I used to, but there's still so much I haven't tried.”",
      age: "16 years old",
      occupation: "High School",
      home: "Lives with her parents and extended family in their old house",
      route: "",
      carries: ["Smartphone/Camera", "Sketchbook", "Drawing Supplies", "Water bottle", "Wallet", "Student ID", "PWD ID", "Crutches"],
      typicalDay: ["Attends classes, therapy, draws, and takes walks in the nearby park"],
      likes: ["Art", "photography", "sports", "family", "friends"],
      dislikes: ["Rushed commutes", "being underestimated", "inaccessible places", "missed opportunities"],
      worries: ["Recovery", "returning to sports", "independence", "accessibility", "the future"],
    },
    background: [
      "Growing up, Dawn was an active and outgoing student who regularly competed in school sporting events. She was well-liked by her classmates and enjoyed the excitement of training, competing, and being part of a team.",
      "However, a terrible injury changed her life. Initially relying on crutches to get around, she struggled to accept that she could no longer participate in the activities she once loved. Losing a significant part of her athletic life left her despondent and uncertain about what the future would look like.",
      "With the support of her family, therapy, and her own determination, she gradually began exploring other interests. She discovered a love for drawing, particularly scenery and landscapes, and started taking photographs of beautiful places to use as references for her artwork. What began as a way to occupy her time slowly became a passion of its own.",
      "Her recovery is still ongoing, and she hasn't entirely given up on returning to sports. Whether she eventually resumes training or discovers an entirely different passion, she's learning to embrace the possibilities ahead of her.",
      "She understands that life doesn't always go according to plan, but that doesn't mean the adventure has to end. Tomorrow is another day to try something new, learn something different, and make the most of whatever life has to offer.",
    ],
    sources: [],
  },
};
