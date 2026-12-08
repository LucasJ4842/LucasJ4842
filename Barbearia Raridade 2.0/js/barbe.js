document.addEventListener("DOMContentLoaded", () => {
    const WHATSAPP_NUMBER = "5511999999999"; // Substitua pelo número real com DDI + DDD

    const modal = document.getElementById("booking-modal");
    const openButtons = document.querySelectorAll("[data-open-modal]");
    const closeButtons = document.querySelectorAll("[data-close-modal]");
    const serviceSelect = document.getElementById("service-select");
    const bookingForm = document.getElementById("booking-form");
    const dateInput = document.getElementById("booking-date");
    const whatsappFloat = document.getElementById("whatsapp-float");

    if (whatsappFloat) {
        const defaultMsg = encodeURIComponent("Olá! Gostaria de agendar um horário na barbearia.");
        whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMsg}`;
    }

    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.min = today;
    }

    function openModal(selectedService) {
        if (!modal) return;
        if (selectedService && serviceSelect) {
            const optionExists = Array.from(serviceSelect.options).some(
                (opt) => opt.value === selectedService
            );
            if (optionExists) {
                serviceSelect.value = selectedService;
            }
        }
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    openButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const service = btn.getAttribute("data-service");
            openModal(service);
        });
    });

    closeButtons.forEach((btn) => {
        btn.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal?.classList.contains("is-open")) {
            closeModal();
        }
    });

    if (bookingForm) {
        bookingForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("client-name")?.value.trim() || "";
            const service = serviceSelect?.value || "";
            const date = dateInput?.value || "";
            const time = document.getElementById("booking-time")?.value || "";

            const formattedDate = date ? date.split("-").reverse().join("/") : "";
            const message =
                `Olá! Meu nome é *${name}*.\n` +
                `Gostaria de agendar: *${service}*\n` +
                `Data: *${formattedDate}* às *${time}*`;

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank", "noopener,noreferrer");
            closeModal();
        });
    }
});