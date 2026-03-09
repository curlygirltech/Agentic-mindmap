"use client";

import { useState } from "react";

type Mode = "non-tech" | "tech";
type ConceptKey = "workflow" | "agent" | "subagent" | "command" | "skill" | "tool";

const COLORS: Record<ConceptKey, string> = {
  workflow: "#1a1a2e",
  agent:    "#c0392b",
  subagent: "#d35400",
  command:  "#7d3c98",
  skill:    "#1a7a4a",
  tool:     "#1a6b8a",
};

interface ConceptData {
  label: string;
  roleBadge: string;
  oneLiner: string;
  analogy: string;
  analogyDetail: string;
  steps: string[];
  example: string;
  worksWith: ConceptKey[];
}

type ConceptContent = Record<ConceptKey, ConceptData>;
type AllContent = Record<Mode, ConceptContent>;

const CONTENT: AllContent = {
  "non-tech": {
    workflow: {
      label: "Workflow",
      roleBadge: "The Master Plan",
      oneLiner: "A recipe that organizes all the steps to get something done.",
      analogy: "Hosting a Dinner Party",
      analogyDetail:
        "Before the guests arrive, you write out the whole evening: shop → cook → set table → greet → serve → cleanup. That written plan is the workflow — it exists before anyone lifts a finger.",
      steps: [
        "Someone decides a big goal needs achieving.",
        "They sketch out every task in order — what happens first, second, and so on.",
        "The plan is handed to an Agent to carry out.",
        "The Agent checks back with the Workflow at each step.",
        "When the last step is done, the goal is complete.",
      ],
      example:
        "A customer emails a complaint. The Workflow says: read email → decide category → draft reply → get approval → send reply → log outcome.",
      worksWith: ["agent", "command"],
    },
    agent: {
      label: "Agent",
      roleBadge: "The Decision Maker",
      oneLiner: "The smart assistant that reads the plan and figures out how to execute it.",
      analogy: "A Restaurant Manager",
      analogyDetail:
        "The manager doesn't cook or clean — they look at what needs doing, decide who should do it, and keep things running smoothly. When something unexpected happens, they adapt.",
      steps: [
        "The Agent receives the Workflow as a set of instructions.",
        "It reads the first task and thinks about the best way to handle it.",
        "It sends out Commands to Subagents or Tools.",
        "It waits for results, then decides the next step.",
        "If something goes wrong, it adjusts the plan on the fly.",
      ],
      example:
        "An AI assistant managing your inbox: it reads each email, decides if it needs a reply, drafts one, and files the thread — all without you lifting a finger.",
      worksWith: ["workflow", "subagent", "command", "skill"],
    },
    subagent: {
      label: "Subagent",
      roleBadge: "The Specialist",
      oneLiner: "A focused helper that handles one specific type of task really well.",
      analogy: "A Plumber",
      analogyDetail:
        "When your sink breaks, you don't need a general handyman — you need a plumber. They show up, fix exactly the pipe problem, and leave. The Subagent is that specialist, called in only when their skill is needed.",
      steps: [
        "The main Agent spots a task that needs a specialist.",
        "It calls a Subagent with a clear, specific job.",
        "The Subagent focuses entirely on that one task.",
        "When done, it hands the result back to the main Agent.",
        "The main Agent continues with the next step.",
      ],
      example:
        "A research Agent needs to summarize a PDF. It calls a Subagent trained on document summarization, gets a clean summary back, and moves on.",
      worksWith: ["agent", "command", "tool"],
    },
    command: {
      label: "Command",
      roleBadge: "The Instruction",
      oneLiner: "A clear, specific order telling someone exactly what to do.",
      analogy: "A Vending Machine Button",
      analogyDetail:
        "You press B4, and the machine knows exactly what to deliver — no explanation needed. A Command is that button press: a precise request with a predictable outcome.",
      steps: [
        "The Agent or Subagent decides what action is needed.",
        "It writes a Command — a clear, specific request.",
        "The Command is sent to a Tool or another Subagent.",
        "The receiver executes exactly what was asked.",
        "A result is returned to the sender.",
      ],
      example:
        'The Agent sends the command "search web for \'best coffee shops in Austin\'" to the web search Tool. The Tool runs the search and returns a list.',
      worksWith: ["agent", "subagent", "tool", "skill"],
    },
    skill: {
      label: "Skill",
      roleBadge: "The Playbook",
      oneLiner: "A pre-written set of instructions loaded in to give the Agent new abilities.",
      analogy: "A Recipe Card",
      analogyDetail:
        "A chef doesn't invent every dish from scratch — they grab a recipe card. The Skill is that card: a tested, reusable guide that gets loaded in when the Agent needs to do something specific.",
      steps: [
        "Someone writes a Skill — a reusable mini-guide for a task type.",
        "When that task comes up, the Skill is loaded into the Agent.",
        "The Agent now 'knows' how to handle that type of task.",
        "It follows the Skill's steps to complete the work.",
        "The Skill can be reused across many Agents and Workflows.",
      ],
      example:
        "A 'Write a Cold Email' Skill gets loaded into a sales Agent. The Agent now follows a proven structure: hook → pain point → offer → call to action.",
      worksWith: ["agent", "command"],
    },
    tool: {
      label: "Tool / MCP",
      roleBadge: "The Real-World Action",
      oneLiner: "An actual capability that reaches into the world — searches, reads files, sends messages.",
      analogy: "A Smartphone App",
      analogyDetail:
        "Your phone itself can't browse the internet, but the Chrome app can. Your phone can't play music, but Spotify can. Tools are those apps — specific superpowers the Agent can invoke when needed.",
      steps: [
        "The Agent needs to do something in the real world.",
        "It picks the right Tool for the job.",
        "It sends a Command to that Tool.",
        "The Tool takes the real-world action (search, read, write, send).",
        "The result comes back to the Agent to use in the next step.",
      ],
      example:
        "The Agent uses the 'Google Calendar' Tool to check your schedule, then uses the 'Gmail' Tool to send a meeting invite — two separate Tools, one smooth action.",
      worksWith: ["agent", "subagent", "command"],
    },
  },

  tech: {
    workflow: {
      label: "Workflow",
      roleBadge: "Execution Graph / DAG",
      oneLiner: "A directed acyclic graph of tasks with defined state transitions and conditional branching.",
      analogy: "A CI/CD Pipeline",
      analogyDetail:
        "Like a GitHub Actions YAML — nodes represent stages, edges encode dependencies, and execution is deterministic given the same inputs. Branching on exit codes maps directly to conditional workflow edges.",
      steps: [
        "Workflow is defined as a graph: nodes = tasks, edges = dependencies/conditionals.",
        "A scheduler resolves the topological order and queues the first executable node.",
        "Each node's completion emits a typed event that triggers successor nodes.",
        "State is persisted between steps (often in a DB or message queue) for fault tolerance.",
        "Terminal nodes mark the workflow complete; errors route to compensating transactions.",
      ],
      example:
        "A LangGraph workflow: START → classify_intent (LLM call) → branch on label → [draft_reply | escalate_to_human] → send_email → END.",
      worksWith: ["agent", "command"],
    },
    agent: {
      label: "Agent",
      roleBadge: "ReAct Loop / Orchestrator",
      oneLiner: "A stateful inference loop implementing Reason → Act → Observe cycles over a context window.",
      analogy: "A ReAct-Pattern LLM Runtime",
      analogyDetail:
        "At each step the model emits either a tool_use block or a final answer. The runtime executes tool calls, appends tool_result blocks to the conversation, and re-prompts — continuing until no tool_use is emitted.",
      steps: [
        "System prompt + workflow instructions initialize the context window.",
        "LLM generates a response: either tool_use (action) or text (answer).",
        "Runtime intercepts tool_use blocks, dispatches to registered tool handlers.",
        "tool_result content is appended and the model is re-invoked (next ReAct step).",
        "Loop terminates on max_steps, stop_sequences, or absence of tool_use.",
      ],
      example:
        "Claude receiving a task message: emits tool_use { name: 'web_search', input: { query: '...' } } → runtime calls MCP server → tool_result appended → model synthesizes answer.",
      worksWith: ["workflow", "subagent", "command", "skill"],
    },
    subagent: {
      label: "Subagent",
      roleBadge: "Delegated Agent Instance",
      oneLiner: "A sandboxed agent invocation with a scoped context window, spawned via tool_use by a parent agent.",
      analogy: "A Forked Process / Worker Thread",
      analogyDetail:
        "Like fork() in Unix — the parent agent spawns a child with a fresh context, a specific system prompt, and limited tool access. The child runs to completion and returns a typed result; the parent resumes.",
      steps: [
        "Parent agent emits tool_use { name: 'spawn_subagent', input: { task, tools, system_prompt } }.",
        "Runtime instantiates a new agent with the specified context and tool scope.",
        "Subagent executes its own ReAct loop, isolated from parent's context.",
        "On completion, subagent serializes output into tool_result for the parent.",
        "Parent agent continues its loop with the enriched context.",
      ],
      example:
        "Claude Code spawning a subagent: Task tool with subagent_type='Bash' — the child agent has only Bash access, runs the command, returns stdout to the orchestrator.",
      worksWith: ["agent", "command", "tool"],
    },
    command: {
      label: "Command",
      roleBadge: "Structured Tool Invocation",
      oneLiner: "A typed, schema-validated payload in a tool_use block specifying name, input, and expected output type.",
      analogy: "An RPC Call / JSON-RPC Request",
      analogyDetail:
        "Equivalent to a JSON-RPC 2.0 request: { jsonrpc, method, params, id }. The agent is the client; the tool handler is the server. Inputs are validated against an input_schema (JSON Schema); outputs are typed tool_result content.",
      steps: [
        "Model emits tool_use block: { id, type: 'tool_use', name, input }.",
        "Runtime validates input against the tool's registered input_schema.",
        "Validated payload is dispatched to the tool's handler function.",
        "Handler executes and returns { type: 'tool_result', tool_use_id, content }.",
        "Result is appended to messages[] and model is re-invoked.",
      ],
      example:
        '{ "type": "tool_use", "id": "tu_01", "name": "read_file", "input": { "path": "/src/app.ts", "encoding": "utf-8" } }',
      worksWith: ["agent", "subagent", "tool", "skill"],
    },
    skill: {
      label: "Skill",
      roleBadge: "Injected System Prompt Module",
      oneLiner: "A composable prompt fragment or tool-definition bundle injected into an agent's context at runtime.",
      analogy: "A Dynamically Loaded Plugin",
      analogyDetail:
        "Like a Python package imported at runtime — the skill contributes to system_prompt content and/or extends the tools[] array. Skills enable capability composition without retraining: swap skills to change agent behavior deterministically.",
      steps: [
        "Skill is defined as a JSON object: { name, system_prompt_fragment, tools[], examples[] }.",
        "At invocation time, orchestrator selects applicable skills based on task classification.",
        "Selected skills' prompt fragments are concatenated into the agent's system prompt.",
        "Their tool definitions are merged into the tools[] parameter of the API call.",
        "Agent now has access to skill-specific instructions and capabilities without model changes.",
      ],
      example:
        "A '/commit' skill: injects a system prompt fragment with git commit conventions + exposes a run_git_command tool. Agent now follows conventional commits format automatically.",
      worksWith: ["agent", "command"],
    },
    tool: {
      label: "Tool / MCP",
      roleBadge: "MCP Server / Tool Handler",
      oneLiner: "A registered capability exposed via the Model Context Protocol, invoked by JSON-RPC over stdio or SSE.",
      analogy: "A Language Server Protocol Server",
      analogyDetail:
        "MCP is to AI agents what LSP is to editors — a standardized protocol for capability extension. Servers expose tools, resources, and prompts via JSON-RPC 2.0; clients (agents) discover and invoke them without tight coupling.",
      steps: [
        "MCP server registers tool definitions: { name, description, inputSchema }.",
        "Agent runtime connects to server via stdio transport or HTTP/SSE.",
        "At inference time, tool definitions are included in the API tools[] parameter.",
        "Model emits tool_use; runtime routes to the correct MCP server via tool name.",
        "Server executes handler, returns CallToolResult; runtime appends tool_result to context.",
      ],
      example:
        "mcp__filesystem__read_file called via Claude Code: JSON-RPC request over stdio → server reads file from disk → returns { content: [{ type: 'text', text: '...' }] } → appended as tool_result.",
      worksWith: ["agent", "subagent", "command"],
    },
  },
};

