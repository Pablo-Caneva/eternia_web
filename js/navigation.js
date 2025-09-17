// Navigation functionality for Eternia Web

class NavigationManager {
    constructor() {
        this.currentPage = 'hero';
        this.pages = {
            'hero': 'Inicio',
            'actualidad': 'Actualidad',
            'eventos-pasados': 'Eventos Pasados',
            'usuarios': 'Usuarios',
            'heroes': 'Héroes',
            'historia': 'Historia'
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPage(this.currentPage);
    }

    setupEventListeners() {
        // Navigation link clicks
        document.querySelectorAll('.nav-link[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('data-page');
                this.navigateTo(page);
                
                // Close sidebar after navigation (with small delay on mobile for better UX)
                const sidebar = bootstrap.Offcanvas.getInstance(document.getElementById('sidebar'));
                if (sidebar) {
                    // Add delay on mobile devices to prevent flickering
                    const isMobile = window.innerWidth < 992;
                    setTimeout(() => {
                        sidebar.hide();
                    }, isMobile ? 150 : 0);
                }
            });
        });

        // Setup hover behavior only for devices that support hover (non-touch devices)
        this.setupHoverBehavior();
    }

    setupHoverBehavior() {
        // Clean up existing hover listeners first
        this.cleanupHoverListeners();
        
        // Always enable hover behavior on larger screens, regardless of touch support
        // Many devices support both touch and hover
        const isLargeScreen = window.innerWidth >= 992;
        
        if (isLargeScreen) {
            const sidebar = document.getElementById('sidebar');
            const hamburgerMenu = document.querySelector('.hamburger-menu');
            
            console.log('Setting up hover behavior for large screen');
            console.log('Hamburger menu element:', hamburgerMenu);
            
            // Store references for cleanup
            this.hoverEnterHandler = () => {
                console.log('Hover enter detected on hamburger menu');
                const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(sidebar);
                bsOffcanvas.show();
            };
            
            this.hoverLeaveHandler = () => {
                console.log('Hover leave detected on sidebar');
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(sidebar);
                if (bsOffcanvas) {
                    setTimeout(() => {
                        bsOffcanvas.hide();
                    }, 300); // Small delay for better UX
                }
            };
            
            // Add hover listeners
            if (hamburgerMenu) {
                hamburgerMenu.addEventListener('mouseenter', this.hoverEnterHandler);
                console.log('Hover listener added to hamburger menu');
            }
            sidebar.addEventListener('mouseleave', this.hoverLeaveHandler);
        } else {
            console.log('Small screen detected, no hover behavior');
        }
    }

    cleanupHoverListeners() {
        const sidebar = document.getElementById('sidebar');
        const hamburgerMenu = document.querySelector('.hamburger-menu');
        
        if (this.hoverEnterHandler && hamburgerMenu) {
            hamburgerMenu.removeEventListener('mouseenter', this.hoverEnterHandler);
        }
        if (this.hoverLeaveHandler && sidebar) {
            sidebar.removeEventListener('mouseleave', this.hoverLeaveHandler);
        }
    }

    navigateTo(page) {
        if (this.pages[page]) {
            this.updateActiveNavigation(page);
            this.updatePageTitle(page);
            this.loadPage(page);
            this.currentPage = page;
        }
    }

    updateActiveNavigation(page) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current page link
        const activeLink = document.querySelector(`[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    updatePageTitle(page) {
        // Update document title
        document.title = `${this.pages[page]} - Eternia Web`;
        
        // Update page title in navbar (though it's hidden)
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) {
            pageTitle.textContent = this.pages[page];
        }
    }

    async loadPage(page) {
        const mainContent = document.getElementById('mainContent');
        const loadingSpinner = document.getElementById('loadingSpinner');
        
        // Show loading spinner
        mainContent.innerHTML = '<div id="loadingSpinner" class="d-flex justify-content-center"><div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div></div>';
        
        try {
            // Simulate loading delay for better UX
            await new Promise(resolve => setTimeout(resolve, 300));
            
            // Load page content
            const response = await fetch(`pages/${page}.html`);
            if (response.ok) {
                const content = await response.text();
                mainContent.innerHTML = content;
            } else {
                // Fallback to default content if page file doesn't exist
                mainContent.innerHTML = this.getDefaultContent(page);
            }
        } catch (error) {
            console.log('Loading from file failed, using default content');
            mainContent.innerHTML = this.getDefaultContent(page);
        }
    }

    getDefaultContent(page) {
        const pageTitle = this.pages[page];
        return `
            <div class="page-content">
                <div class="page-header">
                    <h1 class="h2 text-primary">${pageTitle}</h1>
                </div>
                <div class="row">
                    <div class="col-12">
                        <div class="alert alert-info" role="alert">
                            <i class="bi bi-info-circle me-2"></i>
                            Bienvenido a la sección de <strong>${pageTitle}</strong>. 
                            El contenido específico para esta página se agregará próximamente.
                        </div>
                        <p class="lead">Esta es una página de marcador de posición para la sección ${pageTitle}.</p>
                        <p>Aquí se mostrará el contenido específico relacionado con ${pageTitle.toLowerCase()}.</p>
                    </div>
                </div>
            </div>
        `;
    }
}
