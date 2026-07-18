# CLI Cloner 🌐🤖

A powerful agentic CLI tool to clone any website and refine the results iteratively using OpenRouter's LLMs. 

## Features

- **Agentic Loop**: Runs a self-correcting loop using OpenRouter LLM (`openai/gpt-oss-120b:free` or similar model).
- **Interactive Prompts**: Prompts you for the initial URL, clones the landing page, and then lets you chat to refine or modify the layout/functionality.
- **Built-in Agent Tools**:
  - `fetchWebpage`: Retrieve the HTML source of any webpage.
  - `writeFile` / `readFile` / `listFiles`: Perform local file-system operations on the cloned project.
  - `executeCommand`: Execute shell commands inside the output directory.
  - `openInBrowser`: Preview the cloned results in your default browser.
- **Dynamic Output Directories**: Automatically creates folders inside `output/` labeled by the domain name and timestamp.

---

## Prerequisites

- **Bun**: A fast all-in-one JavaScript runtime. Make sure it is installed. (See [Bun Installation Docs](https://bun.sh)).
- **OpenRouter API Key**: An API key from [OpenRouter](https://openrouter.ai/) is required to query the language models.

---

## Getting Started

### 1. Install Dependencies

Clone this repository and run the following command to install the required node modules:

```bash
bun install
```

### 2. Configure Environment Variables

Copy the example environment file and add your OpenRouter API key:

```bash
cp .env.example .env
```

Open `.env` and insert your key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### 3. Run the CLI Cloner

Start the tool by running the following command:

```bash
bun run index.ts
```

---

## How It Works

1. **Enter URL**: Specify the complete URL (e.g., `https://example.com`) of the website you want to clone.
2. **First Draft**: The agent fetches the source code and reconstructs a fully working landing page structure (HTML, CSS, JavaScript).
3. **Refine**: You can enter follow-up chat prompts like *"make the hero button dark blue"* or *"fix the navigation bar alignment"*, and the agent will modify the files accordingly.
4. **Exit**: Type `exit` or `quit` to stop the loop. The cloned project will be saved under the `output/` directory.

---

## Project Structure

- `index.ts`: The main entry point and runtime loop of the CLI agent.
- `llm.ts`: Initializes the OpenRouter API client.
- `prompt.ts`: Contains system prompt definitions guiding the agent's task execution format.
- `parse-agent-response.ts`: Safely extracts structured JSON actions and steps from the LLM responses.
- `utils.ts`: Provides helper tools (file I/O, page fetching, browser launching) exposed to the agent loop.
