// feature_comparison.js

document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.querySelector('.toggle-features');
    const featuresTable = document.querySelector('.features-table');

    toggleButton.addEventListener('click', () => {
        // Toggle the 'hidden' class on the table
        featuresTable.classList.toggle('hidden');
    });
});