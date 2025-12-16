import api, { route, fetch } from "@forge/api";

const COMPUTER_FIELD_NAME = process.env.COMPUTER_FIELD_NAME || "Computer item";

async function getComputerFieldId() {
  const res = await api.asApp().requestJira(route`/rest/api/3/field`);
  if (!res.ok) throw new Error(`Failed to list fields: ${res.status}`);
  const fields = await res.json();
  const match = fields.find(f => (f.name === COMPUTER_FIELD_NAME) || (f?.schema?.customId === COMPUTER_FIELD_NAME));
  if (!match) throw new Error(`Field not found by name: ${COMPUTER_FIELD_NAME}`);
  return match.id; // like customfield_12345
}

async function getIssueFieldValue(issueKey, fieldId) {
  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=${fieldId}`);
  if (!res.ok) throw new Error(`Failed to load issue ${issueKey}: ${res.status}`);
  const data = await res.json();
  return data?.fields?.[fieldId] ?? null;
}

async function fetchExternalObject(objectId) {
  const url = `https://api.restful-api.dev/objects/${encodeURIComponent(objectId)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`External API failed: ${res.status}`);
  return res.json();
}

export async function fetchComputer(event, context) {
  try {
    const issueKey = context?.platformContext?.issueKey;
    if (!issueKey) return { error: "Missing issueKey in context" };

    const fieldId = await getComputerFieldId();
    const value = await getIssueFieldValue(issueKey, fieldId);

    if (!value) return { empty: true, message: `No value in field ${COMPUTER_FIELD_NAME}` };

    // Assuming the field stores an object with an id property or a string id
    const objectId = typeof value === 'string' ? value : (value.id || value.key || value.value || value.name);
    if (!objectId) return { error: `Could not determine object id from field value` };

    const data = await fetchExternalObject(objectId);
    return { data };
  } catch (e) {
    return { error: String(e?.message || e) };
  }
}
