// stripe_integration.js

document.addEventListener('DOMContentLoaded', () => {
    const buyNowButton = document.querySelector('.buy-now-btn');

    if (buyNowButton) {
        buyNowButton.addEventListener('click', () => {
            alert('Redirecting to Stripe...');
            // Aquí se podría agregar la lógica real de integración con Stripe
        });
    }
});