/**
 * ============================================================================
 * JIM DEVELOPERS — ENQUIRY FORM HANDLER
 * ============================================================================
 * Handles pre-selecting "Site Visit" and submitting the contact form.
 * ============================================================================
 */

window.initEnquiryForm = function () {
  const form = document.querySelector('form.enquiry-form[name="jim-enquiry"]');
  if (!form) return;

  const params = new URLSearchParams(location.search);
  const hasVisit = params.has("visit") || location.hash.includes("visit=1");
  const propertyField = form.querySelector("#property");
  if (hasVisit && propertyField) {
    propertyField.value = "Site Visit";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const status = form.querySelector(".form-status");
    const submit = form.querySelector('[type="submit"]');

    if (location.protocol === "file:") {
      status.textContent = "Form submission requires hosting (e.g. Netlify). Open the live site to submit enquiries.";
      return;
    }

    submit.disabled = true;
    status.textContent = "Sending your enquiry...";

    try {
      const data = new URLSearchParams(new FormData(form));
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString()
      });
      if (!res.ok) throw new Error("Form service unavailable");
      status.textContent = "Thank you. Your enquiry has been submitted.";
      form.reset();
    } catch (err) {
      status.textContent = "Could not submit the enquiry right now. Please contact us directly by phone or email.";
    } finally {
      submit.disabled = false;
    }
  });
};

window.initEnquiryForm();

window.initEnquiryForm();
