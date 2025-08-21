const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate an interview question
 */
async function generateQuestion(topic, difficulty) {
  try {
    const prompt = `Generate one ${difficulty} level interview question on the topic: ${topic}.
Only return the question text, nothing else.`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", // fast & cheap, you can switch model
      messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content.trim();
  } catch (err) {
    console.error("Error generating question:", err);
    return "Sorry, could not generate a question at this time.";
  }
}

/**
 * Evaluate an interview answer
 */
async function evaluateAnswer(question, responseText, topic, difficulty) {
  try {
    const prompt = `You are an interview evaluator.
Topic: ${topic}
Difficulty: ${difficulty}
Question: ${question}
Candidate's Answer: ${responseText}

1. Provide short feedback on correctness, clarity, and depth.
2. Give a score from 1 to 10.`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const result = completion.choices[0].message.content.trim();

    // naive parse (feedback + score)
    let feedback = result;
    let scoreMatch = result.match(/score[:\s]*([0-9]{1,2})/i);
    let score = scoreMatch ? parseInt(scoreMatch[1], 10) : 5;

    return { feedback, score };
  } catch (err) {
    console.error("Error evaluating answer:", err);
    return { feedback: "Evaluation failed", score: 0 };
  }
}

module.exports = { generateQuestion, evaluateAnswer };
