// 1. Initialize AOS (Animate On Scroll) Library
AOS.init({
    duration: 1000, // Animation lasts 1 second
    once: true,     // Animation happens only once
    offset: 100     // Triggers animation 100px before element is visible
});

// 2. Tab Switching Logic for Resume Section
function openTab(event, tabName) {
    // Get all elements with class="tab-content" and hide them
    var tabContents = document.getElementsByClassName("tab-content");
    for (var i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    // Get all elements with class="tab-btn" and remove the class "active"
    var tabLinks = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < tabLinks.length; i++) {
        tabLinks[i].classList.remove("active");
    }

    // Show the current tab, and add an "active" class to the button that clicked
    document.getElementById(tabName).classList.add("active");
    event.currentTarget.classList.add("active");
}