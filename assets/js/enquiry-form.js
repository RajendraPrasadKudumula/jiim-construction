/**
 * ============================================================================
 * JIM DEVELOPERS — INTERACTIVE CONCIERGE & ENQUIRY FORM HANDLER
 * ============================================================================
 */

window.initEnquiryForm = function () {
  const detailsEl = document.getElementById("contactDetails");
  if (detailsEl && detailsEl.dataset.copyBound !== "1") {
    detailsEl.dataset.copyBound = "1";
    detailsEl.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".contact-copy-btn");
      if (!copyBtn) return;
      const text = copyBtn.dataset.copyText || "";
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("is-copied");
      setTimeout(() => {
        copyBtn.textContent = prev || "Copy";
        copyBtn.classList.remove("is-copied");
      }, 1600);
    });
  }

  const form = document.querySelector('form.enquiry-form[name="jim-enquiry"]');
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";

  const propertyField = form.querySelector("#property");
  const visitSlotField = form.querySelector("#visitSlot");
  const messageField = form.querySelector("#message");
  const charHint = form.querySelector("#contactCharHint");
  const pillsBox = form.querySelector("#contactInterestPills");
  const promptsBox = form.querySelector("#contactPromptChips");
  const successCard = document.getElementById("formSuccessCard");
  const statusEl = form.querySelector(".form-status");
  const submitBtn = form.querySelector('[type="submit"]');

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncPillsToSelect() {
    if (!pillsBox || !propertyField) return;
    const val = propertyField.value;
    pillsBox.querySelectorAll(".contact-pill-btn").forEach((btn) => {
      const active = btn.dataset.interestPill === val;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  const params = new URLSearchParams(location.search);
  const hasVisit = params.has("visit") || location.hash.includes("visit=1");
  if (hasVisit && propertyField) propertyField.value = "Site Visit";
  syncPillsToSelect();

  if (pillsBox && propertyField) {
    pillsBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-interest-pill]");
      if (!btn) return;
      propertyField.value = btn.dataset.interestPill || "";
      propertyField.dispatchEvent(new Event("change", { bubbles: true }));
    });
    propertyField.addEventListener("change", syncPillsToSelect);
  }

  if (promptsBox && messageField) {
    promptsBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-prompt-text]");
      if (!btn) return;
      const snippet = btn.dataset.promptText || "";
      const current = messageField.value.trim();
      if (!current.includes(snippet)) {
        messageField.value = current ? `${current}\n${snippet}` : snippet;
      }
      messageField.dispatchEvent(new Event("input", { bubbles: true }));
      messageField.focus();
      btn.classList.add("is-used");
    });
  }

  const updateCharState = () => {
    if (!messageField || !charHint) return;
    const len = messageField.value.trim().length;
    if (len === 0) charHint.textContent = "Quick templates below";
    else if (len < 10) charHint.textContent = `${10 - len} more characters needed`;
    else charHint.textContent = `${len} characters · Ready ✓`;
  };

  form.querySelectorAll(".form-control, .form-select").forEach((el) => {
    const syncValid = () => {
      const hasValue = el.value.trim().length > 0;
      el.classList.toggle("is-valid", hasValue && el.checkValidity());
    };
    el.addEventListener("input", () => {
      syncValid();
      if (el === messageField) updateCharState();
    });
    el.addEventListener("change", syncValid);
  });
  updateCharState();

  function buildSummaryText(payload) {
    return [
      "Hello JIM Developers,",
      "",
      `Name: ${payload.fullName}`,
      `Mobile: ${payload.mobile}`,
      `Email: ${payload.email}`,
      `Interest: ${payload.property}`,
      `Preferred Location: ${payload.location || "Tirupati"}`,
      `Call / Visit Window: ${payload.visitSlot || "Flexible"}`,
      "",
      `Message: ${payload.message}`
    ].join("\n");
  }

  function showSuccessCard(mode, payload) {
    if (!successCard) return;
    const waNum = form.dataset.whatsapp || "919391928599";
    const emailTo = form.dataset.email || "Office@Jimdevelopers.com";
    const summaryText = buildSummaryText(payload);
    const waUrl = `https://wa.me/${encodeURIComponent(waNum)}?text=${encodeURIComponent(summaryText)}`;
    const mailUrl = `mailto:${encodeURIComponent(emailTo)}?subject=${encodeURIComponent(`Property Enquiry — ${payload.property || "JIM Developers"}`)}&body=${encodeURIComponent(summaryText)}`;

    const isHostedSubmitted = mode === "hosted";
    const badgeText = isHostedSubmitted ? "ENQUIRY SUBMITTED ✓" : "CONCIERGE DISPATCH READY";
    const headingText = isHostedSubmitted
      ? `Thank you, ${payload.fullName}.`
      : `Your enquiry is prepared, ${payload.fullName}.`;
    const subText = isHostedSubmitted
      ? "Our team in Tirupati has received your request and will get in touch shortly. You can also connect directly right away:"
      : "Direct hosting form endpoint is not active on this preview/static server — dispatch your formatted enquiry in one click below:";

    successCard.innerHTML = `
      <span class="form-success-badge">${esc(badgeText)}</span>
      <h3>${esc(headingText)}</h3>
      <p>${esc(subText)}</p>
      <div class="form-summary-box">
        <div><strong>Interest</strong><span>${esc(payload.property)}</span></div>
        <div><strong>Contact</strong><span>${esc(payload.mobile)} · ${esc(payload.email)}</span></div>
        <div><strong>Slot &amp; Location</strong><span>${esc(payload.visitSlot || "Flexible")} · ${esc(payload.location || "Tirupati")}</span></div>
      </div>
      <div class="form-success-actions">
        <a class="btn btn-gold" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>
        <a class="btn btn-darkgreen form-mail-btn" href="${mailUrl}">Open Email App ↗</a>
        <button type="button" class="contact-mini-btn" data-copy-enquiry>Copy Enquiry</button>
        <button type="button" class="contact-mini-btn" data-reset-enquiry>Send Another</button>
      </div>
    `;

    form.classList.add("d-none");
    successCard.classList.remove("d-none");

    const copyBtn = successCard.querySelector("[data-copy-enquiry]");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summaryText).catch(() => {});
        }
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => {
          copyBtn.textContent = "Copy Enquiry";
        }, 1600);
      });
    }

    const resetBtn = successCard.querySelector("[data-reset-enquiry]");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        successCard.classList.add("d-none");
        form.classList.remove("d-none");
        if (isHostedSubmitted) {
          form.reset();
          if (visitSlotField && visitSlotField.options.length) visitSlotField.selectedIndex = 0;
          syncPillsToSelect();
          updateCharState();
          form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
          promptsBox && promptsBox.querySelectorAll(".is-used").forEach((b) => b.classList.remove("is-used"));
        }
        if (statusEl) statusEl.textContent = "";
      });
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload = {
      fullName: String(fd.get("fullName") || "").trim(),
      mobile: String(fd.get("mobile") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      property: String(fd.get("property") || "").trim(),
      location: String(fd.get("location") || "").trim(),
      visitSlot: String(fd.get("visitSlot") || "").trim(),
      message: String(fd.get("message") || "").trim()
    };

    const endpoint = (form.dataset.endpoint || "").trim();

    if (location.protocol === "file:") {
      showSuccessCard("concierge", payload);
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = "Preparing and sending your enquiry...";

    try {
      const res = endpoint
        ? await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          })
        : await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(fd).toString()
          });

      if (!res.ok) throw new Error("Static host fallback");

      const isVerifiedBackend =
        Boolean(endpoint) ||
        res.headers.has("x-nf-request-id") ||
        /netlify/i.test(res.headers.get("server") || "") ||
        location.hostname.endsWith(".netlify.app");

      if (statusEl) statusEl.textContent = "";
      showSuccessCard(isVerifiedBackend ? "hosted" : "concierge", payload);
    } catch (_) {
      if (statusEl) statusEl.textContent = "";
      showSuccessCard("concierge", payload);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
};
