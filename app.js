const profiles = [
  { name: "Amara", age: 22, district: "Kampala", university: "Makerere University", initials: "A", tag: "Books & brunch", bg: "linear-gradient(145deg, #f3ddd1, #e9b9a2)", avatar: "linear-gradient(145deg, #bd735e, #e6a180)" },
  { name: "Nia", age: 21, district: "Kampala", university: "Kyambogo University", initials: "N", tag: "Live music", bg: "linear-gradient(145deg, #e4dce9, #c2b5d1)", avatar: "linear-gradient(145deg, #837393, #bba8c5)" },
  { name: "Zuri", age: 23, district: "Wakiso", university: "Nkumba University", initials: "Z", tag: "Art & sunsets", bg: "linear-gradient(145deg, #e6e1ca, #cec897)", avatar: "linear-gradient(145deg, #8b8b5e, #c1b878)" },
  { name: "Imani", age: 22, district: "Mbarara", university: "Mbarara University of Science and Technology", initials: "I", tag: "Coffee person", bg: "linear-gradient(145deg, #ead7d4, #d6b0ad)", avatar: "linear-gradient(145deg, #a56d68, #d79a91)" },
  { name: "Asha", age: 24, district: "Jinja", university: "Busoga University", initials: "A", tag: "Weekend hikes", bg: "linear-gradient(145deg, #d6e3d8, #b2c9b8)", avatar: "linear-gradient(145deg, #678b72, #9fb99f)" },
  { name: "Tendo", age: 21, district: "Kampala", university: "Victoria University", initials: "T", tag: "Food adventures", bg: "linear-gradient(145deg, #f0dfc8, #e4c29b)", avatar: "linear-gradient(145deg, #af815a, #d6a778)" },
  { name: "Lulu", age: 23, district: "Gulu", university: "Gulu University", initials: "L", tag: "Dance & culture", bg: "linear-gradient(145deg, #e6d4df, #d0adc1)", avatar: "linear-gradient(145deg, #956d88, #c193ae)" },
  { name: "Maya", age: 22, district: "Mbale", university: "Islamic University in Uganda", initials: "M", tag: "Nature lover", bg: "linear-gradient(145deg, #d8e2e8, #b4c8d3)", avatar: "linear-gradient(145deg, #668395, #96b1c0)" }
];

const grid = document.querySelector("#profile-grid");
const searchInput = document.querySelector("#search-input");
const districtFilter = document.querySelector("#district-filter");
const universityFilter = document.querySelector("#university-filter");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
let toastTimer;

function addOptions(select, values) {
  [...new Set(values)].sort().forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function createCard(profile) {
  const card = document.createElement("article");
  card.className = "profile-card";
  card.innerHTML = `
    <div class="profile-visual" style="--profile-bg: ${profile.bg}; --avatar-bg: ${profile.avatar}">
      <span class="profile-tag">${profile.tag}</span>
      <span class="profile-avatar" aria-hidden="true">${profile.initials}</span>
    </div>
    <div class="profile-details">
      <div class="profile-topline"><h3 class="profile-name">${profile.name}</h3><span class="profile-age">${profile.age}</span></div>
      <p class="profile-location">${profile.district} District</p>
      <p class="profile-university">${profile.university}</p>
      <button class="profile-button" type="button" aria-pressed="false">Say hello <span aria-hidden="true">↗</span></button>
    </div>`;
  const button = card.querySelector(".profile-button");
  button.addEventListener("click", () => {
    const message = encodeURIComponent(`Hi, I found ${profile.name}'s profile on Delulu and would like to say hello.`);
    window.open(`https://wa.me/256732311094?text=${message}`, "_blank", "noopener,noreferrer");
    showToast(`Opening WhatsApp to contact Delulu about ${profile.name}.`);
  });
  return card;
}

function renderProfiles() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const district = districtFilter.value;
  const university = universityFilter.value;
  const matches = profiles.filter((profile) => {
    const matchesQuery = !query || `${profile.name} ${profile.district} ${profile.university}`.toLocaleLowerCase().includes(query);
    return matchesQuery && (!district || profile.district === district) && (!university || profile.university === university);
  });

  grid.replaceChildren(...matches.map(createCard));
  resultCount.textContent = `${matches.length} ${matches.length === 1 ? "profile" : "profiles"}`;
  emptyState.hidden = matches.length > 0;
  grid.hidden = matches.length === 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

addOptions(districtFilter, profiles.map((profile) => profile.district));
addOptions(universityFilter, profiles.map((profile) => profile.university));
searchInput.addEventListener("input", renderProfiles);
districtFilter.addEventListener("change", renderProfiles);
universityFilter.addEventListener("change", renderProfiles);
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  districtFilter.value = "";
  universityFilter.value = "";
  renderProfiles();
  searchInput.focus();
});

renderProfiles();
