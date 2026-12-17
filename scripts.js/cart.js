const cartToggle = document.querySelector(".cart-toggle");
const cartPanel = document.getElementById("cart-panel");

if (cartToggle && cartPanel) {
    const cartItemsElement = cartPanel.querySelector(".cart-items");
    const cartStatus = cartPanel.querySelector(".cart-status");
    const cartCount = cartToggle.querySelector(".cart-count");
    const cartSummary = cartPanel.querySelector(".cart-summary");
    const cartTotal = cartPanel.querySelector(".cart-total-value");
    const checkoutButton = cartPanel.querySelector(".checkout-button");
    const checkoutStatus = cartPanel.querySelector(".checkout-status");
    const cart = [];
    const currency = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    function setCartOpen(isOpen) {
        cartPanel.hidden = !isOpen;
        cartToggle.setAttribute("aria-expanded", String(isOpen));
        cartToggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar carrinho" : "Abrir carrinho"
        );
    }

    function renderCart() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        const totalPrice = cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        cartCount.textContent = String(totalItems);
        cartCount.hidden = totalItems === 0;
        cartStatus.hidden = totalItems > 0;
        cartStatus.textContent = "Seu carrinho está vazio.";
        cartSummary.hidden = totalItems === 0;
        cartTotal.textContent = currency.format(totalPrice);
        cartItemsElement.replaceChildren();

        cart.forEach((item, index) => {
            const listItem = document.createElement("li");
            const name = document.createElement("span");
            const details = document.createElement("div");
            const price = document.createElement("span");
            const removeButton = document.createElement("button");

            listItem.className = "cart-item";
            name.className = "cart-item-name";
            name.textContent = `${item.quantity} × ${item.name}`;
            details.className = "cart-item-details";
            price.className = "cart-item-price";
            price.textContent = currency.format(item.price * item.quantity);
            removeButton.className = "cart-remove";
            removeButton.type = "button";
            removeButton.textContent = "Remover";
            removeButton.addEventListener("click", (event) => {
                event.stopPropagation();
                cart.splice(index, 1);
                renderCart();
            });

            details.append(price, removeButton);
            listItem.append(name, details);
            cartItemsElement.append(listItem);
        });
    }

    document.querySelectorAll(".comprar").forEach((button) => {
        button.addEventListener("click", () => {
            const productCard = button.closest(".product-card");
            const id = productCard && productCard.dataset.productId;
            const name = productCard && productCard.querySelector("h3")?.textContent.trim();
            const priceText = productCard && productCard.querySelector(".product-price")?.textContent;
            const price = priceText
                ? Number(priceText.replace(/[^\d,]/g, "").replace(",", "."))
                : NaN;

            if (!id || !name || !Number.isFinite(price)) {
                cartStatus.hidden = false;
                cartStatus.textContent = "Não foi possível adicionar este produto.";
                setCartOpen(true);
                return;
            }

            checkoutStatus.hidden = true;
            const existingItem = cart.find((item) => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            renderCart();
            setCartOpen(true);
        });
    });

    cartToggle.addEventListener("click", () => {
        setCartOpen(cartPanel.hidden);
    });

    cartPanel.querySelector(".cart-clear").addEventListener("click", () => {
        cart.length = 0;
        checkoutStatus.hidden = true;
        renderCart();
    });

    checkoutButton.addEventListener("click", () => {
        if (cart.length === 0) {
            return;
        }

        const totalPrice = cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        cart.length = 0;
        renderCart();
        cartStatus.hidden = true;
        checkoutStatus.textContent =
            `Simulação de compra concluída no valor de ${currency.format(totalPrice)}. ` +
            "Nenhum pedido real foi enviado e nenhum pagamento foi processado.";
        checkoutStatus.hidden = false;
    });

    document.addEventListener("click", (event) => {
        if (
            !cartPanel.hidden &&
            !cartPanel.contains(event.target) &&
            !cartToggle.contains(event.target) &&
            !event.target.closest(".comprar")
        ) {
            setCartOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !cartPanel.hidden) {
            setCartOpen(false);
            cartToggle.focus();
        }
    });
}
