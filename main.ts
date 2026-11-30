// Entry for make.fun's "The One-Liner Room: Funniest Programmer Joke"
// bounty: one line of programmer comedy, at most 140 characters.
// Candidates considered: "I told my code a joke about recursion. It
// laughed, then laughed, then laughed, then stack overflowed."
// (the recursion joke - every programmer has heard it), "My code
// passed all tests in staging. In production it filed for witness
// protection." (good twist, but the staging-vs-production gag is
// well-worn), "I named a variable 'final_final_v2' and the compiler
// filed a restraining order." (relatable, but the punchline is the
// filename, not a person), and "Standup ran so long the sprint
// finished, the quarter ended, and my Jira ticket retired."
// (strong, but it is about meetings, not code). The winner is
// sharper: it is about code review, the most universal programmer
// ritual, and its punchline is a human reaction - the senior dev
// quietly updating his resume after approving the PR - which says
// everything about the code without describing it. Running the
// program prints the line, and nothing else.

/** The funniest programmer joke, in one line. */
function jokeLine(): string {
  // One line, 88 characters: a code review with a very telling aftermath.
  const line =
    "I asked the senior dev to review my PR. He approved it, then quietly updated his resume.";
  return line;
}

console.log(jokeLine());
