import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { subject, topic, expertise } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not set' });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      Act as an expert educational consultant specializing in Disciplinary Literacy.
      Create a teaching strategy for a student.
      
      Subject: ${subject}
      Topic: ${topic}
      Student Expertise Level: ${expertise} (Novice means they are new to the topic. Expert means they have deep prior knowledge).

      The strategy must follow the "Disciplinary AI Literacy" framework:
      1. It should NOT just give the answer.
      2. It should teach the student how to use AI to think critically about the topic.
      3. For Novices: Focus on scaffolding, vocabulary, and verifying basics.
      4. For Experts: Focus on critique, gap analysis, and counter-arguments.

      Format the output in Markdown with these exact sections:
      ### Strategy for ${expertise === 'novice' ? 'Novices' : 'Experts'}: [Creative Title]
      **Subject:** ${subject} | **Topic:** ${topic}

      1. **[Step 1 Title]**: [Instruction]
      2. **[Step 2 Title]**: [Instruction]
      3. **[Step 3 Title]**: [Instruction]

      *Goal: [One sentence summary of the learning goal]*
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ result: text });
  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({ error: 'Failed to generate content', details: error.message });
  }
}
