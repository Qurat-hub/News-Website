const apiKey = "bf46493e68254d5cbf8851b8d723a727"; 
let currentCategory = "general"; 

// Fetch News from NewsAPI
async function fetchNews(category = "general") {
  currentCategory = category;
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&language=en&apiKey=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.articles && data.articles.length > 0) {
      displayHero(data.articles[0]);
      displayNews(data.articles);
    } else {
      document.getElementById("news-container").innerHTML = "<p>No news found.</p>";
    }
  } catch (error) {
    console.error("Error fetching news:", error);
    document.getElementById("news-container").innerHTML = "<p>Failed to load news.</p>";
  }
}


// Display Hero Breaking News
function displayHero(article) {
  if (!article) return;
  document.getElementById("hero-title").innerText = article.title;
  document.getElementById("hero-subtitle").innerText = article.description || "";
  document.getElementById("hero-time").innerText = "⏱ " + new Date(article.publishedAt).toLocaleTimeString();
  document.getElementById("hero-publisher").innerText = article.source.name || "Unknown";
  document.getElementById("hero-btn").onclick = () => window.open(article.url, "_blank");

  document.querySelector(".hero").style.backgroundImage = `url(${article.urlToImage || "https://via.placeholder.com/1200x400"})`;
}

// Display News Grid
function displayNews(articles) {
  const container = document.getElementById("news-container");
  container.innerHTML = "";

  articles.forEach(article => {
    const card = document.createElement("div");
    card.classList.add("news-card");

    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/400x200'}" alt="News Image">
      <div class="news-content">
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <small>🕒 ${new Date(article.publishedAt).toLocaleString()} | ${article.source.name}</small><br>
        <a href="${article.url}" target="_blank">Read More</a>
      </div>
    `;
    container.appendChild(card);
  });
}

// Navbar Category Click
document.querySelectorAll("nav li").forEach(li => {
  li.addEventListener("click", () => fetchNews(li.dataset.category));
});

// Search Filter
document.getElementById("search").addEventListener("input", async (e) => {
  const keyword = e.target.value;
  if (!keyword) return fetchNews(currentCategory);

  const url = `https://newsapi.org/v2/everything?q=${keyword}&language=en&sortBy=publishedAt&apiKey=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.articles && data.articles.length > 0) {
      displayHero(data.articles[0]);
      displayNews(data.articles);
    } else {
      document.getElementById("news-container").innerHTML = "<p>No results found.</p>";
    }
  } catch (error) {
    console.error("Search error:", error);
  }
});

// Navbar Gradient on Scroll
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 50);
});

// Load Initial News
fetchNews();


// Dark Mode Toggle
document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Change icon based on mode
  const btn = document.getElementById("darkModeToggle");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️"; // Light mode icon
  } else {
    btn.textContent = "🌙"; // Dark mode icon
  }
});

// Hamburger menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

