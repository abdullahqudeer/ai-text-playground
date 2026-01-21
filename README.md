# AI Text Playground

AI Text Playground is a flexible and interactive tool for experimenting with multiple AI text generation providers. It provides both a **CLI tool** and a **REST API** to interact with AI models such as OpenAI and DeepSeek, with support for multi-turn conversations and configurable parameters.

---

## Features

- Interactive CLI for instant AI text generation.
- Express API for integration into other applications.
- Supports multiple AI providers (OpenAI, DeepSeek, and more in the future).
- Configurable temperature to control response creativity.
- Supports multi-turn conversations using message history.
- Easily extendable to add new AI providers.

---

## Installation

```bash
git clone https://github.com/abdullahqudeer/ai-text-playground.git
cd ai-text-playground
npm install
```

Create a `.env` file in the project root with your API keys and settings. You can copy `.env.example` as a starting point.

```bash
cp .env.example .env
```

Example `.env`:

```
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
OPENAI_SYSTEM_MSG=You are a helpful AI assistant.
DEEPSEEK_API_KEY=your_deepseek_api_key
DEEPSEEK_MODEL=text-davinci-1
PORT=3000
```

---

## Project Structure

```
project-root/
├─ src/
│  ├─ providers/           # AI provider modules (openai.js, deepseek.js)
│  ├─ aiClient.js          # Unified interface for providers
│  ├─ cli/                 # CLI tool
│  │   └─ index.js
│  └─ api/                 # Express API server
│      └─ server.js
├─ .env
├─ .env.example
├─ package.json
└─ README.md
```

---

## CLI Usage

Start the interactive CLI:

```bash
npm run start:cli -- --provider=openai --temp=1
```

Options:

- `--provider` (optional): AI provider to use (`openai` or `deepseek`). Default is `openai`.
- `--temp` (optional): Temperature for AI response creativity (0–2). Default is 1.

Type your message and press Enter to get a response. Type `exit` or `quit` to leave the CLI.

---

## API Usage

Start the Express API server:

```bash
npm run start:api
```

### Endpoints

#### **GET /health**

Check if the API is running.

**Response:**

```json
{
  "status": "ok",
  "message": "AI API is running"
}
```

#### **POST /generate**

Generate AI text based on input.

**Request body:**

```json
{
  "input": "Hello AI",
  "temperature": 1,
  "provider": "openai",
  "history": []
}
```

**Response:**

```json
{
  "reply": "Hi there! How can I help you?",
  "history": [
    { "role": "user", "content": "Hello AI" },
    { "role": "assistant", "content": "Hi there! How can I help you?" }
  ]
}
```

- `input` (required): The message you want AI to respond to.
- `temperature` (optional): AI creativity, 0–2.
- `provider` (optional): AI provider, defaults to `openai`.
- `history` (optional): Previous conversation messages for multi-turn chats.

---

## Adding New Providers

1. Create a new provider module in `src/providers/`.
2. Implement a function that accepts `{ input, temperature, history }` and returns `{ reply, history }`.
3. Update `aiClient.js` to include your new provider.

---

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/new-provider`).
3. Commit your changes (`git commit -m 'Add new AI provider'`).
4. Push to the branch (`git push origin feature/new-provider`).
5. Open a Pull Request.

---

## License

MIT License
