/* ========= news data (8 curated articles) =========
   Each article: id, title, img, snippet, content, category, time, author
*/
const newsData = [
  {
    id: 1,
    category: "india",
    title: "Historic voter turnout: India sets a new record",
    img: "https://images.unsplash.com/photo-1526481280698-6f06d5c6e3b6?auto=format&fit=crop&w=1400&q=60",
    snippet: "A nationwide surge in participation as citizens head to polls in record numbers.",
    time: "2 hours ago",
    author: "Editorial Desk",
    content: `In a landmark democratic exercise, voters across the nation turned out in record numbers. Officials
    attribute the surge to intensive voter awareness campaigns, easier polling access and a highly contested election cycle.
    Early tallies suggest turnout climbed past previous records, signaling robust civic engagement. Political analysts note
    that the high participation could shape the mandate for the next government and underline the vital role of grassroots campaigns.`
  },

  {
    id: 2,
    category: "tech",
    title: "India accelerates as a global AI innovation hub",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=60",
    snippet: "Startups and research labs are pushing new AI applications across industries.",
    time: "5 hours ago",
    author: "Tech Desk",
    content: `Over the last five years, India has moved rapidly from early-stage AI experimentation to deployment
    across healthcare, agriculture and financial services. A wave of startups is translating core research into
    practical solutions, while incubators and capital inflows are fuelling growth. Policy updates and university partnerships
    are strengthening a pipeline of talent, setting the stage for global collaboration.`
  },

  {
    id: 3,
    category: "sports",
    title: "Last-ball thriller: India clinches a nail-biter",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=60",
    snippet: "A pulsating finish as the home side edges past their rivals in a final over spectacle.",
    time: "1 hour ago",
    author: "Sports Desk",
    content: `In front of a roaring crowd, the match came down to the final over. A bold stroke and quick running
    sealed victory for the home side, adding another classic chapter to the rivalry. Players credited calm execution
    under pressure and support from the stands for their late surge. Celebrations followed the tense finish, reflecting
    the dramatic nature of modern limited-overs cricket.`
  },

  {
    id: 4,
    category: "world",
    title: "Global markets rally after positive economic data",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=60",
    snippet: "Shares climbed worldwide after better-than-expected manufacturing numbers were released.",
    time: "6 hours ago",
    author: "Market Desk",
    content: `Markets rallied as new data signalled stronger manufacturing output and resilient consumer demand.
    Investors reacted positively to the figures, pushing major indices upward. Economists caution that while short-term
    sentiment is buoyant, structural challenges remain in balancing growth with inflationary pressures.`
  },

  {
    id: 5,
    category: "entertainment",
    title: "Major studio announces a high-budget epic: release slated next year",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=60",
    snippet: "A star-studded cast and ambitious production promise a summer blockbuster.",
    time: "12 hours ago",
    author: "Entertainment Desk",
    content: `The studio's announcement has already generated excitement across fans and industry watchers.
    Promises include ground-breaking visual effects, a celebrated director, and a musical score by a renowned composer.
    Early buzz suggests the film aims to be an international draw.`
  },

  {
    id: 6,
    category: "india",
    title: "Monsoon rejuvenates Delhi's air quality temporarily",
    img: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1400&q=60",
    snippet: "A spell of rain and improved winds have brought temporary relief to the capital.",
    time: "1 day ago",
    author: "Environment Desk",
    content: `After a week of heavy pollution, recent showers cleared the air, resulting in noticeable improvements in visibility.
    Authorities urge continued action on emissions and the adoption of long-term measures to sustain air quality gains.`
  },

  {
    id: 7,
    category: "world",
    title: "Diplomatic talks aim to ease regional tensions",
    img: "https://images.unsplash.com/photo-1549921296-3a6f6f6cc3d8?auto=format&fit=crop&w=1400&q=60",
    snippet: "Leaders meet for a summit emphasizing dialogue and de-escalation.",
    time: "8 hours ago",
    author: "Foreign Desk",
    content: `Top diplomats convened to discuss a range of concerns. The summit focused on mechanisms to build trust
    and expand cooperation on trade and security. Observers viewed the meeting as a constructive step toward calmer relations.`
  },

  {
    id: 8,
    category: "sports",
    title: "Rising star debuts in international arena with match-winning innings",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1400&q=60",
    snippet: "A breakthrough performance marks a new talent to watch in the coming seasons.",
    time: "2 days ago",
    author: "Sports Desk",
    content: `Debutants often face pressure, but this player delivered a composed and prolific innings that turned the game.
    Analysts praised the temperament and shot selection, forecasting a bright future in international competitions.`
  ]
];

