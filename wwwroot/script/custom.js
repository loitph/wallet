document.addEventListener('keydown', function(e) {
  if (e.target.id === 'amountInput' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
  }
});
