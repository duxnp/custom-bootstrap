# Custom Bootstrap 5 Theme with Vite

This is a Bootstrap 5 theme customization project using Vite as the build tool. It provides live preview of Bootstrap components while you customize the theme.

## 📋 Project Structure

```
bootstrap/
├── src/
│   ├── main.js           # Entry point - imports Bootstrap CSS and custom SCSS
│   └── style.css         # Project styles (if needed)
├── scss/
│   └── custom.scss       # Your custom theme overrides
├── public/               # Static assets
├── index.html            # HTML page with Bootstrap components
├── vite.config.js        # Vite configuration
└── package.json          # Project dependencies
```

## 🚀 Getting Started

### Install Dependencies

The project already has dependencies installed. If needed, run:

```bash
npm install
```

### Start Development Server

Run the dev server with live preview:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build:

```bash
npm run preview
```

## 🎨 Customizing Your Theme

### Method 1: Override Bootstrap Styles

Edit `scss/custom.scss` and uncomment/modify the examples provided:

```scss
// Customize colors
$primary: #0066ff;
$secondary: #6c757d;

// Add custom styles
body {
  font-size: 1.1rem;
}

.btn-primary {
  border-radius: 0.5rem;
}
```

### Method 2: Add Custom Components

Add your own SCSS classes to `scss/custom.scss`:

```scss
.custom-section {
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 0.75rem;
}
```

### Method 3: Modify HTML Components

Edit `index.html` to test different Bootstrap components with your custom theme. The page includes examples of:

- Navigation
- Buttons
- Alerts
- Cards
- Forms
- Badges
- Pagination

## 📦 Dependencies

- **Bootstrap 5.3.8**: CSS framework
- **Sass**: CSS preprocessor
- **Vite**: Modern build tool and dev server
- **PostCSS & Autoprefixer**: CSS processing for browser compatibility

## ⚙️ Configuration

### Vite Configuration (`vite.config.js`)

The Vite configuration includes:

- SCSS preprocessing with source maps
- PostCSS for browser prefixes (autoprefixer)
- Browser compatibility targets:
  - Chrome >= 35
  - Firefox >= 38
  - Edge >= 12
  - Safari >= 8
  - And others

## 💡 Tips for Theme Customization

1. **Bootstrap Variables**: Check the [Bootstrap documentation](https://getbootstrap.com/docs/5.3/customize/sass/) for all available variables to customize.

2. **Live Preview**: The dev server provides hot module reloading (HMR), so changes to `scss/custom.scss` will appear instantly.

3. **Component Testing**: Add Bootstrap components to `index.html` to see your theme in action.

4. **CSS Specificity**: When overriding Bootstrap styles, ensure your selectors have appropriate specificity.

5. **Organize Your SCSS**: Group related customizations together in `scss/custom.scss` using comments for better maintainability.

## 🔧 Common Customizations

### Change Primary Color

```scss
$primary: #your-color-here;
```

### Customize Button Style

```scss
.btn {
  border-radius: 0.5rem;
  font-weight: 600;
}

.btn-primary {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
```

### Custom Typography

```scss
body {
  font-family: 'Your Font Here', sans-serif;
  font-size: 16px;
  line-height: 1.6;
}
```

### Card Hover Effects

```scss
.card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
}
```

## 📚 Resources

- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/)
- [Bootstrap SCSS Customization](https://getbootstrap.com/docs/5.3/customize/sass/)
- [Vite Documentation](https://vitejs.dev/)
- [Sass Documentation](https://sass-lang.com/)

## 🎯 Next Steps

1. Explore Bootstrap components in `index.html`
2. Customize colors and styles in `scss/custom.scss`
3. Test your theme with different breakpoints (responsive design)
4. Build for production when ready: `npm run build`

---

**Happy theming! 🎨**
