// ==========================================
// INTERACTIVE COLOR CHANGER - JAVASCRIPT
// ==========================================

// Wait for DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // SELECT DOM ELEMENTS
    // ==========================================
    
    // Get the color box element
    var colorBox = document.getElementById('color-box');
    
    // Get the button element
    var changeColorBtn = document.getElementById('change-color-btn');
    
    // Get the color code display element
    var colorCodeDisplay = document.getElementById('color-code');
    
    // ==========================================
    // FUNCTION: GENERATE RANDOM COLOR
    // ==========================================
    /**
     * Generates a random hexadecimal color code
     * Example output: #A3F5B2
     * @returns {string} A random hex color code
     */
    function getRandomColor() {
        // Define all possible hexadecimal characters
        var letters = '0123456789ABCDEF';
        
        // Start with # symbol
        var color = '#';
        
        // Generate 6 random hex characters
        for (var i = 0; i < 6; i++) {
            // Pick a random character from letters
            var randomIndex = Math.floor(Math.random() * 16);
            color += letters[randomIndex];
        }
        
        return color;
    }
    
    // ==========================================
    // FUNCTION: CHANGE COLOR
    // ==========================================
    /**
     * Changes the background color of the box
     * Also updates the color code display
     */
    function changeColor() {
        // Generate a new random color
        var newColor = getRandomColor();
        
        // Apply the color to the box
        colorBox.style.backgroundColor = newColor;
        
        // Update the color code display
        colorCodeDisplay.textContent = newColor;
        
        // Add animation effect
        colorBox.style.transform = 'scale(1.1) rotate(5deg)';
        
        // Reset animation after a short delay
        setTimeout(function() {
            colorBox.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        // Update box text
        colorBox.textContent = 'Beautiful!';
        
        // Console log for debugging
        console.log('Color changed to: ' + newColor);
    }
    
    // ==========================================
    // EVENT LISTENER: BUTTON CLICK
    // ==========================================
    
    // Add click event listener to the button
    changeColorBtn.addEventListener('click', changeColor);
    
    // ==========================================
    // BONUS: KEYBOARD SHORTCUT
    // ==========================================
    
    // Press SPACE bar to change color
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space') {
            event.preventDefault(); // Prevent page scroll
            changeColor();
        }
    });
    
    // ==========================================
    // INITIALIZATION MESSAGE
    // ==========================================
    
    console.log('🎨 Color Changer initialized successfully!');
    console.log('💡 Tip: Press SPACE bar to change color!');
});