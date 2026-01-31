function toggleTheme() {
    // 1. Get the body element
    var body = document.body;
    
    // 2. Toggle the class 'dark-mode' on it
    // If it has it, remove it. If it doesn't, add it.
    body.classList.toggle("dark-mode");
}