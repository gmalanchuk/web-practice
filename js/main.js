const openModalButton = document.getElementById("openModal");


openModalButton.addEventListener("click", () => {
    const closeModalButton = document.getElementById("closeModal");
    const modalBody = document.getElementById("modalBody");
    const modal = document.getElementById("modal");

    modal.classList.remove("is-hidden");

    fetch("modal-form.html")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Помилка завантаження форми");
            }
            return response.text();
        })
        .then((html) => {
            modalBody.innerHTML = html;

            const form = document.getElementById("requestForm");
            window.initializeModalForm(form);
        })
        .catch((error) => {
            console.error(error);
            modalBody.textContent =
                "Не вдалося завантажити форму";
        });

    closeModalButton.addEventListener("click", () => {
        modal.classList.add("is-hidden");
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("is-hidden");
        }
    });
});


const menu = document.getElementById("catalogMenu")
const menuButton = document.getElementById("menuButton");

menuButton.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// event.target елемент на який натиснули
menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menu.classList.remove("active");
    }
});

const catalog = document.querySelector(".catalog");
document.addEventListener("click", (event) => {
    if (!catalog.contains(event.target)) {
        menu.classList.remove("active");
    }
});


const animatedElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
            // else {entry.target.classList.remove("active");}
        });
    },
    {
        threshold: 0.2
    }
);

animatedElements.forEach((element) => {
    observer.observe(element);
});
