# BusHub - React Bus Booking System

A modern, responsive bus booking system built with React, Bootstrap, and Font Awesome.

## Features

- 🚌 **Interactive Booking Form** - Search buses between cities with date and passenger selection
- 🔄 **City Swap** - Quick exchange between departure and arrival cities
- 🌟 **Popular Routes** - Click-to-fill route suggestions
- 📊 **Animated Statistics** - Dynamic counters showing business metrics
- 💬 **Customer Testimonials** - Social proof with ratings
- 📱 **Fully Responsive** - Works on all device sizes
- 🎨 **Modern UI** - Gradient backgrounds, hover effects, and smooth animations

## Technologies Used

- **React 18** - Frontend framework with hooks
- **Bootstrap 5** - CSS framework for responsive design
- **Font Awesome 6** - Icon library
- **Babel Standalone** - Browser-based JSX transformation
- **HTML5 & CSS3** - Modern web standards

## Live Demo

Deployed on GitHub Pages: [https://yourusername.github.io/bus-booking-react/](https://yourusername.github.io/bus-booking-react/)

## Getting Started

Since this app uses CDN links, you can run it directly in any modern web browser:

1. Clone this repository
2. Open `index.html` in your browser
3. Or use a local server:
   ```bash
   python -m http.server 3000
   ```
4. Visit `http://localhost:3000`

## Project Structure

```
bus-booking-react/
├── index.html              # Main HTML file with React app
├── src/                    # React components (for reference)
│   ├── App.tsx            # Main React component
│   ├── App.css            # Component styles
│   └── index.tsx          # Entry point
├── public/                # Public assets
│   └── index.html         # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## Key Components

### Booking Form
- City selection with swap functionality
- Date picker with validation
- Passenger count selector
- Form submission handling

### Popular Routes
- Pre-defined route suggestions
- Click-to-fill functionality
- Price and duration information

### Statistics Section
- Animated counters
- Business metrics display
- Intersection Observer for scroll animations

### Testimonials
- Customer reviews with ratings
- Profile images and roles
- Responsive card layout

## Deployment

This project is configured for GitHub Pages deployment:

1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select `main` branch as source
4. Your site will be available at `https://yourusername.github.io/bus-booking-react/`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Created with ❤️ for modern web development.

---

**Note**: This implementation uses CDN links for React and other dependencies, making it easy to deploy without build tools. For production use, consider setting up a proper build pipeline with npm/webpack.
