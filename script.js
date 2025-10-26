// Fade-in animation for elements
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });

  fadeElements.forEach(el => observer.observe(el));
});
// FADE-IN ANIMATION
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  fadeElements.forEach(el => observer.observe(el));
});

// COURSE CARD HOVER EFFECT
const courseCards = document.querySelectorAll(".course-card");

courseCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.03)";
    card.style.transition = "transform 0.3s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

// SMOOTH SCROLLING FOR INTERNAL LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
// FEES CALCULATOR & PRINT FUNCTIONALITY
document.addEventListener("DOMContentLoaded", () => {
  const calculateBtn = document.getElementById("calculateBtn");
  const results = document.getElementById("results");
  const selectedCourses = document.getElementById("selectedCourses");
  const discountInfo = document.getElementById("discountInfo");
  const vatInfo = document.getElementById("vatInfo");
  const totalFee = document.getElementById("totalFee");
  const printBtn = document.getElementById("printQuote");
  const checkboxes = document.querySelectorAll('input[name="course"]');

  // 🟢 RESET RESULTS ON LOAD
  results.style.display = "none";

  // 🟢 RESET RESULTS WHEN CHECKBOXES CHANGE
  checkboxes.forEach((box) => {
    box.addEventListener("change", () => {
      const anySelected = Array.from(checkboxes).some(cb => cb.checked);
      if (!anySelected) {
        results.style.display = "none";
        selectedCourses.innerHTML = "";
        discountInfo.textContent = "";
        vatInfo.textContent = "";
        totalFee.textContent = "";
      }
    });
  });

  // 🟢 CALCULATE TOTAL
  calculateBtn.addEventListener("click", () => {
    const selected = [];
    let subtotal = 0;
    const checkedCourses = Array.from(checkboxes).filter(cb => cb.checked);

    if (checkedCourses.length === 0) {
      alert("Please select at least one course to calculate your fees.");
      results.style.display = "none";
      return;
    }

    checkedCourses.forEach((box) => {
      selected.push(box.parentElement.textContent.trim());
      subtotal += parseFloat(box.value);
    });

    // Apply discounts
    let discountRate = 0;
    if (checkedCourses.length === 2) discountRate = 0.05;
    else if (checkedCourses.length === 3) discountRate = 0.1;
    else if (checkedCourses.length > 3) discountRate = 0.15;

    const discountAmount = subtotal * discountRate;
    const discountedTotal = subtotal - discountAmount;

    // Add VAT (15%)
    const vat = discountedTotal * 0.15;
    const total = discountedTotal + vat;

    // Display results
    results.style.display = "block";
    selectedCourses.innerHTML = `<strong>Selected Courses:</strong><br>${selected.join("<br>")}`;
    discountInfo.textContent = `Discount Applied: ${discountRate * 100}%`;
    vatInfo.textContent = `VAT (15%): R${vat.toFixed(2)}`;
    totalFee.textContent = `Total Quotation: R${total.toFixed(2)}`;
  });

  // 🟢 PRINT / SAVE QUOTE
  printBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value || "Customer";
    const summary = document.getElementById("results").innerHTML;
    const date = new Date().toLocaleDateString();
    const quoteNumber = `#${Math.floor(Math.random() * 90000) + 10000}`;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
      <head>
        <title>Quotation - Empowering The Nation</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
          h1 { text-align: center; color: #1b4d3e; }
          h2 { color: gold; text-align: center; }
          p, h4 { text-align: center; }
          .footer { text-align: center; margin-top: 30px; font-size: 0.9rem; color: gray; }
        </style>
      </head>
      <body>
        <h1>Empowering The Nation</h1>
        <h2>Course Quotation ${quoteNumber}</h2>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Customer:</strong> ${name}</p>
        ${summary}
        <div class="footer">
          <p>This quotation includes VAT and any applicable discounts.</p>
          <p>&copy; 2025 Empowering The Nation | All Rights Reserved</p>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  });
});
// Contact form animation
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting us! We'll get back to you soon.");
      contactForm.reset();
    });
  }
});
// Fade-in animation for sections
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });
  fadeElements.forEach(el => observer.observe(el));
});
// --- FORM VALIDATION ---
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // stop form from submitting right away

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      let errorMessages = [];

      // Name validation (letters and spaces only)
      if (!/^[A-Za-z\s]+$/.test(name)) {
        errorMessages.push("Please enter a valid name (letters only).");
      }

      // Email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorMessages.push("Please enter a valid email address.");
      }

      // Message validation
      if (message.length < 10) {
        errorMessages.push("Your message must be at least 10 characters long.");
      }

      // Show errors or success
      if (errorMessages.length > 0) {
        alert("⚠️ Please fix the following errors:\n\n" + errorMessages.join("\n"));
      } else {
        alert("✅ Thank you, " + name + "! Your message has been successfully sent.");
        contactForm.reset();
      }
    });
  }
});
// --- FEES PAGE FORM VALIDATION ---
document.addEventListener("DOMContentLoaded", () => {
  const feeForm = document.querySelector("#feeForm"); // assuming your form has this id
  const calculateBtn = document.getElementById("calculateBtn");

  if (feeForm && calculateBtn) {
    calculateBtn.addEventListener("click", (e) => {
      e.preventDefault(); // stop default form action

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const checkboxes = document.querySelectorAll('input[name="course"]:checked');

      let errors = [];

      // --- Validate name (letters and spaces only)
      if (!/^[A-Za-z\s]+$/.test(name)) {
        errors.push("Please enter a valid name (letters only).");
      }

      // --- Validate email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
      }

      // --- Validate phone number (South African format accepted)
      if (!/^\d{10}$/.test(phone)) {
        errors.push("Please enter a valid 10-digit phone number.");
      }

      // --- Validate course selection
      if (checkboxes.length === 0) {
        errors.push("Please select at least one course before calculating fees.");
      }

      // --- Show errors or proceed
      if (errors.length > 0) {
        alert("⚠️ Please correct the following errors:\n\n" + errors.join("\n"));
      } else {
        // Run your existing calculate total function
        alert("✅ Thank you, " + name + "! Your fee quotation will be calculated below.");
        // You don’t need to call results.style.display = "block" manually —
        // your existing script handles that when the calculate button is clicked.
      }
    });
  }
});
// --- FEES PAGE FORM VALIDATION (with styled messages) ---
document.addEventListener("DOMContentLoaded", () => {
  const feeForm = document.querySelector("#feeForm");
  const calculateBtn = document.getElementById("calculateBtn");
  const messagesDiv = document.getElementById("formMessages");

  if (feeForm && calculateBtn) {
    calculateBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const checkboxes = document.querySelectorAll('input[name="course"]:checked');

      let errors = [];

      // --- Validate name (letters only)
      if (!/^[A-Za-z\s]+$/.test(name)) {
        errors.push("Please enter a valid name (letters only).");
      }

      // --- Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
      }

      // --- Validate phone (10 digits)
      if (!/^\d{10}$/.test(phone)) {
        errors.push("Please enter a valid 10-digit phone number.");
      }

      // --- Validate course selection
      if (checkboxes.length === 0) {
        errors.push("Please select at least one course.");
      }

      // --- Display messages
      if (errors.length > 0) {
        messagesDiv.innerHTML = errors.join("<br>");
        messagesDiv.className = "form-messages error";
        messagesDiv.style.display = "block";
      } else {
        messagesDiv.innerHTML = `✅ Thank you, <strong>${name}</strong>! Your fee quotation will be calculated below.`;
        messagesDiv.className = "form-messages success";
        messagesDiv.style.display = "block";

        // Trigger your calculator logic
        const results = document.getElementById("results");
        if (results) {
          results.style.display = "block";
        }
      }
    });
  }
});



