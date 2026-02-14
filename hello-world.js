// Simple Hello World script in vanilla JavaScript
console.log("Hello, World!");

// Alternative: Display alert in browser environment
if (typeof window !== 'undefined') {
    alert("Hello, World!");
}

// Alternative: Display in document if in browser
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        const body = document.body;
        const heading = document.createElement('h1');
        heading.textContent = 'Hello, World!';
        body.appendChild(heading);
    });
}