const FLOW_ORDER: ConceptKey[] = ["workflow", "agent", "subagent", "command", "tool"];

/* ─── Hero content ─── */
const HERO: Record<Mode, {
  eyebrow: string;
  headline: string;
  sub: string;
  points: { icon: (c: string) => React.ReactNode; label: string; body: string }[];
}> = {
  "non-tech": {
    eyebrow: "What is this?",
    headline: "AI is getting\nits own team.",
    sub: "Modern AI systems don't work alone. They follow plans, delegate to specialists, and use real-world tools — all automatically. This guide breaks down the six building blocks behind that coordination, in plain English.",
    points: [
      { icon: (c) => <IconBook color={c} />, label: "What it explains", body: "Workflows, Agents, Subagents, Commands, Skills, and Tools/MCP — the six roles every agentic AI system is built from." },
      { icon: (c) => <IconUsers color={c} />, label: "Who it's for", body: "Anyone working with, investing in, or curious about AI. No technical background needed — toggle to Technical mode for the deep dive." },
      { icon: (c) => <IconLightbulb color={c} />, label: "Why it matters", body: "As AI takes on more complex work, understanding how it's organized helps you direct it, trust it, and spot when something's off." },
    ],
  },
  tech: {
    eyebrow: "Architecture reference",
    headline: "The primitive layer\nof agentic AI.",
    sub: "Multi-agent orchestration is now a production pattern. This reference maps the six core abstractions that compose every agentic deployment — from execution graphs to MCP tool invocations.",
    points: [
      { icon: (c) => <IconCog color={c} />, label: "What it covers", body: "Workflow DAGs, ReAct orchestrators, sandboxed subagent delegation, tool_use / tool_result blocks, skill injection, MCP server architecture." },
      { icon: (c) => <IconUsers color={c} />, label: "Who it's for", body: "Engineers designing, debugging, or extending agentic systems. Useful as onboarding reference, design review aid, or client explainer." },
      { icon: (c) => <IconShield color={c} />, label: "Why it matters", body: "These primitives are foundational. Misunderstanding the boundary between Agent and Subagent, or Command and Skill, leads to architectural drift and hard-to-debug failures at scale." },
    ],
  },
};

