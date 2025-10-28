"use strict";

const likeBtn = document.querySelector("button");
const span = document.querySelector("span");
let likeCount = 0;

likeBtn.addEventListener("click", function () {
  likeCount++; //der lægges +1 til hver gang man klikker
  console.log(`Like knap er blevet klikket ${likeCount} gang/gange`);
  updateText();
});

function updateText() {
  //hvis der er mere end ét like (alt over 1) skal der stå "likes" ellers skal der stå "like"
  if (likeCount > 1) {
    likeBtn.childNodes[0].textContent = "Likes ";
  } else {
    likeBtn.childNodes[0].textContent = "Like ";
  }

  ///  sådan her siger Troles at if-sætninger skal laves fra nu af: likeBtn.textContent = likeCount > 1 ? "Likes " : "Like ";
  // Eller evt hvis klik = mindre end 2 (altså 1): likeBtn.textContent = likeCount < 2 ? "Like " : "Likes """ ///

  span.textContent = likeCount; //viser antallet af likes
}
