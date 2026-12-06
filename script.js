// ============================================
// AR SOFTWARE SOLUTIONS
// Main Website JavaScript
// ============================================


// 1. DYNAMIC COPYRIGHT YEAR
// ============================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



// 2. MOBILE NAVIGATION MENU
// ============================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu when navigation link is clicked

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.textContent = "☰";

        });

    });

}

// ============================================
// 3. CONTACT FORM
// ============================================
// Netlify handles contact form submissions.
// No JavaScript submit handler is required.
// ============================================

/*
// 3. CONTACT FORM SUBMISSION
// ============================================

// Replace with your actual business email address

const BUSINESS_EMAIL = "arsoftwaresolutions@yahoo.com";

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Collect form information

        const formData = new FormData(contactForm);

        const name = formData.get("name").trim();

        const email = formData.get("email").trim();

        const service = formData.get("service");

        const message = formData.get("message").trim();


        // Validate required fields

        if (!name || !email || !message) {

            alert("Please complete all required fields.");

            return;

        }


        // Check business email configuration

        if (BUSINESS_EMAIL === "arsoftwaresolutions@yahoo.com") {

            alert("Contact form is not configured yet. Please update the business email in script.js.");

            return;

        }


        // Prepare email subject

        const subject = encodeURIComponent(
            "New Business Enquiry - " + service
        );


        // Prepare email content

        const body = encodeURIComponent(

            "AR SOFTWARE SOLUTIONS - WEBSITE ENQUIRY\n\n" +

            "Customer Name: " + name + "\n" +

            "Customer Email: " + email + "\n" +

            "Requested Service: " + service + "\n\n" +

            "Project Description:\n" + message + "\n\n" +

            "Thank you."

        );


        // Open default email application

        const mailtoLink =
            "mailto:" + BUSINESS_EMAIL +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailtoLink;

    });

}
*/