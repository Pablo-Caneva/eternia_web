// Main application entry point for Eternia Web

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing Eternia Web...');
    console.log('Screen width:', window.innerWidth);
    console.log('Is large screen:', window.innerWidth >= 992);
    
    // Initialize the navigation manager
    const navigationManager = new NavigationManager();
    
    // Make navigation manager globally accessible for debugging
    window.navigationManager = navigationManager;
    
    // Test hover detection
    const sidebar = document.getElementById('sidebar');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    console.log('Sidebar element:', sidebar);
    console.log('Hamburger menu element:', hamburgerMenu);
    
    // Handle window resize to adjust behavior
    window.addEventListener('resize', () => {
        const sidebar = document.getElementById('sidebar');
        const bsOffcanvas = bootstrap.Offcanvas.getInstance(sidebar);
        
        console.log('Window resized to:', window.innerWidth);
        
        // Close sidebar when switching between mobile/desktop
        if (bsOffcanvas && bsOffcanvas._isShown) {
            bsOffcanvas.hide();
        }
        
        // Re-setup hover behavior after resize
        setTimeout(() => {
            navigationManager.setupHoverBehavior();
        }, 100);
    });
    
    console.log('Eternia Web initialized successfully');
});

// Utility functions
const Utils = {
    // Format date for display
    formatDate: function(date) {
        return new Intl.DateTimeFormat('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    },
    
    // Show loading state
    showLoading: function(element) {
        element.innerHTML = `
            <div class="d-flex justify-content-center">
                <div class="spinner-border" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
            </div>
        `;
    },
    
    // Show error message
    showError: function(element, message = 'Ha ocurrido un error') {
        element.innerHTML = `
            <div class="alert alert-danger" role="alert">
                <i class="bi bi-exclamation-triangle me-2"></i>
                ${message}
            </div>
        `;
    }
};

// Make utils globally available
window.EterniaUtils = Utils;
