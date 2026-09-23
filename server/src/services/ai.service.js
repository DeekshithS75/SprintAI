import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const generateProjectTasks = async (projectName, projectDescription) => {
  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",

    messages: [
      {
        role: "system",
        content:
          "You are an AI project management assistant. Generate practical software development tasks from a project description.",
      },
      {
        role: "user",
        content: `
Project name:
${projectName}

Project description:
${projectDescription}

Generate 5 to 8 practical development tasks.
Tasks should be specific, actionable, and appropriate for a software project.
        `,
      },
    ],

    response_format: {
      type: "json_schema",
      json_schema: {
        name: "project_tasks",
        strict: true,

        schema: {
          type: "object",

          properties: {
            tasks: {
              type: "array",

              items: {
                type: "object",

                properties: {
                  title: {
                    type: "string",
                  },

                  description: {
                    type: "string",
                  },

                  priority: {
                    type: "string",
                    enum: ["LOW", "MEDIUM", "HIGH"],
                  },
                },

                required: ["title", "description", "priority"],

                additionalProperties: false,
              },
            },
          },

          required: ["tasks"],
          additionalProperties: false,
        },
      },
    },
  });

  return JSON.parse(response.choices[0].message.content);
};
