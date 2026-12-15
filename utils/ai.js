const { GoogleGenAI } = require('@google/genai');
const { geminiApiKey } = require('../config.json');

// Initialize Gemini
const ai = new GoogleGenAI({
    apiKey: geminiApiKey
});

async function cleaverbot(text, conversation = []) {

    // Convert conversation history - but it will stored in RAM only 
    const history = conversation.map((message, index) => ({
        role: index % 2 === 0 ? 'user' : 'model',
        parts: [{ text: message }]
    }));

    // Add latest user message
    history.push({
        role: 'user',
        parts: [{ text }]
    });

    // Generate AI response
    const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: history,
        config: {
            systemInstruction: `
                You are a helpful Discord AI assistant.
                Answer accurately and naturally.
                Maintain conversation context.
                Explain things clearly.
                Admit when you don't know something.
            `
        }
    });
    return response.text.trim();
}
module.exports = cleaverbot;