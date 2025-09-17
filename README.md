# SPA Web Application

A modern Single Page Application (SPA) built with HTML, CSS, Bootstrap, and vanilla JavaScript featuring a dark ocean-themed design.

## Features

- **SPA Navigation**: Dynamic content loading without page refresh
- **Responsive Hamburger Menu**: Hover-activated on desktop, tap on mobile
- **Dark Mode Ocean Theme**: Professional dark design with custom color palette
- **Bootstrap 5**: Modern, responsive component framework
- **Modular Architecture**: Organized file structure for easy maintenance

## Project Structure

```
eternia_web/
├── index.html              # Main application entry point
├── css/
│   └── styles.css          # Custom styles and dark theme
├── js/
│   ├── navigation.js       # SPA navigation logic
│   └── app.js              # Main application functionality
├── pages/
│   ├── hero.html           # Landing/hero page
│   ├── actualidad.html     # News section
│   ├── eventos-pasados.html # Events history
│   ├── usuarios.html       # User management
│   ├── heroes.html         # Heroes catalog
│   └── historia.html       # Historical timeline
├── assets/
│   └── README.md           # Static assets directory
└── README.md               # This file
```

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Custom properties and dark theme
- **Bootstrap 5**: Responsive framework
- **Bootstrap Icons**: Consistent iconography
- **JavaScript ES6+**: SPA functionality and navigation

## Design Features

- **Ocean Color Palette**: Custom dark theme using ocean-inspired colors
- **Responsive Navigation**: Hamburger menu with hover/tap interactions
- **Dark Mode**: Professional dark interface with proper contrast
- **Smooth Animations**: CSS transitions and hover effects
- **Modern UI**: Clean, minimalist design

## Getting Started

1. Clone or download the project
2. Open `index.html` in a web browser
3. Use the hamburger menu to navigate between sections
4. Content loads dynamically without page refresh

## Development

### Local Server
For development, use a local server:
```bash
python3 -m http.server 8000
```

### Customization
- **Styles**: Modify `css/styles.css` for visual changes
- **Content**: Edit files in `pages/` directory
- **Navigation**: Extend `js/navigation.js` for new features
- **Theme**: Adjust CSS custom properties for color changes

## Architecture

- **SPA Router**: Custom JavaScript navigation system
- **Component-based**: Modular page structure
- **Progressive Enhancement**: Works without JavaScript (basic functionality)
- **Responsive Design**: Mobile-first approach

## Browser Support

- Modern browsers with ES6+ support
- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

## Performance

- Minimal dependencies (only Bootstrap CDN)
- Optimized CSS with custom properties
- Lazy content loading via Fetch API
- Efficient DOM manipulation
