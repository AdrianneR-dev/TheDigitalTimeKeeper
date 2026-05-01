const clockApp = {
    is24Hour: true,
    isDarkMode: true,
    clockElement: document.getElementById('unique-digital-clock'),

    formatTime: function() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        let ampm = '';

        if (!this.is24Hour) {
            ampm = hours >= 12 ? ' PM' : ' AM';
            hours = hours % 12 || 12;
        }

        return `${String(hours).padStart(2, '0')}:${minutes}:${seconds}${ampm}`;
    },

    displayTime: function() {
        this.clockElement.textContent = this.formatTime();
    },

    // New method to handle theme logic
    toggleTheme: function() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('light-mode');
        
        const themeBtn = document.getElementById('theme-toggle');
        themeBtn.textContent = this.isDarkMode ? "Light Mode" : "Dark Mode";
    }
};

// Event Listeners
document.getElementById('format-toggle').addEventListener('click', () => {
    clockApp.is24Hour = !clockApp.is24Hour;
    document.getElementById('format-toggle').textContent = 
        clockApp.is24Hour ? "Switch to 12h" : "Switch to 24h";
    clockApp.displayTime();
});

document.getElementById('theme-toggle').addEventListener('click', () => {
    clockApp.toggleTheme();
});

// Tick-tock!
setInterval(() => clockApp.displayTime(), 1000);
clockApp.displayTime();
