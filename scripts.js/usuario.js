const accountPanel = document.getElementById("usuario");
const accountToggle = document.querySelector(".account-toggle");

if (accountPanel && accountToggle) {
    const emailInput = accountPanel.querySelector('input[type="email"]');

    function setAccountPanelOpen(isOpen) {
        accountPanel.hidden = !isOpen;
        accountToggle.setAttribute("aria-expanded", String(isOpen));
        accountToggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar minha conta" : "Abrir minha conta"
        );

        if (isOpen && emailInput) {
            emailInput.focus();
        }
    }

    accountToggle.addEventListener("click", () => {
        setAccountPanelOpen(accountPanel.hidden);
    });

    document.addEventListener("click", (event) => {
        if (
            !accountPanel.hidden &&
            !accountPanel.contains(event.target) &&
            !accountToggle.contains(event.target)
        ) {
            setAccountPanelOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !accountPanel.hidden) {
            setAccountPanelOpen(false);
            accountToggle.focus();
        }
    });
}