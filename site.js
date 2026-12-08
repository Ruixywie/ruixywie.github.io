"use strict";

const collections = {
  experience: {entries: experiences, label: "实习", section: "experience"},
  project: {entries: projects, label: "项目", section: "projects"},
};

function detailUrl(type, slug) {
  return "detail.html?" + type + "=" + encodeURIComponent(slug);
}

function entryMeta(entry) {
  return entry.date ? entry.kind + " · " + entry.date : entry.kind;
}

function fillCards(grid, type) {
  const template = document.querySelector("#resume-card");
  for (const entry of collections[type].entries) {
    const card = template.content.cloneNode(true);
    card.querySelector("article").id = entry.slug;
    card.querySelector(".resume-card").href = detailUrl(type, entry.slug);
    card.querySelector(".card-title").textContent = entry.name;
    card.querySelector(".card-summary").textContent = entry.summary;
    card.querySelector("canvas").dataset.art = entry.art;

    card.querySelector(".card-meta").textContent = entryMeta(entry);
    grid.append(card);
  }
}

function createTable(comparison) {
  const wrapper = document.querySelector("#detail-table").content.firstElementChild.cloneNode(true);
  const table = wrapper.querySelector("table");
  table.caption.textContent = comparison.caption;

  for (const label of comparison.columns) {
    const heading = document.createElement("th");
    heading.scope = "col";
    heading.textContent = label;
    table.tHead.rows[0].append(heading);
  }

  for (const [label, ...values] of comparison.rows) {
    const row = table.tBodies[0].insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);
    for (const value of values) row.insertCell().textContent = value;
  }
  return wrapper;
}

function createFigure(data) {
  const figure = document.createElement("figure");
  figure.className = "case-figure";
  const link = document.createElement("a");
  link.href = data.src;
  const image = document.createElement("img");
  image.src = data.src;
  image.alt = data.alt;
  image.width = data.width;
  image.height = data.height;
  image.loading = "lazy";
  image.decoding = "async";
  link.append(image);
  const caption = document.createElement("figcaption");
  caption.textContent = data.caption;
  figure.append(link, caption);
  return figure;
}

function createBlock(block) {
  if (typeof block === "string") {
    const paragraph = document.createElement("p");
    paragraph.textContent = block;
    return paragraph;
  }
  if (block.src) return createFigure(block);
  return createTable(block);
}

function addOutlineLink(list, id, title) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + id;
  link.textContent = title;
  item.append(link);
  list.append(item);
}

function fillResources(links) {
  const panel = document.querySelector("#detail-resources");
  const list = panel.querySelector("ul");
  for (const [label, url] of links) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = url;
    link.textContent = label;
    item.append(link);
    list.append(item);
  }
  panel.hidden = false;
}

function fillDetail(detail) {
  const params = new URLSearchParams(location.search);
  const type = Object.keys(collections).find(key => params.has(key));
  const collection = collections[type];
  const index = collection?.entries.findIndex(entry => entry.slug === params.get(type));
  const entry = collection?.entries[index];

  if (!entry) {
    document.querySelector("#entry-missing").hidden = false;
    return;
  }

  const back = document.querySelector("#detail-back");
  back.href = "./#" + collection.section;
  back.textContent = "全部" + collection.label;
  document.querySelector("#" + type + "-nav").setAttribute("aria-current", "true");

  document.title = entry.name + " · 苑轩昊";
  document.querySelector("#detail-kind").textContent = entryMeta(entry);
  document.querySelector("#detail-title").textContent = entry.name;
  document.querySelector("#detail-lead").textContent = entry.lead;
  detail.querySelector("canvas").dataset.art = entry.art;

  const tags = document.querySelector("#detail-tags");
  for (const tag of entry.tags) {
    const item = document.createElement("li");
    item.textContent = tag;
    tags.append(item);
  }

  const body = document.querySelector("#detail-body");
  const outline = document.querySelector("#detail-outline");
  for (const [id, title, ...blocks] of entry.sections) {
    const section = document.createElement("section");
    section.id = id;
    const heading = document.createElement("h2");
    heading.textContent = title;
    section.append(heading, ...blocks.map(createBlock));
    body.append(section);
    addOutlineLink(outline, id, title);
  }

  if (entry.comparison) {
    const panel = document.querySelector("#detail-comparison");
    panel.append(createTable(entry.comparison));
    panel.hidden = false;
    addOutlineLink(outline, panel.id, "模型对照");
  }
  if (entry.links) {
    fillResources(entry.links);
    addOutlineLink(outline, "detail-resources", "项目资料");
  }

  const next = collection.entries[(index + 1) % collection.entries.length];
  const nextLink = document.querySelector("#next-entry");
  nextLink.href = detailUrl(type, next.slug);
  nextLink.textContent = "下一项" + collection.label + " · " + next.name;
  detail.hidden = false;

  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

const experienceGrid = document.querySelector("#experience-grid");
const projectGrid = document.querySelector("#project-grid");
const detail = document.querySelector("#resume-detail");
if (experienceGrid) fillCards(experienceGrid, "experience");
if (projectGrid) fillCards(projectGrid, "project");
if (detail) fillDetail(detail);
initializeArt();
