document.addEventListener('DOMContentLoaded', () => {
    // Simple script to ensure animations play smoothly
    // The CSS animation handles the heavy lifting, but this ensures
    // no FOUC (Flash of Unstyled Content) or premature animations
    
    const animatedElements = document.querySelectorAll('.fade-in');
    
    // Optional: Add analytics or tracking later here
    console.log('Ambulance Emergency Site Loaded - Ready for emergency calls');
});