/* ─── Page ─── */
export default function Home() {
  const [mode, setMode] = useState<Mode>("non-tech");
  const [active, setActive] = useState<ConceptKey | null>(null);
  const [animKey, setAnimKey] = useState(0);

  const headerBg = mode === "non-tech" ? "#2d6a4f" : "#1a1a2e";
  const content = CONTENT[mode];

  function selectConcept(key: ConceptKey) {
    setActive(key);
    setAnimKey((k) => k + 1);
  }

  function switchMode(m: Mode) {
    setMode(m);
    setAnimKey((k) => k + 1);
  }

  const activeConcept = active ? content[active] : null;
  const activeColor = active ? COLORS[active] : "#333";

  return (
    <div>

      {/* Skip link — hidden until keyboard focus, drops in from top center */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ── Header ── */}
      <header style={{ background: headerBg, transition: "background 0.4s ease" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(24px, 4vw, 40px) clamp(16px, 4vw, 32px) 0" }}>

          {/* Top row: title + toggle */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, paddingBottom: 28 }}>
            <div>
              <h1 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2rem)", fontWeight: 800, letterSpacing: "-0.035em", color: "#fff", lineHeight: 1.1 }}>
                Agentic <span style={{ color: "#e8c547" }}>Mindmap</span>
              </h1>
              <p style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 6, letterSpacing: "0.02em" }}>
                {mode === "non-tech" ? "plain english  ·  click any concept" : "technical reference  ·  click any concept"}
              </p>
            </div>

            {/* Mode toggle */}
            <div
              role="group"
              aria-label="Content mode"
              style={{ display: "flex", background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: 4, gap: 3 }}
            >
              {(["non-tech", "tech"] as Mode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  aria-pressed={mode === m}
                  aria-label={`${m === "non-tech" ? "Non-technical" : "Technical"} mode`}
                  style={{
                    padding: "9px 20px",
                    borderRadius: 9,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    background: mode === m ? "#e8c547" : "transparent",
                    color: mode === m ? "#1a1a2e" : "rgba(255,255,255,0.65)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {m === "non-tech" ? "Non-Technical" : "Technical"}
                </button>
              ))}
            </div>
          </div>

          {/* Flow bar */}
          <FlowBar mode={mode} active={active} onSelect={selectConcept} />
        </div>
      </header>

      {/* ── Hero ── */}
      <Hero mode={mode} />

      {/* ── Main ── */}
      <main id="main-content" style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(28px, 5vw, 48px) clamp(16px, 4vw, 32px) 80px" }}>

        <p style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#666", marginBottom: 20 }}>
          {mode === "non-tech" ? "Click a concept to learn more" : "Select a node to inspect"}
        </p>

        {/* Concept grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 14 }}>
          {(Object.keys(content) as ConceptKey[]).map((key) => (
            <ConceptCard
              key={key}
              conceptKey={key}
              data={content[key]}
              color={COLORS[key]}
              isActive={active === key}
              onClick={() => selectConcept(key)}
            />
          ))}
        </div>

        {/* Detail panel */}
        {activeConcept && (
          <section
            key={animKey}
            className="animate-slide-in"
            style={{
              marginTop: 40,
              background: "#fff",
              borderRadius: 18,
              boxShadow: `0 2px 0 0 ${activeColor}, 0 8px 48px rgba(0,0,0,0.09)`,
              overflow: "hidden",
            }}
          >
            {/* Panel header */}
            <div style={{ background: activeColor, padding: "clamp(20px, 4vw, 32px) clamp(20px, 4vw, 36px)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: 10,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "4px 12px",
                  borderRadius: 20,
                  display: "inline-block",
                  marginBottom: 12,
                  color: "#fff",
                }}>
                  {activeConcept.roleBadge}
                </span>
                <h2 style={{ fontSize: "clamp(1.4rem, 3.5vw, 2rem)", fontWeight: 800, letterSpacing: "-0.035em", color: "#fff", marginBottom: 10 }}>
                  {activeConcept.label}
                </h2>
                <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", lineHeight: 1.6, maxWidth: 560 }}>
                  {activeConcept.oneLiner}
                </p>
              </div>
              <button
                onClick={() => setActive(null)}
                aria-label="Close detail panel"
                style={{
                  flexShrink: 0,
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.25)",
                  color: "#fff",
                  cursor: "pointer",
                  borderRadius: 10,
                  padding: "8px 18px",
                  fontSize: 13,
                  fontFamily: "var(--font-jetbrains), monospace",
                  transition: "background 0.15s",
                  letterSpacing: "0.02em",
                }}
              >
                ✕ close
              </button>
            </div>

            {/* Panel body */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 0 }}>

              {/* Left column */}
              <div style={{ padding: "32px 36px", borderRight: "1px solid #f0eeea" }}>
                <FieldLabel>Analogy</FieldLabel>
                <div style={{ background: "#faf9f6", border: "1px solid #ede9df", borderRadius: 12, padding: "20px 22px", marginBottom: 28 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em", color: activeColor, marginBottom: 10 }}>
                    {activeConcept.analogy}
                  </p>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "#444" }}>
                    {activeConcept.analogyDetail}
                  </p>
                </div>

                <FieldLabel>Real Example</FieldLabel>
                <div style={{
                  background: "#f5f4ff",
                  border: `1.5px solid ${activeColor}22`,
                  borderLeft: `3px solid ${activeColor}`,
                  borderRadius: "0 10px 10px 0",
                  padding: "16px 20px",
                  fontSize: 14,
                  lineHeight: 1.75,
                  color: "#333",
                  fontFamily: active && ["command", "tool"].includes(active) ? "var(--font-jetbrains), monospace" : "inherit",
                }}>
                  {activeConcept.example}
                </div>
              </div>

              {/* Right column */}
              <div style={{ padding: "32px 36px" }}>
                <FieldLabel>How It Works</FieldLabel>
                <ol style={{ listStyle: "none", padding: 0, marginBottom: 32 }}>
                  {activeConcept.steps.map((step, i) => (
                    <li key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 14 }}>
                      <span style={{
                        minWidth: 30,
                        height: 30,
                        borderRadius: "50%",
                        background: activeColor,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontFamily: "var(--font-jetbrains), monospace",
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: 1,
                      }}>
                        {i + 1}
                      </span>
                      <p style={{ fontSize: 15, lineHeight: 1.65, color: "#333", paddingTop: 4 }}>{step}</p>
                    </li>
                  ))}
                </ol>

                <FieldLabel>Works With</FieldLabel>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {activeConcept.worksWith.map((key) => (
                    <button
                      key={key}
                      onClick={() => selectConcept(key)}
                      style={{
                        padding: "8px 20px",
                        borderRadius: 999,
                        border: `2px solid ${COLORS[key]}`,
                        background: "transparent",
                        color: COLORS[key],
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        const b = e.currentTarget as HTMLButtonElement;
                        b.style.background = COLORS[key];
                        b.style.color = "#fff";
                      }}
                      onMouseLeave={(e) => {
                        const b = e.currentTarget as HTMLButtonElement;
                        b.style.background = "transparent";
                        b.style.color = COLORS[key];
                      }}
                    >
                      {content[key].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {!active && (
          <p style={{ marginTop: 48, textAlign: "center", color: "#999", fontFamily: "var(--font-jetbrains), monospace", fontSize: 12, letterSpacing: "0.04em" }}>
            ↑ select any card or flow node above to open its detail panel
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}

/* ─── Flow Bar ─── */
function FlowBar({ mode, active, onSelect }: {
  mode: Mode;
  active: ConceptKey | null;
  onSelect: (k: ConceptKey) => void;
}) {
  return (
    <nav aria-label="Concept flow" style={{ overflowX: "auto", paddingBottom: 2 }}>
      <div style={{ display: "flex", alignItems: "center", minWidth: "max-content", gap: 0, paddingBottom: 0 }}>
        {FLOW_ORDER.map((key, i) => {
          const isActive = active === key;
          const color = COLORS[key];
          const label = CONTENT[mode][key].label;
          return (
            <div key={key} style={{ display: "flex", alignItems: "center" }}>
              <button
                onClick={() => onSelect(key)}
                aria-pressed={isActive}
                aria-label={`Explore ${label} concept`}
                style={{
                  position: "relative",
                  padding: "10px 18px",
                  borderRadius: "10px 10px 0 0",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: isActive ? 800 : 600,
                  letterSpacing: "-0.02em",
                  background: isActive ? "#fff" : "transparent",
                  color: isActive ? color : "rgba(255,255,255,0.72)",
                  transition: "all 0.18s ease",
                  whiteSpace: "nowrap",
                  borderBottom: isActive ? `3px solid ${color}` : "3px solid transparent",
                }}
              >
                {label}
              </button>
              {i < FLOW_ORDER.length - 1 && (
                <span aria-hidden="true" style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, padding: "0 2px", userSelect: "none" }}>
                  →
                </span>
              )}
            </div>
          );
        })}

        {/* Skill branch */}
        <div style={{ display: "flex", alignItems: "center", marginLeft: 16, paddingLeft: 16, borderLeft: "1px solid rgba(255,255,255,0.15)" }}>
          <span aria-hidden="true" style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 10, color: "rgba(255,255,255,0.4)", marginRight: 8, letterSpacing: "0.04em" }}>
            ╌╌ {mode === "non-tech" ? "loads" : "injects"} ╌╌▶
          </span>
          <button
            onClick={() => onSelect("skill")}
            aria-pressed={active === "skill"}
            aria-label="Explore Skill concept"
            style={{
              padding: "10px 18px",
              borderRadius: "10px 10px 0 0",
              border: "none",
              borderBottom: active === "skill" ? `3px solid ${COLORS.skill}` : "3px solid transparent",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: active === "skill" ? 800 : 600,
              letterSpacing: "-0.02em",
              background: active === "skill" ? "#fff" : "transparent",
              color: active === "skill" ? COLORS.skill : "rgba(255,255,255,0.72)",
              transition: "all 0.18s ease",
              borderTopStyle: "dashed",
              borderLeftStyle: "dashed",
              borderRightStyle: "dashed",
            }}
          >
            {CONTENT[mode].skill.label}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── Concept Card ─── */
function ConceptCard({ conceptKey, data, color, isActive, onClick }: {
  conceptKey: ConceptKey;
  data: ConceptData;
  color: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      aria-label={`${data.label}: ${data.oneLiner}`}
      style={{
        background: "#fff",
        border: "1.5px solid",
        borderColor: isActive ? color : "#e8e6e1",
        borderTop: `4px solid ${color}`,
        borderRadius: 14,
        padding: "20px 22px 22px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.18s ease",
        boxShadow: isActive
          ? `0 8px 32px ${color}20, 0 2px 8px rgba(0,0,0,0.08)`
          : "0 1px 4px rgba(0,0,0,0.05)",
        transform: isActive ? "translateY(-3px)" : "translateY(0)",
        width: "100%",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          const b = e.currentTarget as HTMLButtonElement;
          b.style.borderColor = color;
          b.style.boxShadow = `0 6px 24px ${color}18, 0 2px 8px rgba(0,0,0,0.06)`;
          b.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          const b = e.currentTarget as HTMLButtonElement;
          b.style.borderColor = "#e8e6e1";
          b.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
          b.style.transform = "translateY(0)";
        }
      }}
    >
      {/* Top row: label + badge */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.025em", color: color }}>
          {data.label}
        </span>
        <span style={{
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: 10,
          background: `${color}12`,
          color: color,
          padding: "3px 9px",
          borderRadius: 20,
          whiteSpace: "nowrap",
          flexShrink: 0,
          border: `1px solid ${color}25`,
          letterSpacing: "0.02em",
        }}>
          {data.roleBadge}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: `${color}18`, marginBottom: 12 }} />

      {/* One-liner */}
      <p style={{ fontSize: 14, color: "#4a4a4a", lineHeight: 1.6, fontWeight: 400 }}>
        {data.oneLiner}
      </p>
    </button>
  );
}

/* ─── Field Label ─── */
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-jetbrains), monospace",
      fontSize: 10,
      textTransform: "uppercase",
      letterSpacing: "0.14em",
      color: "#888",
      marginBottom: 12,
      fontWeight: 600,
    }}>
      {children}
    </p>
  );
}

