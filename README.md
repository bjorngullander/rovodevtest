Epic: RT-1 — Forge app: show all attributes of selected Computer object in a Jira issue panel

Overview
- Build a Forge app that renders a panel on Jira issue view.
- Panel reads a custom field "Computer item" (single selection) to get an Asset object ID.
- Fetch details via REST (https://api.restful-api.dev/objects/{id}) and display all attributes.
- Style: yellow panel background, red border; Name at top bold; each attribute on a new line.

Child Issues and Plan
1) RT-2: Create VS Code environment
   - Scaffold Forge app (manifest.yml, resolver, UI components)
   - Connect to site gullander0425.atlassian.net; deploy "Hello world" to verify

2) RT-3: Add code to GitHub
   - Initialize git repo, add .gitignore
   - Push to remote GitHub repository

3) RT-4: Get the asset field attributes with REST API
   - Read custom field value programmatically in Forge (issue fields API)
   - Resolve selected Object ID from the field
   - Fetch from https://api.restful-api.dev/objects/{id} in resolver with Forge fetch
   - Return data to UI; handle errors/loading/empty state

4) RT-5: Colorize the panel
   - Apply UI styling: yellow background, red border; Name in bold; show attributes line-by-line

Architecture
- Forge UI Kit app with Jira issuePanel module
- Backend (resolver) to call external REST API using @forge/api fetch
- UI reads via useEffect/query from resolver; no secrets in client

Data Flow
- On issue view load → UI requests data → resolver
- Resolver reads issueKey context → get issue fields → extract Computer item field value → derive external ID → fetch details → return JSON → UI renders

Security & Ops
- Store tokens only in Forge environment variables or secure storage; do not commit secrets
- Add .env.example and .gitignore (done) to protect credentials
- Handle rate limits/errors gracefully; display friendly message

Next Steps
- Confirm field ID/name for "Computer item" (customfield_XXXXX)
- Confirm external API ID format mapping from field value
- Decide repository name and branch strategy
- Implement scaffold and Hello World (RT-2)

Local Dev Prereqs
- Node.js LTS, npm, Atlassian Forge CLI
- forge login, forge register, forge deploy, forge install

This README is a living document. Update as the implementation evolves.
