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