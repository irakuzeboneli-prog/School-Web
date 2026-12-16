document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const enquiryForm = document.querySelector("#enquiry-form");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const formData = new FormData(enquiryForm);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const interest = formData.get("interest");
    const message = formData.get("message");
    const lines = [
      `Hello, my name is ${name}.`,
      `I'm interested in learning about: ${interest}.`,
      phone ? `My phone number is ${phone}.` : "",
      message ? `A little more about my enquiry: ${message}` : "",
    ].filter(Boolean);

    window.open(`https://wa.me/254116336561?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  });
}
