#!/usr/bin/env node

/**
 * Hello World script - jQuery version for browser and Node.js compatibility
 * Can be run in browser with hello-world.html or in Node.js console
 */

// Check if running in Node.js environment
if (typeof window === 'undefined') {
    // Node.js environment - use console output
    console.log("Hello, World!");
    console.log("This is a JavaScript hello world script.");
    console.log(`Current timestamp: ${new Date().toISOString()}`);
    console.log("\nTo see the jQuery web version, open hello-world.html in a browser.");
} else {
    // Browser environment - use jQuery if available
    if (typeof $ !== 'undefined') {
        // jQuery is available, use DOM manipulation
        $(document).ready(function() {
            $('body').append('<h1>Hello World - jQuery Version</h1>');
            $('body').append('<div class="message">Hello, World!</div>');
            $('body').append('<div class="message">This is a JavaScript hello world script using jQuery.</div>');
            $('body').append(`<div class="message timestamp">Current timestamp: ${new Date().toISOString()}</div>`);
        });
    } else {
        // Fallback to vanilla JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            document.body.innerHTML = `
                <h1>Hello World</h1>
                <div>Hello, World!</div>
                <div>This is a JavaScript hello world script.</div>
                <div>Current timestamp: ${new Date().toISOString()}</div>
            `;
        });
    }
}