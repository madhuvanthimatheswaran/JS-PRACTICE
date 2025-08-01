var popupoverlay = document.querySelector('.popup-overlay');
var popupbox = document.querySelector('.popup-box');
var addpopupbutton = document.getElementById('add-popup-button');

addpopupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

var cancelpopup = document.getElementById("cancel-popup");
cancelpopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("author-name-input");
var bookdescriptioninput = document.getElementById("description-input");

addbook.addEventListener("click", function (event) {
  event.preventDefault();

  var div = document.createElement("div");
  div.setAttribute("class", "book-container");

  div.innerHTML = `
    <h2>${booktitleinput.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <p>${bookdescriptioninput.value}</p>
    <button class="delete-button">Delete</button>
  `;

  container.appendChild(div);

  booktitleinput.value = "";
  bookauthorinput.value = "";
  bookdescriptioninput.value = "";

  
  div.querySelector(".delete-button").addEventListener("click", deletebook);

 
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

function deletebook(event) {
  event.target.parentElement.remove();
}


document.querySelectorAll(".delete-button").forEach(function (btn) {
  btn.addEventListener("click", deletebook);
});
