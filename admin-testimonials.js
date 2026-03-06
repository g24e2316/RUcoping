// Admin testimonials: add new testimonials, approve (mark) and reject (remove)
(function(){
    function escapeHtml(str){
        return String(str)
            .replace(/&/g,'&amp;')
            .replace(/</g,'&lt;')
            .replace(/>/g,'&gt;')
            .replace(/\"/g,'&quot;')
            .replace(/'/g,'&#39;');
    }

    function findPendingContainers(){
        const containers = [];
        // admin-dashboard pattern: .dashboard-section with h2 'Pending Testimonials'
        document.querySelectorAll('.dashboard-section').forEach(sec=>{
            const h = sec.querySelector('h2');
            if (h && /pending testimonial/i.test(h.textContent)) containers.push(sec);
        });
        // admin-testimonials pattern: .main with h1 'Pending Testimonials'
        const main = document.querySelector('.main');
        if (main){
            const h1 = main.querySelector('h1');
            if (h1 && /pending testimonial/i.test(h1.textContent)) containers.push(main);
        }
        return containers;
    }

    function createCard(data){
        const card = document.createElement('div');
        card.className = 'card testimonial-card';
        card.dataset.id = data.id || String(Date.now());
        card.innerHTML = `
            <p><strong>Name:</strong> ${escapeHtml(data.name || 'Anonymous')}</p>
            <p><strong>Year:</strong> ${escapeHtml(data.year || '')}</p>
            <p class="testimonial-text">${escapeHtml(data.text || '')}</p>
            <div style="margin-top:8px;">
                <button class="btn approve">Approve</button>
                <button class="btn reject">Reject</button>
            </div>
        `;
        return card;
    }

    function bindCard(card){
        if (!card) return;
        const approve = card.querySelector('.approve');
        const reject = card.querySelector('.reject');

        approve && approve.addEventListener('click', function(){
            if (card.classList.contains('approved')) return;
            card.classList.add('approved');
            // add small badge
            const badge = document.createElement('span');
            badge.textContent = 'Approved';
            badge.style.cssText = 'background:#4CAF50;color:#fff;padding:4px 8px;border-radius:8px;margin-left:8px;font-size:12px;';
            // append badge to first paragraph (name)
            const p = card.querySelector('p');
            if (p) p.appendChild(badge);
            // keep the card visible (per requirement)
        });

        reject && reject.addEventListener('click', function(){
            // animate and remove
            card.style.transition = 'opacity .28s ease, transform .28s ease';
            card.style.opacity = '0';
            card.style.transform = 'translateX(-6px)';
            setTimeout(()=> card.remove(), 320);
        });
    }

    function addTestimonial(data){
        const containers = findPendingContainers();
        if (!containers.length) return;
        containers.forEach(container=>{
            const card = createCard(data);
            // insert at top if there are existing cards
            const first = container.querySelector('.card');
            if (first) container.insertBefore(card, first);
            else container.appendChild(card);
            bindCard(card);
        });
    }

    // initialize existing cards on page
    document.addEventListener('DOMContentLoaded', function(){
        const containers = findPendingContainers();
        containers.forEach(container=>{
            container.querySelectorAll('.card').forEach(bindCard);
        });

        // demo: add a new testimonial shortly after load so admins see live updates
        setTimeout(()=> addTestimonial({name: 'New Student', year: '2nd Year', text: 'The resources were really helpful.'}), 2500);

        // expose helper for manual adding (could be used by websockets/backend)
        window.addTestimonial = addTestimonial;
    });

    // Highlight active sidebar link
    document.addEventListener("DOMContentLoaded", () => {
        const links = document.querySelectorAll(".sidebar a");
        const currentPage = window.location.pathname.split("/").pop();

        links.forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });
    });

    // Live search filter
    const searchInput = document.getElementById("searchInput");

    searchInput.addEventListener("keyup", () => {
        const filter = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(filter) ? "block" : "none";
        });
    });

    document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Mark Complete";
        completeBtn.classList.add("complete-btn");

        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.classList.add("cancel-btn");

        card.appendChild(completeBtn);
        card.appendChild(cancelBtn);

        completeBtn.addEventListener("click", () => {
            completeBtn.style.backgroundColor = "#2B6CB0";
            completeBtn.style.color = "white";
            card.style.backgroundColor = "#d4edda";
            card.style.opacity = "0.7";
        });

        cancelBtn.addEventListener("click", () => {
            cancelBtn.style.backgroundColor = "#f56565";
            cancelBtn.style.color = "white";
            card.style.backgroundColor = "#f8d7da";
            card.style.opacity = "0.7";
        });
    });
});

document.getElementById("sortSelect").addEventListener("change", function () {
    const cardsContainer = document.querySelector(".main");
    const cards = Array.from(document.querySelectorAll(".card"));
    const order = this.value;

    cards.sort((a, b) => {
        const dateA = new Date(a.querySelector(".date").textContent);
        const dateB = new Date(b.querySelector(".date").textContent);

        return order === "asc" ? dateA - dateB : dateB - dateA;
    });

    cards.forEach(card => cardsContainer.appendChild(card));
});

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
            card.style.transition = "all 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150);
    });
});

cancelBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to cancel this appointment?")) {
        card.style.backgroundColor = "#f8d7da";
        card.style.opacity = "0.7";
    }
});

})();
