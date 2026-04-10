// MOBILE MENU
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// FORM VALIDATION
function validateForm(){
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if(name === "" || email === "" || message === ""){
    alert("Please fill all fields");
    return false;
  }

  alert("Message Sent Successfully!");
  return true;
}

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  let update = () => {
    let target = +counter.getAttribute("data-target");
    let count = +counter.innerText;

    let inc = target / 100;

    if(count < target){
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 30);
    } else {
      counter.innerText = target;
    }
  };
  update();
});