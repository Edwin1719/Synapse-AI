# DATABiQ: Your Virtual Business Intelligence Assistant

![Screenshot of DATABiQ](/public/screenshot_chat_supervisor.png)

**DATABiQ** is a demonstration of an advanced AI assistant that you can converse with in real-time. It's built on the **OpenAI Real-Time API** and the **Agents SDK**, serving as a robust and customizable foundation for any business or entrepreneur to create their own intelligent voice solutions.

Imagine being able to talk to your data, automate your customer service with a natural-sounding voice, or create entirely new user experiences. **That's the power this platform puts in your hands.**

## Get Inspired: What Can You Build On This Foundation?

This project is much more than a simple chatbot. It's a starting point for creating a wide range of business applications. Here are a few ideas:

### 1. Revolutionize Your Customer Service
Create support agents that can:
- **Operate 24/7:** Answer frequently asked questions, resolve common issues, and take requests outside of business hours.
- **Handle Complex Tasks:** Guide users through processes like product returns, order tracking, or account authentication.
- **Intelligent Handoffs:** Seamlessly escalate a conversation to a human agent (or another, more specialized AI agent) when needed, with the full context of the conversation intact.

### 2. Conversational Business Intelligence
Enable your team to access company data intuitively:
- **Voice-Powered Dashboards:** Instead of clicking through filters, your team could simply ask, *"Show me last quarter's sales in the northern region"* and see the information instantly.
- **Codeless Queries:** Make it easy for any employee to query databases or internal systems without needing to know SQL or use complex software.
- **Real-Time Alerts & Monitoring:** Set up agents that monitor KPIs in real-time and notify you by voice of any anomalies.

### 3. E-commerce and Sales
Enhance the shopping experience with:
- **Personal Shopping Assistants:** An agent that guides customers through your product catalog, makes recommendations, and answers their product-related questions.
- **Voice-Based Transactions:** Implement a full checkout or service booking flow through conversation.

## Core Features (Your Benefits)

- **Fluid, Real-Time Conversation:** Offer your customers and employees a natural dialogue experience, without the awkward pauses of traditional chatbots, thanks to the low latency of the OpenAI Real-Time API.
- **Advanced, Collaborative Intelligence:** Don't limit yourself to a single AI brain. Create "teams" of specialized AI agents (one for sales, one for support, etc.) that collaborate and hand off conversations to solve complex tasks efficiently.
- **Fully Customizable:** Tailor your assistant's **personality, tone, knowledge, and skills** to perfectly align with your brand's identity and your business's needs.
- **Connected to Your Ecosystem:** Connect the assistant to your own APIs, databases, and software systems. This allows it not just to talk, but to **act**: it can create a support ticket, update a CRM, check product inventory, and much more.

## How to Get Started and Customize Your Own Assistant

We've designed this platform to be easy to adapt. Follow these steps to create your own version:

### Step 1: Initial Setup
1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Set up your API Key:** Copy the `.env.sample` file to a new file named `.env` and add your `OPENAI_API_KEY`.
3.  **Start the server:**
    ```bash
    npm run dev
    ```
    That's it! Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 2: Customize Your Agent
1.  **Define its Personality:**
    - Open `src/app/agentConfigs/voiceAgentMetaprompt.txt`. This file is a template for defining your agent's identity, tone, formality, and other personality traits. Get creative!

2.  **Create its Skills (Specialist Agents):**
    - Explore the `src/app/agentConfigs/customerServiceRetail/` directory. You'll see files like `sales.ts`, `returns.ts`, etc.
    - You can duplicate and modify these files to create your own specialist agents. For example, you could create an `inventoryChecker.ts` or a `bookingManager.ts`.

3.  **Connect Your Tools:**
    - Within each agent's configuration, you can define `tools`. This is where you give the agent the ability to interact with your systems. You can add a function to query your customer API, your product database, or any other internal system.

4.  **Brand the Interface:**
    - The frontend is a Next.js application. You can change the logo, colors, and layout by editing the React components in `src/app/components/`. For example, the logo is located in `src/app/App.tsx`.

## Technical Details

This project uses a modern stack to deliver a cutting-edge experience:
- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **AI & Voice:** [OpenAI Realtime API](https://platform.openai.com/docs/guides/real-time-api) & [Agents SDK](https://github.com/openai/openai-agents-js)

---

*This project is a fork and customization of the original [OpenAI Realtime Agents example](https://github.com/openai/openai-realtime-agents). Credit and thanks to the original contributors for providing such a solid foundation.*