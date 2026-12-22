// Page numbers refer to the completed Bruce handout, including its title page.
export const bruceSource = (pages) =>
  `MEE.Bruce.SecTrans..pdf — PDF ${/^\d+$/.test(pages) ? "p." : "pp."} ${pages}.`;

export function sources(pages, section, references, clarification) {
  return {
    sourceUrl: `https://www.flsenate.gov/Laws/Statutes/2026/${section}`,
    sourceLabel: `Fla. Stat. § ${section} (2026)`,
    courseSources: [
      bruceSource(pages),
      `Florida Statutes (2026) ${references}.`,
      ...(clarification ? [clarification] : []),
    ],
  };
}

export function column(id, title, rows) {
  return {
    id,
    title,
    answers: rows.map(([key, indicator, answer, ...extras]) => ({
      id: `ucc9-${id}-${key}`,
      indicator,
      answer,
      acceptedAnswers: extras.filter((value) => typeof value === "string"),
      ...extras.find((value) => typeof value === "object"),
    })),
  };
}

export function drill(id, title, reviewLevel, pages, prompt, columns, section, references, clarification) {
  return {
    id: `ucc-9-${id}`,
    title: `UCC 9: ${title}`,
    reviewLevel,
    type: "sporcle-grid",
    clueLayout: "above",
    answerLayout: "stacked",
    answerMatching: "active",
    prompt,
    columns,
    ...sources(pages, section, references, clarification),
  };
}
