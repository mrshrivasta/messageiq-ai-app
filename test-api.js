const testMessages = [
  "hi bro",
  "thanks bro", 
  "any update?",
  "leave today",
  "sorry late",
  "ok cool"
];

async function testAPI() {
  console.log("Testing MessageIQ API with training data...\n");
  
  for (const text of testMessages) {
    try {
      console.log(`Testing: "${text}"`);
      const response = await fetch("http://localhost:3000/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });
      
      if (!response.ok) {
        console.log(`  Error: ${response.status} ${response.statusText}`);
        const error = await response.text();
        console.log(`  ${error}\n`);
        continue;
      }
      
      const data = await response.json();
      console.log(`  Tone: ${data.tone}`);
      console.log(`  Sentiment: ${data.sentiment_label} (${data.sentiment_score})`);
      console.log(`  Professional: ${data.rewritten_versions?.professional}`);
      console.log(`  Friendly: ${data.rewritten_versions?.friendly}`);
      console.log("");
    } catch (error) {
      console.log(`  Error: ${error.message}\n`);
    }
  }
}

testAPI();
