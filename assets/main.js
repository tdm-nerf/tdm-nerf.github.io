"use strict";
const config = window.PAPER_CONFIG || {};
if (config.authors?.length) {
  document.getElementById("authors").replaceChildren(...config.authors.map(author => {
    const span = document.createElement("span");
    span.className = "author";
    span.textContent = author.name;
    if (author.superscript) {
      const sup = document.createElement("sup");
      sup.textContent = author.superscript;
      span.append(sup);
    }
    return span;
  }));
}
if (config.affiliations?.length) document.getElementById("affiliations").textContent = config.affiliations.join("\n");
for (const [id, url, label] of [["paper-link", config.paperUrl, "Paper PDF"], ["dataset-link", config.datasetUrl, "Dataset"]]) {
  if (!url) continue;
  const parsed = new URL(url, location.href);
  if (!["http:", "https:"].includes(parsed.protocol)) continue;
  const link = document.getElementById(id);
  link.href = parsed.href;
  link.removeAttribute("aria-disabled");
  link.setAttribute("aria-label", label);
  link.querySelector(".availability").remove();
}
