import { connectDB } from "./db.js";
import { Chat } from "./models/Chat.js";
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import { ChatGroq } from '@langchain/groq';
import { MessagesAnnotation, StateGraph } from '@langchain/langgraph';
import { ToolNode } from '@langchain/langgraph/prebuilt';
import { TavilySearch } from '@langchain/tavily';
import { MemorySaver } from '@langchain/langgraph';

connectDB();

const appServer = express();
appServer.use(cors());
appServer.use(bodyParser.json());

/**
 * 🔹 AI Setup
 */
const checkpointer = new MemorySaver();

const tool = new TavilySearch({
    maxResults: 3,
});

const tools = [tool];
const toolNode = new ToolNode(tools);

const llm = new ChatGroq({
    model: 'openai/gpt-oss-120b',
    temperature: 0,
}).bindTools(tools);

async function callModel(state) {
    const response = await llm.invoke(state.messages);
    return { messages: [response] };
}

function shouldContinue(state) {
    const lastMessage = state.messages[state.messages.length - 1];
    if (lastMessage.tool_calls?.length > 0) {
        return 'tools';
    }
    return '__end__';
}

const workflow = new StateGraph(MessagesAnnotation)
    .addNode('agent', callModel)
    .addNode('tools', toolNode)
    .addEdge('__start__', 'agent')
    .addEdge('tools', 'agent')
    .addConditionalEdges('agent', shouldContinue);

const agentApp = workflow.compile({ checkpointer });

/**
 * 🔥 API ROUTE
 */
appServer.post('/chat', async (req, res) => {
    try {
        const { message, threadId } = req.body; // ✅ FIX

        // ✅ SAVE USER MESSAGE
        await Chat.create({
            threadId,
            role: "user",
            content: message
        });

        const result = await agentApp.invoke(
            {
                messages: [{ role: 'user', content: message }],
            },
            { configurable: { thread_id: threadId } } // ✅ FIX
        );

        const reply = result.messages.at(-1).content;

        // ✅ SAVE AI RESPONSE
        await Chat.create({
            threadId,
            role: "assistant",
            content: reply
        });

        res.json({ reply });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});


appServer.get('/history', async (req, res) => {
    const { threadId } = req.query; // ✅ FIX

    const chats = await Chat.find({ threadId }).sort({ createdAt: 1 });
    res.json(chats);
});

appServer.get('/threads', async (req, res) => {
    try {
        const threads = await Chat.aggregate([
            {
                $group: {
                    _id: "$threadId",
                    lastMessage: { $last: "$content" },
                    createdAt: { $last: "$createdAt" }
                }
            },
            { $sort: { createdAt: -1 } }
        ]);

        res.json(threads);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error fetching threads" });
    }
});
/**
 * 🔥 Server start
 */
appServer.listen(3000, () => {
    console.log('🚀 Server running on http://localhost:3000');
});