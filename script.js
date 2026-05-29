const workItems = [
  {
    title: "Finish Fireflies setup",
    text: "Get all 20 identified Teams meeting organizers registered, connected to Microsoft 365, and verified."
  },
  {
    title: "Confirm Copilot rollout group",
    text: "Start with 50 Microsoft 365 Copilot licenses for users expected to search company knowledge and use Copilot regularly."
  },
  {
    title: "Prepare KiZan proposal review",
    text: "Review the revised proposal focused on ERP reporting, integration planning, Copilot configuration, SharePoint Knowledge Hub, and training."
  },
  {
    title: "Plan user enablement",
    text: "Keep training simple so leadership, managers, and end users understand how Copilot and Fireflies fit into daily work."
  }
];

const dictionary = [
  {
    term: "Copilot",
    meaning: "A work helper that can answer questions using approved Microsoft 365 content."
  },
  {
    term: "Fireflies",
    meaning: "A meeting note taker. It records, transcribes, and helps people search meetings."
  },
  {
    term: "Teams recordings",
    meaning: "Meeting video, audio, and transcripts from Microsoft Teams."
  },
  {
    term: "SharePoint",
    meaning: "A shared file cabinet for company documents."
  },
  {
    term: "Fabric",
    meaning: "The Microsoft data workspace where Power BI reports can live."
  },
  {
    term: "Power BI",
    meaning: "Dashboards and reports that show company numbers in charts."
  },
  {
    term: "AMS",
    meaning: "Arkay business data like customers, jobs, orders, and financial activity."
  },
  {
    term: "Scope targeting",
    meaning: "Telling Copilot exactly where to search, like Teams messages, SharePoint files, or order data."
  }
];

function renderCards(items, targetId, template) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = items.map(template).join("");
}

renderCards(
  workItems,
  "workItems",
  (item) => `
    <article class="work-card">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `
);

renderCards(
  dictionary,
  "dictionaryGrid",
  (item) => `
    <article class="dictionary-card">
      <strong>${item.term}</strong>
      <p>${item.meaning}</p>
    </article>
  `
);