/* ========= Utilities ========= */
function qsParam(key){
  return new URLSearchParams(location.search).get(key);
}

/* Render masonry (used on index and articles pages) */
function renderMasonry(containerId, items){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = "";
  items.forEach(a=>{
    const node = document.createElement("a");
    node.className = "article-card";
    node.href = `article.html?id=${a.id}`;
    node.setAttribute("aria-label", a.title);
    node.innerHTML = `
      <div class="card-media">
        <img loading="lazy" src="${a.img}" alt="${a.title}">
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="category-pill">${a.category.toUpperCase()}</span>
          <small class="muted">${a.time}</small>
        </div>
        <h3 class="card-title">${a.title}</h3>
        <p class="card-snippet">${a.snippet}</p>
      </div>
    `;
    container.appendChild(node);
  });
}

/* ====== Index page behavior ====== */
document.addEventListener("DOMContentLoaded",()=>{
  const masonryEl = document.getElementById("masonry");
  if(masonryEl){
    // show ALL articles (lightweight set of 8)
    renderMasonry("masonry", newsData);

    // set active nav link on index
    document.querySelectorAll(".nav-link").forEach(n => {
      if(n.getAttribute("href").includes("genre=all")) n.classList.add("active");
    });
  }

  // articles.html behavior: show category
  const genreMasonry = document.getElementById("genreMasonry");
  if(genreMasonry){
    const genre = qsParam("genre") || "all";
    const titleEl = document.getElementById("categoryTitle");
    const descEl = document.getElementById("categoryDesc");
    let filtered = newsData;
    if(genre !== "all"){
      filtered = newsData.filter(d => d.category === genre);
      titleEl.textContent = genre.toUpperCase() + " NEWS";
      descEl.textContent = `Showing ${filtered.length} curated stories in ${genre}.`;
    } else {
      titleEl.textContent = "All News";
      descEl.textContent = `Showing ${filtered.length} curated stories across categories.`;
    }
    renderMasonry("genreMasonry", filtered);

    // highlight active nav
    document.querySelectorAll(".nav-link").forEach(n=>{
      if(n.getAttribute("href").includes(`genre=${genre}`)) n.classList.add("active");
      if(genre==="all" && n.getAttribute("href").includes("genre=all")) n.classList.add("active");
    });
  }

  // article.html: show a single article
  const fullArticle = document.getElementById("fullArticle");
  if(fullArticle){
    const id = Number(qsParam("id"));
    const article = newsData.find(x => x.id === id);
    if(!article){
      fullArticle.innerHTML = `<p class="muted">Article not found.</p>`;
      return;
    }

    fullArticle.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <p class="kicker" style="color:var(--accent);font-weight:700;margin:0">${article.category.toUpperCase()}</p>
          <h1 style="margin:6px 0 8px 0">${article.title}</h1>
          <div style="color:var(--muted);font-family:var(--sans)">
            <small>${article.author} • ${article.time}</small>
          </div>
        </div>
        <div style="text-align:right">
          <a href="articles.html?genre=${article.category}" class="nav-link" style="background:transparent;padding:6px 10px;border-radius:8px;">More ${article.category}</a>
        </div>
      </header>

      <div class="article-visual hero-img">
        <img src="${article.img}" alt="${article.title}">
      </div>

      <p class="lead">${article.snippet}</p>

      <div class="article-body">
        ${article.content.split("\n").map(p => `<p>${p.trim()}</p>`).join("")}
      </div>
    `;
  }
});
