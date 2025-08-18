let modal = document.getElementById('myModal');
let modalImg = document.getElementById('img');
let captionTxt = document.getElementById('caption');
let span = document.getElementsByClassName('close')[0];

// loop for all images
let images = document.querySelectorAll('.modal-img');
images.forEach((img) => {
  img.onclick = function () {
    modal.style.display = 'flex';
    modalImg.src = this.src;
    captionTxt.innerHTML = this.alt;
  };
});

span.onclick = function () {
  modal.style.display = 'none';
};

window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};
