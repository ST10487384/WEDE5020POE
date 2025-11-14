/* --- Wait for the DOM to be ready --- */
document.addEventListener("DOMContentLoaded", function() {

    /* --- 1. Services Page Accordion --- */
    var accordions = document.getElementsByClassName("accordion");
    for (var i = 0; i < accordions.length; i++) {
        accordions[i].addEventListener("click", function() {
            // Toggle active class on the button
            this.classList.toggle("active");

            // Get the panel
            var panel = this.nextElementSibling;

            // Toggle the panel display
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    }

    /* --- 2. Gallery Page Lightbox --- */
    var modal = document.getElementById("imageModal");
    if (modal) {
        var modalImg = document.getElementById("modalImage");
        var galleryImages = document.getElementsByClassName("gallery-image");
        var span = document.getElementsByClassName("close-modal")[0];

        // Loop through all gallery images and add click event
        for (let j = 0; j < galleryImages.length; j++) {
            galleryImages[j].addEventListener('click', function() {
                modal.style.display = "block";
                modalImg.src = this.src;
            });
        }

        // Add click event to the close button
        span.onclick = function() {
            modal.style.display = "none";
        }
        
        // Close modal when clicking outside the image
        modal.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    /* --- 3. Contact Form Validation & WhatsApp Redirect --- */
    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Stop the form from submitting normally
            
            var name = document.getElementById("contactName").value;
            var message = document.getElementById("contactMessage").value;
            var errorElement = document.getElementById("formError");
            
            // Validation
            if (name.trim() === "" || message.trim() === "") {
                errorElement.textContent = "Please fill out both your name and message.";
            } else {
                // Clear error message
                errorElement.textContent = "";

                // Format the message for WhatsApp URL
                var whatsappMessage = "Hi, my name is " + name + ". " + message;
                var whatsappURL = "https://wa.me/27728466166?text=" + encodeURIComponent(whatsappMessage);

                // Open WhatsApp in a new tab
                window.open(whatsappURL, '_blank');
            }
        });
    }


    /* --- 4. "Back to Top" Button --- */
    var backToTopButton = document.getElementById("backToTopBtn");
    
    // When the user scrolls down 200px from the top, show the button
    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    };

    // When the user clicks on the button, scroll to the top
    backToTopButton.addEventListener('click', function() {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    });

});