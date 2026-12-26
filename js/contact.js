$(document).ready(function () {
  const phoneNumber = Math.floor(100000000 + Math.random() * 900000000).toString();
  $("#contact-phone").text(
    `+000 ${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 6)} ${phoneNumber.slice(6)}`
  );

  // Shfaq ose fshih gabimin e nje fushe
  function showError(field, message) {
    $("#" + field + "Error").text(message);

    if (message === "") {
      $("#" + field).removeClass("is-invalid");
    } else {
      $("#" + field).addClass("is-invalid");
    }
  }

  // Validimi i formularit
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    $("#success").hide();

    const name = $("#name").val();
    const email = $("#email").val();
    const subject = $("#subject").val();
    const message = $("#message").val();
    let valid = true;

    if (name.length < 3) {
      showError("name", "Name needs at least 3 characters.");
      valid = false;
    } else {
      showError("name", "");
    }

    if (email.includes("@") && email.includes(".")) {
      showError("email", "");
    } else {
      showError("email", "Enter a valid email.");
      valid = false;
    }

    if (subject === "") {
      showError("subject", "Choose a subject.");
      valid = false;
    } else {
      showError("subject", "");
    }

    if (message.length < 10) {
      showError("message", "Message needs at least 10 characters.");
      valid = false;
    } else {
      showError("message", "");
    }

    if (valid === false) {
      return;
    }

    // Ruaj mesazhin ne Local Storage
    let messages = [];

    if (localStorage.getItem("messages") !== null) {
      messages = JSON.parse(localStorage.getItem("messages"));
    }

    messages.push({ name: name, email: email, subject: subject, message: message });
    localStorage.setItem("messages", JSON.stringify(messages));
    console.log(messages);

    this.reset();
    $("#success").fadeIn();
  });

   $(".accordion-header").on("click", function () {
    const answer = $(this).attr("data-answer");

    $(answer).slideToggle();
    $(this).toggleClass("active");
  });

});