const checkboxes = document.querySelectorAll('.filter-checkbox');
const cards = document.querySelectorAll('.activity-card');
const clearBtn = document.getElementById('clearFilters');

checkboxes.forEach(cb => {
  cb.addEventListener('change', filterActivities);
});

clearBtn.addEventListener('click', () => {
  checkboxes.forEach(cb => cb.checked = false);
  filterActivities();
});

function filterActivities() {

  const selected = Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  cards.forEach(card => {

    const categories = card.dataset.category.split(" ");

    if (selected.length === 0) {
      card.style.display = "block";
      return;
    }

    // OR logic instead of AND
    const match = selected.some(filter =>
      categories.includes(filter)
    );

    card.style.display = match ? "block" : "none";
  });
}
