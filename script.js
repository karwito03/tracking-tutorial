/* =========================
   DARK MODE
========================= */
function toggleDark() {
    document.body.classList.toggle("dark");

    // simpan preferensi
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// load theme saat halaman dibuka
(function () {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
})();

/* =========================
   BLOG SEARCH
========================= */
function searchPost() {
    const input = document.getElementById("searchInput");
    const filter = input.value.toLowerCase();
    const posts = document.querySelectorAll("#postList article");

    posts.forEach(post => {
        const text = post.innerText.toLowerCase();
        post.style.display = text.includes(filter) ? "block" : "none";
    });
}

/* =========================
   FILTER CATEGORY
========================= */
function filterPost(category) {
    const posts = document.querySelectorAll("#postList article");

    posts.forEach(post => {
        const cat = post.getAttribute("data-category");

        if (category === "all" || cat === category) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }
    });
}

/* =========================
   BLOG STATISTIC
========================= */
function blogStat() {
    const posts = document.querySelectorAll("#postList article");
    const categories = new Set();

    posts.forEach(post => {
        categories.add(post.getAttribute("data-category"));
    });

    const totalPost = document.getElementById("totalPost");
    const totalCat = document.getElementById("totalCat");

    if (totalPost) totalPost.textContent = posts.length;
    if (totalCat) totalCat.textContent = categories.size;
}

// jalankan statistik setelah load
document.addEventListener("DOMContentLoaded", blogStat);
