const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent("Portfolio Contact from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
    );

    window.location.href =
      "mailto:kuganeeswaran25@gmail.com?subject=" + subject + "&body=" + body;
  });
}

const resumeLinks = document.querySelectorAll(".resume-link");

resumeLinks.forEach(function (link) {
  link.addEventListener("click", async function (event) {
    const resumeUrl = link.getAttribute("href");
    if (!resumeUrl) return;

    event.preventDefault();

    try {
      if (window.isSecureContext && resumeUrl.startsWith("http://")) {
        throw new Error("Blocked mixed-content download");
      }

      const response = await fetch(resumeUrl, { credentials: "same-origin" });
      if (!response.ok) {
        throw new Error("Failed to fetch resume");
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const tempAnchor = document.createElement("a");
      tempAnchor.href = blobUrl;
      tempAnchor.download = "Kugan_Resume.pdf";
      document.body.appendChild(tempAnchor);
      tempAnchor.click();
      tempAnchor.remove();
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
    }
  });
});
