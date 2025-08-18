const modal = document.getElementById('myModal');
const modalImg = document.getElementById('img');
const captionTxt = document.getElementById('caption');
const closeBtn = document.getElementsByClassName('close')[0];
const toggleBtn = document.getElementById('toggleColorBtn');
const images = document.querySelectorAll('.modal-img');

// Loop for all images for modal
images.forEach((img) => {
  img.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImg.src = img.src;
    captionTxt.innerHTML = img.alt;
    toggleBtn.style.display = 'none';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  toggleBtn.style.display = 'block';
});

window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = 'none';
    toggleBtn.style.display = 'block';
  }
};

// Remove grayscale filter
toggleBtn.addEventListener('click', () => {
  images.forEach((img) => {
    img.classList.toggle('grayscale');
  });
});