/* ─── Hero ─── */
function Hero({ mode }: { mode: Mode }) {
  const h = HERO[mode];
  const accentColor = mode === "non-tech" ? "#2d6a4f" : "#1a1a2e";
  const accentBg = mode === "non-tech" ? "#edf7f0" : "#eeeef6";
  const accentText = mode === "non-tech" ? "#1a5c3a" : "#2a2a5e";

  return (
    <section style={{ background: "#fff", borderBottom: "1px solid #ebe9e4" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(48px, 7vw, 80px) clamp(16px, 4vw, 32px) clamp(48px, 7vw, 72px)" }}>

        {/* Eyebrow badge */}
        <div style={{ marginBottom: 24 }}>
          <span style={{
            display: "inline-block",
            background: accentBg,
            color: accentText,
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "6px 14px",
            borderRadius: 999,
            border: `1px solid ${accentColor}25`,
          }}>
            {h.eyebrow}
          </span>
        </div>

        {/* Headline */}
        <h2 style={{
          fontSize: "clamp(2.2rem, 6vw, 4rem)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          color: "#0f0f0f",
          lineHeight: 1.05,
          maxWidth: 700,
          marginBottom: 24,
          whiteSpace: "pre-line",
        }}>
          {h.headline}
        </h2>

        {/* Description */}
        <p style={{ fontSize: "clamp(16px, 2vw, 18px)", lineHeight: 1.75, color: "#555", maxWidth: 620, marginBottom: 52 }}>
          {h.sub}
        </p>

        {/* Info cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16 }}>
          {h.points.map((pt, i) => (
            <div
              key={i}
              style={{
                background: "#faf9f7",
                border: "1.5px solid #ebe8e2",
                borderRadius: 14,
                padding: "22px 22px 24px",
              }}
            >
              {/* Icon + label row */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: `${accentColor}12`,
                  border: `1px solid ${accentColor}20`,
                  flexShrink: 0,
                }}>
                  {pt.icon(accentColor)}
                </span>
                <span style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#1a1a1a",
                  letterSpacing: "-0.01em",
                }}>
                  {pt.label}
                </span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: "#555" }}>
                {pt.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer style={{ background: "#1a1a1a", borderTop: "1px solid #2a2a2a", padding: "32px clamp(16px, 4vw, 32px)" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em" }}>
            Agentic <span style={{ color: "#e8c547" }}>Mindmap</span>
          </p>
          <p style={{ fontSize: 13, color: "#666", marginTop: 4 }}>
            © {new Date().getFullYear()} <span style={{ color: "#999" }}>Jovonne C</span>
          </p>
        </div>

        <a
          href="https://www.linkedin.com/in/jovonnecameron"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            textDecoration: "none",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "-0.01em",
            padding: "10px 20px",
            borderRadius: 10,
            background: "#0a66c2",
            border: "none",
            transition: "opacity 0.15s ease",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
        >
          <LinkedInIcon />
          Jovonne C
        </a>
      </div>
    </footer>
  );
}

/* ─── SVG Icons ─── */
function IconBook({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.966 8.966 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

function IconUsers({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  );
}

function IconLightbulb({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  );
}

function IconCog({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 0 1 0 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 0 1 0-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281Z" />
      <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}

function IconShield({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
