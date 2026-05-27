const timelineSteps = [
  {
    week: "Week 1",
    title: "Get the keys",
    text: "Assign licenses, give the delivery team read-only admin access, and check whether Teams, SharePoint, Purview, and Copilot settings are ready."
  },
  {
    week: "Week 2",
    title: "Clean the room",
    text: "Run SharePoint and Teams checks for ownerless sites, inactive spaces, oversharing, meeting recording rules, and permission problems."
  },
  {
    week: "Week 3",
    title: "Teach the people",
    text: "Train pilot users on Microsoft 365 Copilot and train the wider company on Copilot Chat basics."
  },
  {
    week: "Week 4",
    title: "Plan the next phase",
    text: "Review ERP reporting and integration planning, Copilot configuration, SharePoint knowledge hub setup, and user training."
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
  timelineSteps,
  "timeline",
  (item) => `
    <article class="timeline-card">
      <span>${item.week}</span>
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
