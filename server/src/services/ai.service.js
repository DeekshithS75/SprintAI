import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const generateProjectTasks = async (projectName, projectDescription) => {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      {
        role: "system",
        content:
          "You are an AI project management assistant. Generate practical software development tasks from a project description. Return only a JSON array of tasks.",
      },
      {
        role: "user",
        content: `
Project name: ${projectName}

Project description:
${projectDescription}

Generate 5 to 8 practical development tasks.

Each task must contain:
- title
- description
- priority

Priority must be one of:
LOW
MEDIUM
HIGH
        `,
      },
    ],
  });

  return completion.choices[0].message.content;
};
