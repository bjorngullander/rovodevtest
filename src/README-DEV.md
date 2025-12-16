Local development steps (Forge CLI):

1. Prereqs: Node LTS, Atlassian CLI: npm install -g @forge/cli
2. Login: forge login
3. Register app (first time): forge register
4. Update manifest.yml app.id from the registration output
5. Deploy: forge deploy
6. Install on site: forge install --product jira --site gullander0425.atlassian.net
7. Test on an issue: open any issue; see "RT-1 Panel"

Notes
- Adjust COMPUTER_FIELD_NAME via environment variable if the field label differs from "Computer item".
- For colored panel (RT-5), migrate to Custom UI or use Forge UI + Custom UI bridge for richer styling.
