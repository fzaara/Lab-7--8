// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().


const contactForm = document.querySelector("#contactForm"); //finds the element with the ID of contactForm //
const firstNameInput = document.querySelector("#firstName"); //finds the element with the ID of firstName //
const email = document.querySelector("#email"); //finds the element with the ID of email //
const message = document.querySelector("#message"); //finds the element with the ID of message //
const consent = document.querySelector("#consent"); //finds the element with the ID of consent //
const confirmBox = document.querySelector("#confirmBox"); //finds the element with the ID of confirmBox //


// Define the fields to validate, their feedback elements, and messages//
const fields = [
  {
    input: firstName,
    feedback: document.querySelector("#firstNameFeedback"),
    message: "Please enter your first name."
  },
  {
    input: email,
    feedback: document.querySelector("#emailFeedback"),
    message: "Please enter a valid email address."
  },
  {
    input: message,
    feedback: document.querySelector("#messageFeedback"),
    message: "Please enter a message of at least 10 characters."
  },
  {
    input: consent,
    feedback: document.querySelector("#consentFeedback"),
    message: "Please agree to be contacted."
  }
];

// Check whether a field is valid
function isFieldValid(field) {
  if (field.input.type === "checkbox") {
    return field.input.checked;
  }

  return field.input.value.trim() !== "" && //Removes extra space //
         field.input.checkValidity();
}

// Show an error message for an invalid field
function showError(field) {
  field.input.classList.add("is-invalid"); //Adds bootsrap's class is-invalid to the input field//
  field.feedback.textContent = field.message;
}

// remove the error message//
function clearError(field) {
  field.input.classList.remove("is-invalid");
  field.feedback.textContent = "";
}

// Validate the form when submitted
contactForm.addEventListener("submit", function(event) {

  // Stop the form from submitting normally
  event.preventDefault();

  let firstInvalidField = null;

  // Check every field
  for (const field of fields) {

    if (!isFieldValid(field)) {
      showError(field);

      // Remember the first invalid field
      if (firstInvalidField === null) {
        firstInvalidField = field.input;
      }

    } else {
      clearError(field);
    }
  }

  // If a field is invalid, focus on the first one
  if (firstInvalidField !== null) {
    firstInvalidField.focus();
    return;
  }

  // Show the confirmation message
  confirmBox.textContent =
    `Thanks, ${firstName.value.trim()}! Your message has been received.`;

  confirmBox.classList.remove("d-none");

  // Reset the form
  contactForm.reset();

});
 
// Clear errors as the visitor corrects a field
for (const field of fields) {

  field.input.addEventListener("input", function() {

    if (isFieldValid(field)) {
      clearError(field);
    }

  });

}