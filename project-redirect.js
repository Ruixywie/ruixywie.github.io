"use strict";

const oldProject = new URLSearchParams(location.search).get("name");
if (oldProject === "generative-model-research") {
  location.replace("detail.html?experience=huawei");
} else if (oldProject) {
  location.replace("detail.html?project=" + encodeURIComponent(oldProject));
} else {
  location.replace("./#projects");
}
