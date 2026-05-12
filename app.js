function openTab(evt, tabName) {
    // Declare all variables
    var i, tabcontent, tablinks;

    // Get all elements with class="tabcontent" and hide them
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Get all elements with class="tablinks" and remove the class "active"
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Show the current tab, and add an "active" class to the button that opened the tab
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}

// Automatically open the first tab when the page loads (optional, if not done via inline style)
document.addEventListener('DOMContentLoaded', (event) => {
    // The first tab is already shown via inline style 'display: block;' in HTML,
    // but we ensure the active class matches.
    const defaultTab = document.querySelector('.tablinks');
    if(defaultTab) {
        // defaultTab.click(); // Alternatively, just trigger a click
    }
});