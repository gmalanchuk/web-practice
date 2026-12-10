function initializeModalForm(form) {
    if (!form) return;


    const clearButton = document.getElementById("clearButton");
    clearButton.addEventListener("click", () => {
        console.log("Виконується очищення форми");
        // console.log(form.firstName.value);
        form.reset();
        // console.log(form.firstName.value ? form.firstName.value : "пусто");
    });

    function validateForm() {
        const firstName = document.getElementById("firstName");
        const lastName = document.getElementById("lastName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const service = document.getElementById("service");
        const message = document.getElementById("message");

        let fields = [firstName, lastName, email, phone, service, message];

        let isValid = true;
        fields.forEach((field) => {
            field.parentElement.querySelector(".field-error")?.remove(); // видаляє спан
            field.classList.remove("is-invalid");

            // console.log(field.value)

            if (!field.value) {
                let error = document.createElement("span");
                console.log(error.outerHTML);
                error.className = "field-error";
                error.textContent = "Це поле обов’язкове для заповнення";

                field.insertAdjacentElement("afterend", error); // додає спан
                field.classList.add("is-invalid");

                isValid = false;
            }
        });

        return isValid;

        // let arr = [firstName, lastName, email, phone, service, message];
        // let errors = []
        // for (let i = 0; i < arr.length; i++) {
        //     if (!arr[i].value) {
        //         errors.push(`Введіть ${arr[i].previousElementSibling.textContent}`);
        //     }
        // }
        //
        // if (errors) {
        //     alert(errors.join("\n"));
        // }
        //
        // // if (!firstName.value) {
        // //     alert("Введіть ім'я");
        // //     return false;
        // // }
        // //
        // // if (!lastName.value) {
        // //     alert("введіть прізвище");
        // //     return false;
        // // }
        // //
        // // if (!email.value.includes("@")) {
        // //     alert("Введіть електронну пошту");
        // //     return false;
        // // }
        // //
        // // const phonePattern = /^\+380\d{9}$/;
        // // if (!phonePattern.test(phone.value)) {
        // //     alert("Введіть телефон у форматі +380000000000");
        // //     return false;
        // // }
        // //
        // // if (!service.value) {
        // //     alert("Виберіть категорію");
        // //     return false;
        // // }
        // //
        // // if (!message.value) {
        // //     alert("Введіть текст запиту");
        // //     return false;
        // // }
        // return true;
    }

    form.noValidate = true;


    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (validateForm()) {
            alert(
                "Запит наділсано"
            );
        }
    });


    const formFields = form.querySelectorAll("input, select, textarea");
    formFields.forEach((field) => {
        field.addEventListener("focus", () => {
            field.classList.add("is-focused");
        });

        field.addEventListener("blur", () => {
            field.classList.remove("is-focused");
        });
    });

    const buttons = form.querySelectorAll("button");
    buttons.forEach((button) => {
        button.addEventListener("mouseenter", () => {
            button.classList.add("is-hovered");
        });

        button.addEventListener("mouseleave", () => {
            button.classList.remove("is-hovered");
        });
    });
}

window.initializeModalForm = initializeModalForm;
