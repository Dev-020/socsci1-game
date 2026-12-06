// Character profiles and lore for the Game Information page (#006, #018, #020).
// Display text only: nothing here changes the game. Keyed by the character's
// name in CHARACTERS (src/data.ts). An empty string or list shows "Coming soon."
// on the page, so the team can fill the fields one at a time.
// Fill each field with the team's writing. Leave "" or [] for anything not
// written yet. The optional nickname can be added as nickname: "...".
export const LORE = {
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
