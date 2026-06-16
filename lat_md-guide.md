# A Complete Beginner's Guide to lat.md

A beginner-friendly guide to installing, setting up, and using lat.md — a knowledge graph for your codebase, written in markdown.

---

## Table of Contents

1. [What is lat.md?](#what-is-latmd)
2. [Installation](#installation)
3. [Quick Start: Your First lat.md Project](#quick-start-your-first-latmd-project)
4. [Project Structure After `lat init`](#project-structure-after-lat-init)
5. [Writing Sections](#writing-sections)
6. [Section Rules](#section-rules)
7. [Wiki Links: Connect Your Docs](#wiki-links-connect-your-docs)
8. [Source Code Links](#source-code-links)
9. [`@lat:` Code Comments: Tie Source to Docs](#lat-code-comments-tie-source-to-docs)
10. [CLI Commands Reference](#cli-commands-reference)
11. [Semantic Search Setup](#semantic-search-setup)
12. [Test Spec Enforcement](#test-spec-enforcement)
13. [Full Worked Example](#full-worked-example)
14. [Best Practices](#best-practices)
15. [Troubleshooting](#troubleshooting)

---

## What is lat.md?

lat.md is a documentation tool that stores knowledge about your project in a **graph** — a set of interconnected markdown files inside a `lat.md/` directory at the root of your project.

**Why use it?**

- **For AI agents** — instead of grepping through your codebase endlessly, agents search the knowledge graph to find key design decisions, business rules, and domain context fast.
- **For humans** — review changes by reading what changed in `lat.md/` first (the *why*), then look at code (the *how*).
- **Knowledge retention** — context from past sessions is captured in the graph, so future sessions don't rediscover everything from scratch.

**Key concepts:**

| Concept | What it does |
|---------|-------------|
| `lat.md/` directory | Lives at your project root; contains markdown files describing architecture, business logic, test specs, etc. |
| Wiki links (`[[...]]`) | Cross-reference between sections and source code. |
| `@lat:` comments | Special comments in source code that link back to docs. |
| `lat check` | Validates all links and refs are correct and nothing is out of sync. |
| `lat search` | Semantic (vector) search across all sections. |

---

## Installation

### Prerequisites

- **Node.js** version 18 or later (preferably 22+)
- **npm** (comes with Node.js)

### Install globally

```bash
npm install -g lat.md
```

Verify it installed:

```bash
lat --help
```

You should see the list of available commands.

---

## Quick Start: Your First lat.md Project

### 1. Navigate to your project

```bash
cd /path/to/your/project
```

### 2. Run `lat init`

```bash
lat init
```

This interactive command will:

1. Detect your project type
2. Ask which AI coding agents you use (opencode, Claude Code, Cursor, etc.)
3. Scaffold a `lat.md/` directory with sample content
4. Create a plugin for your agent so it knows about `lat` commands
5. Create a skill file (`.agents/skills/lat-md/SKILL.md`) that teaches your agent how to write and maintain lat.md files

### 3. Start writing documentation

Create markdown files inside `lat.md/` describing your project. For example:

```markdown
# lat.md/architecture.md

This project is an e-commerce API built with Express and PostgreSQL.

## Auth flow

Users authenticate via JWT tokens issued at login. Tokens expire in 24 hours.

## Database

PostgreSQL with two main tables: `users` and `orders`.
```

### 4. Link your source code

In your source files, add `@lat:` comments pointing back to your docs:

```typescript
// src/auth.ts
// @lat: [[architecture#Auth flow]]
export function login(email: string, password: string) { ... }
```

### 5. Validate everything

```bash
lat check
```

If all links resolve, you'll see `All checks passed`.

---

## Project Structure After `lat init`

Here's what `lat init` sets up:

```
my-project/
├── lat.md/                     # Knowledge graph root
│   ├── lat.md                  # Index file – describes the directory
│   └── .cache/                 # Internal cache for search
├── .opencode/                  # opencode plugin (if you use opencode)
│   ├── plugins/
│   │   └── lat.ts              # Registers lat_* tools for the AI
│   └── package.json
├── .agents/
│   └── skills/
│       └── lat-md/
│           └── SKILL.md        # Teaches the AI how to write lat.md sections
├── AGENTS.md                   # Instructions for AI agents
└── (your source code)
```

**What each file does:**

| File | Purpose |
|------|---------|
| `lat.md/lat.md` | Root index — lists all sections in your knowledge graph. |
| `.opencode/plugins/lat.ts` | Registers `lat_search`, `lat_section`, `lat_check`, etc. as tools your AI agent can call. |
| `.agents/skills/lat-md/SKILL.md` | Loaded when the AI needs to write or edit lat.md files — contains syntax rules, examples, conventions. |
| `AGENTS.md` | Tells the AI to run `lat search` before starting tasks and `lat check` after finishing. |

---

## Writing Sections

A **section** is any heading (H1, H2, H3, ...) in a markdown file inside `lat.md/`. Each section documents one concept.

### File organization

Group related concepts into files:

```
lat.md/
├── architecture.md        # System design, tech stack, deployment
├── auth.md                # Authentication & authorization
├── components.md          # UI component patterns
├── data-flow.md           # How data moves through the system
├── tests.md               # Test specifications
└── lat.md                 # Index (created by lat init)
```

### Writing a section

```markdown
# lat.md/auth.md

## OAuth Flow

Users can log in via Google or GitHub OAuth. The flow is:
1. User clicks "Login with Google"
2. Backend receives an authorization code
3. Backend exchanges it for an access token
4. User identity is extracted from the token

### Token refresh

Access tokens expire after 1 hour. The frontend uses a refresh token stored in an httpOnly cookie to silently obtain new access tokens.
```

**Section IDs are derived from the filename and heading chain:**

| Section | ID |
|---------|-----|
| `# Auth` | `auth` |
| `## OAuth Flow` (under `# Auth`) | `auth#OAuth Flow` |
| `### Token refresh` (under `## OAuth Flow`) | `auth#OAuth Flow#Token refresh` |

These IDs are how you reference sections in wiki links and `@lat:` comments.

---

## Section Rules

lat.md enforces a few structural rules. These keep the knowledge graph consistent and usable by both humans and AI.

### Rule 1: Every section needs a leading paragraph

Immediately after each heading, you must have at least one sentence before any subheadings, lists, or code blocks.

```markdown
## Good Section

This is the required leading paragraph. It summarizes what this section is about.

### Subsection

More details...
```

```markdown
## Bad Section

### Subsection

This is invalid — "Bad Section" has no leading paragraph.
```

### Rule 2: Leading paragraph must be ≤ 250 characters

Keep the first paragraph short (excluding wiki link content). This powers search snippets and command output.

```markdown
## My Section

This sentence is the overview. It should be concise.
```

### Rule 3: Use the full section ID in wiki links

When linking to a section from another file, use the full path: `filename#Heading#Subheading`.

---

## Wiki Links: Connect Your Docs

Wiki links let you cross-reference sections within your knowledge graph.

### Syntax

```markdown
[[target]]           Basic link
[[target|alias]]     Link with custom display text
```

### Linking to another section

```markdown
See [[architecture#Auth flow]] for authentication details.
```

If the filename is unique, you can omit the file extension. If multiple files have the same stem, use the full path:

```markdown
[[architecture#Auth flow]]                    # unique filename
[[lat.md/components#Button]]                  # unambiguous full path
[[auth#OAuth Flow|OAuth implementation]]      # with custom alias text
```

### Short form vs full form

| Form | Example | When to use |
|------|---------|-------------|
| Short | `auth#OAuth Flow` | File stem is unique across `lat.md/` |
| Full | `lat.md/auth#OAuth Flow` | When multiple files share the same stem |

### Linking to a top-level file

If you just want to link to a file (not a specific section):

```markdown
See [[architecture]] for system design.
```

---

## Source Code Links

You can reference specific functions, classes, constants, and methods in your source files directly from lat.md sections.

### Syntax

```markdown
[[path/to/file.ts#symbolName]]
```

### Supported languages

```markdown
[[src/config.ts#getConfigDir]]              # TypeScript function
[[src/server.ts#App#listen]]                # TypeScript class method
[[lib/utils.py#parse_args]]                 # Python function
[[src/lib.rs#Greeter#greet]]               # Rust impl method
[[src/app.go#Greeter#Greet]]               # Go method
[[src/app.h#Greeter]]                      # C struct
```

### Example usage in lat.md

```markdown
## User Login

The [[src/auth.ts#login|login function]] validates credentials and returns a JWT.

The [[src/middleware.ts#requireAuth|requireAuth middleware]] protects all private routes.
```

`lat check` validates that the file and symbol actually exist, so links never go stale.

---

## `@lat:` Code Comments: Tie Source to Docs

Place `@lat:` comments **in your source code** to link implementation back to the documentation sections that describe it.

### Syntax

```typescript
// @lat: [[section-id]]
```

### Examples

**TypeScript / JavaScript / Rust / Go / C:**

```typescript
// @lat: [[architecture#Auth flow]]
export function login(email: string, password: string) { ... }
```

**Python:**

```python
# @lat: [[architecture#Auth flow]]
def login(email, password):
    ...
```

### Rules

- Place the comment next to the **relevant code** (function, class, constant) — not at the top of the file.
- One `@lat:` comment per section per code location. Don't duplicate the same ref.
- `lat check` will flag any `@lat:` ref that points to a non-existent section.

### Why use them?

- When reading source code, you can immediately see which design docs explain *why* the code exists.
- When reviewing changes, `lat check` ensures every documented concept still has code backing it up.

---

## CLI Commands Reference

### `lat init`

Scaffolds a new `lat.md/` knowledge graph in your project.

```bash
lat init
```

Interactive prompts:
- Detects project type and AI agent (opencode, Claude Code, Cursor, etc.)
- Creates the directory structure and plugin files
- Generates `AGENTS.md` with workflow instructions

### `lat check`

Validates everything — wiki links, source code links, `@lat:` refs, section structure.

```bash
lat check
```

Output:
```
All checks passed
```

Or lists errors like:
```
- lat.md/auth.md:5: broken link [[architecture#Missing]] — no matching section found
- src/auth.ts:1: @lat: [[auth#Old Section]] — no matching section found
- lat.md/architecture.md:3: section has no leading paragraph
```

### `lat locate`

Find sections by name — exact match, subsection tail, or fuzzy.

```bash
lat locate "OAuth Flow"
lat locate "Token"
lat locate "login"
```

Returns matching section IDs and file locations.

### `lat section`

Show a section's full content along with its incoming/outgoing references.

```bash
lat section "auth#OAuth Flow"
```

Output includes:
- The section content
- Outgoing wiki links (what this section references)
- Incoming wiki links and `@lat:` refs (what references this section)
- Source code snippets from linked code

### `lat refs`

Find everything that references a given section — both wiki links and `@lat:` code comments.

```bash
lat refs "auth#OAuth Flow"
```

### `lat search`

Semantic (vector) search across all sections. Understands meaning, not just keywords.

```bash
lat search "how do users authenticate?"
lat search "what happens when token expires?"
```

Requires an API key configuration (see [Semantic Search Setup](#semantic-search-setup)).

### `lat expand`

Expands `[[refs]]` in text to their resolved file locations and content. Useful for AI agents preparing context.

```bash
lat expand "Fix the [[auth#OAuth Flow]] implementation"
```

Output converts `[[auth#OAuth Flow]]` to something like:
```
`lat.md/auth.md:5` — OAuth Flow section
```

### `lat mcp`

Starts an MCP (Model Context Protocol) server for editor/IDE integration.

```bash
lat mcp
```

---

## Semantic Search Setup

`lat search` uses embeddings to do semantic (meaning-based) search across your sections. This requires an API key.

### Step 1: Get an API key

- **OpenAI**: Get a key from [platform.openai.com](https://platform.openai.com). It starts with `sk-...`.
- **Vercel AI Gateway**: Get a key from [vercel.com](https://vercel.com). It starts with `vck_...`.

### Step 2: Provide the key

The key is resolved in this order (first one found wins):

1. **Environment variable** `LAT_LLM_KEY` — direct value:
   ```bash
   export LAT_LLM_KEY="sk-your-key-here"
   ```

2. **Environment variable** `LAT_LLM_KEY_FILE` — path to a file containing the key:
   ```bash
   export LAT_LLM_KEY_FILE="/path/to/keyfile"
   ```

3. **Environment variable** `LAT_LLM_KEY_HELPER` — shell command that prints the key:
   ```bash
   export LAT_LLM_KEY_HELPER="pass show lat-llm-key"
   ```

4. **Config file** — saved by `lat init`. Run `lat config` to see where it's stored.

### Step 3: Try it

```bash
lat search "what does the login endpoint do?"
```

If configured correctly, it returns semantically relevant sections ranked by relevance.

---

## Test Spec Enforcement

lat.md has a special feature for test specifications: you can mark a file with `require-code-mention: true` and every leaf section must be referenced by a `@lat:` comment in test code.

### Setup

Add frontmatter to your test spec file:

```markdown
---
lat:
  require-code-mention: true
---
# Tests

Authentication and authorization test specifications.

## User login

Verify credential validation and error handling for the login endpoint.

### Rejects expired tokens

Tokens past their expiry timestamp are rejected with 401, even if otherwise valid.

### Handles missing password

Login request without a password field returns 400 with a descriptive error.
```

### Link tests to specs

In your actual test code:

```python
# @lat: [[tests#User login#Rejects expired tokens]]
def test_rejects_expired_tokens():
    ...

# @lat: [[tests#User login#Handles missing password]]
def test_handles_missing_password():
    ...
```

### Validation

`lat check` will flag:
- Any spec section that has no matching `@lat:` comment in code
- Any `@lat:` comment pointing to a non-existent spec section

This keeps your test suite documented and ensures every spec is implemented.

---

## Full Worked Example

Let's walk through adding lat.md to a hypothetical Node.js/Express project.

### Step 1: Install and init

```bash
npm install -g lat.md
cd my-express-api
lat init
```

### Step 2: Create documentation files

**`lat.md/architecture.md`:**

```markdown
# Architecture

This API is built with Express.js and uses PostgreSQL for persistence.

## Request pipeline

All requests pass through logging, auth, and rate-limiting middleware before reaching route handlers.

[[src/middleware/logger.ts]] logs every request. [[src/middleware/auth.ts]] verifies JWT tokens. [[src/middleware/rateLimit.ts]] enforces per-IP limits.

## Database

PostgreSQL 16 with the `users`, `orders`, and `products` tables.

The [[src/db/pool.ts|connection pool]] is managed by the `pg` library with a max of 20 connections.
```

**`lat.md/auth.md`:**

```markdown
# Auth

Users authenticate via JWT. This section covers token generation, verification, and refresh.

## JWT generation

Tokens are generated at login via [[src/auth/token.ts#generateToken]]. They include `userId` and `role` in the payload.

## Token verification

The [[src/middleware/auth.ts#requireAuth]] middleware extracts the token from the `Authorization` header, verifies it, and attaches the decoded payload to `req.user`.
```

### Step 3: Add `@lat:` comments in source

**`src/middleware/auth.ts`:**

```typescript
// @lat: [[architecture#Request pipeline]]
// @lat: [[auth#Token verification]]
export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
        const decoded = verify(token, process.env.JWT_SECRET!);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ error: "Invalid token" });
    }
}
```

**`src/auth/token.ts`:**

```typescript
// @lat: [[auth#JWT generation]]
export function generateToken(user: { id: number; role: string }): string {
    return sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, {
        expiresIn: "24h",
    });
}
```

### Step 4: Validate

```bash
lat check
```

### Step 5: Use search

```bash
lat search "how are tokens verified?"
```

### Step 6: Iterate

As your codebase evolves, update the lat.md files and run `lat check` to keep everything in sync.

---

## Best Practices

### Do

- **Start small** — document the most important concepts first (architecture, auth, data flow) and expand over time.
- **One concept per section** — if a section covers multiple ideas, split it.
- **Keep leading paragraphs short** — a single sentence that captures the essence (≤250 chars).
- **Cross-reference liberally** — use wiki links to connect related concepts.
- **Run `lat check` often** — especially before committing changes.
- **Let your AI agent maintain the graph** — agents can add new sections and update existing ones as they work.

### Don't

- **Don't duplicate code** — lat.md explains *why*, not *how*. Let the code speak for itself.
- **Don't write step-by-step code walkthroughs** — the code is the walkthrough.
- **Don't write temporary notes or TODOs** — lat.md is for permanent, stable knowledge.
- **Don't put everything in one file** — split into meaningful groups (architecture, auth, components, tests, etc.).
- **Don't leave broken links** — always run `lat check` to catch stale references.

### When to add a new section

- A new feature involves non-obvious design decisions
- You find yourself explaining the same concept multiple times
- A PR contains business logic that isn't obvious from the code alone
- You're adding tests for a corner case

### When to update an existing section

- The behavior described in the section changes
- A referenced function is renamed or moved
- The section content no longer matches the actual code

---

## Troubleshooting

### `lat: command not found`

The installation didn't work or npm global bin isn't in your PATH.

```bash
# Try again
npm install -g lat.md

# Check npm global bin path
npm bin -g

# Add to PATH if needed (add this to ~/.bashrc or ~/.zshrc)
export PATH=$(npm bin -g):$PATH
```

### `lat check` reports broken links

A wiki link or `@lat:` ref points to something that doesn't exist.

```bash
# Common causes:
# - Typo in section ID (case-sensitive)
# - Section was renamed but links weren't updated
# - File was moved or deleted
# - Wrong heading level in the section ID

# Fix: locate the correct section name
lat locate "partial name"

# Then update the broken link
```

### `lat check` says "section has no leading paragraph"

Every heading must be followed by at least one sentence of text before any subheading.

```markdown
## My Section

Add a sentence here describing what this section covers.

### Subsection
...
```

### Semantic search returns no results

You need to configure an API key:

```bash
export LAT_LLM_KEY="sk-your-key-here"
lat search "your query"
```

### My AI agent doesn't know about lat.md

`lat init` should have set this up. If not:

- **opencode**: The `.opencode/plugins/lat.ts` file registers the tools. Make sure it exists.
- **Claude Code**: `lat init` creates a `CLAUDE.md` with instructions.
- **Cursor**: The `AGENTS.md` file contains the instructions.

### How do I update after `lat init`?

There's no `lat update` command — just edit the markdown files directly, add new sections, and run `lat check` to validate.

---

## Summary

| Command | Purpose |
|---------|---------|
| `npm i -g lat.md` | Install the CLI |
| `lat init` | Scaffold `lat.md/` in your project |
| `lat check` | Validate all links and refs |
| `lat locate "query"` | Find sections by name |
| `lat section "id"` | Show section content with refs |
| `lat refs "id"` | Find what references a section |
| `lat search "query"` | Semantic search |
| `lat expand "text"` | Resolve `[[refs]]` in text |

**Core workflow:**

1. Write markdown in `lat.md/` describing what matters
2. Link concepts with `[[wiki links]]`
3. Tie source code to docs with `// @lat: [[section-id]]`
4. Run `lat check` to keep everything in sync
5. Search the graph with `lat search` when you need context

---

*For more information, visit [github.com/1st1/lat.md](https://github.com/1st1/lat.md) or run `lat --help`.*
