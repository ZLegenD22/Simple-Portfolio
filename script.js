// Smooth scroll to blog section
function scrollToBlog() {
  document.getElementById("blog").scrollIntoView({ behavior: "smooth" });
}

// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));

// Dark/Light theme toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Blog posts data
const posts = [
   { title: "Travel Guide", image: "background.jpg", content: "Everything you need to know about visiting Marinduque, including tips on beaches, Caves, Mountains and culture." },
   { title: "Churches", image: "churches.jpg", content: "Explore the top destinations in Marinduque, from historical landmarks to scenic landscapes." },
   { title: "Beaches", image: "beaches.jpg", content: "A comprehensive guide to Beaches through Marinduque and discovering hidden paradise." },
   { title: "Caves", image: "caves.jpg", content: "A comprehensive guide to underground cave through Marinduque and discovering hidden gems." },
   { title: "Mountains", image: "mountains.jpg", content: "A comprehensive guide to hiking through Marinduque and discovering beautiful scenery." },
   { title: "Island Hopping", image: "islands.jpg", content: "A comprehensive guide to Island hopping through small boat and discovering hidden gems." }
];

// Load blog posts dynamically with lazy-loading
const blogContainer = document.getElementById("blog-posts");
posts.forEach(post => {
  const postDiv = document.createElement("div");
  postDiv.classList.add("blog-post", "fade-in");
  postDiv.innerHTML = `<img loading="lazy" src="${post.image}" alt="${post.title}"><h3>${post.title}</h3><p>${post.content}</p>`;
  blogContainer.appendChild(postDiv);
});

// IntersectionObserver for fade-in animations (cards & sections)
const faders = document.querySelectorAll(".fade-in, .fade-in-section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.3 });
faders.forEach(fader => observer.observe(fader));

// Back-to-top button
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  if(window.scrollY > 300) backToTop.style.display = "block";
  else backToTop.style.display = "none";
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top:0, behavior:"smooth" });
});

    

  