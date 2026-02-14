/**
 * Hello World script using jQuery for DOM manipulation
 * Converts the console-based output to web page content
 */

$(document).ready(function() {
    // Create and add messages to the page using jQuery
    const $content = $('#content');

    // Create message containers
    const $message1 = $('<div class="message"></div>');
    const $message2 = $('<div class="message"></div>');
    const $message3 = $('<div class="message timestamp"></div>');

    // Set the message content
    $message1.text("Hello, World!");
    $message2.text("This is a JavaScript hello world script using jQuery.");
    $message3.text(`Current timestamp: ${new Date().toISOString()}`);

    // Append messages to the content div with animation
    $content.append($message1.hide().fadeIn(500));

    setTimeout(function() {
        $content.append($message2.hide().fadeIn(500));
    }, 500);

    setTimeout(function() {
        $content.append($message3.hide().fadeIn(500));
    }, 1000);

    // Add some interactive features using jQuery
    $('.message').hover(
        function() {
            $(this).css('background-color', '#e7f3ff');
        },
        function() {
            $(this).css('background-color', '#f4f4f4');
        }
    );

    // Add click functionality to show/hide timestamp details
    $message3.click(function() {
        const currentTime = new Date();
        const details = `
            Full date: ${currentTime.toDateString()}
            Time: ${currentTime.toTimeString()}
            UTC: ${currentTime.toUTCString()}
        `;

        if ($(this).find('.details').length === 0) {
            $(this).append($('<div class="details"></div>').text(details));
        } else {
            $(this).find('.details').remove();
        }
    });
});