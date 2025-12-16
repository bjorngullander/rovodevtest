import ForgeUI, { render, IssuePanel, Text, useProductContext } from "@forge/ui";

const App = () => {
  const context = useProductContext();
  const issueKey = context?.platformContext?.issueKey || "";
  return (
    <IssuePanel>
      <Text>Hello world from RT-1 Forge panel!</Text>
      <Text>Issue: {issueKey}</Text>
      <Text>Next: fetch Computer item and display attributes.</Text>
    </IssuePanel>
  );
};

export const run = render(<App />);
