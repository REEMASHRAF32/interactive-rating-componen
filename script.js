const ratingButtons = document.querySelectorAll('.ratings button');
const submitBtn = document.querySelector('.submit');
let selectedRating = null;

ratingButtons.forEach(button => {
  button.addEventListener('click', () => {
    
    ratingButtons.forEach(btn => btn.classList.remove('active'));
    
    button.classList.add('active');
    selectedRating = button.getAttribute('data-value');
  });
});

submitBtn.addEventListener('click', () => {
  if (selectedRating) {
    alert(`Thank you! You rated us ${selectedRating} ⭐`);
  } else {
    alert('Please select a rating before submitting');
  }
});
