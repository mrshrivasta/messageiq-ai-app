export const manualTrainingData = [
  {
    input: "i'm gonna be late for the meeting sorry",
    output: "I apologize, but I will be late for the meeting. I will join as soon as possible.",
    category: "Professionalism"
  },
  {
    input: "can u send me the stuff we talked about yesterday?",
    output: "Could you please send the documents we discussed yesterday at your earliest convenience?",
    category: "Clarity"
  },
  {
    input: "thanks for the help bro you're a lifesaver",
    output: "Thank you very much for your assistance; I truly appreciate your help with this matter.",
    category: "Etiquette"
  },
  {
    input: "did u see my email? need an update asap",
    output: "I'm following up on my previous email. Could you please provide an update when you have a moment?",
    category: "Follow-up"
  }
];

export function getManualTrainingPrompt(): string {
  return manualTrainingData
    .map(example => `User: "${example.input}"\nProfessional: "${example.output}"`)
    .join("\n\n");
}
