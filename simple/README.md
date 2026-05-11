# My Portfolio

A responsive React frontend portfolio showcasing web projects with a clean, user-friendly interface.

## Features

- Responsive design for mobile and desktop
- Header with navigation (Home, Projects, About)
- Projects section with interactive animated cards
- Live Demo and View Code buttons for each project
- About section with developer bio
- Footer with contact information and social links
- React Router for client-side navigation
- Back to Top button for better UX
- Modern styling with CSS variables
- Smooth animations using Framer Motion
- Animated entrance effects for all sections and elements
- Hover animations on buttons and links
- Floating animations for visual appeal

## Projects Showcased

1. **Mbabazi Closet** - E-commerce website for fashion and clothing
   - Live Demo: https://mbabazi-closet.onrender.com/
   
2. **Task Manager Frontend** - Frontend application for managing tasks
   - Live Demo: https://taskmanager-frontend-wbwa.onrender.com/
   
3. **Shyaka Clever Prince** - Portfolio website showcasing creative works
   - Live Demo: https://shyakacleverprince.netlify.app/

## Technologies Used

- React 19
- Vite
- React Router DOM
- Framer Motion (for animations)
- CSS3 with CSS Variables
- JavaScript ES6+

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd simple
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:
```bash
npm run preview
```

## Deployment

This project can be easily deployed to platforms like Vercel, Netlify, or Render.

### Vercel

1. Push your code to a GitHub repository
2. Import the project in Vercel
3. Vercel will automatically detect it's a Vite project and deploy it

### Netlify

1. Push your code to a GitHub repository
2. Connect your repository to Netlify
3. Set the build command to `npm run build` and publish directory to `dist`
4. Netlify will deploy your site

### Render

1. Push your code to a GitHub repository
2. Create a new Web Service on Render
3. Connect your repository
4. Set the build command to `npm install && npm run build`
5. Set the publish directory to `dist`

## Project Structure

```
simple/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProjectCard.jsx
│   │   └── BackToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   └── About.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Customization

To customize the portfolio with your own projects:

1. Edit the `projects` array in `src/pages/Projects.jsx`
2. Add your project objects with:
   - `title`: Project name
   - `description`: Brief description
   - `liveDemoUrl`: URL to the live demo
   - `githubUrl`: URL to the GitHub repository (optional)

To change the developer information:

1. Edit the content in `src/pages/About.jsx`
2. Update the header text in `src/components/Header.jsx`
3. Update the footer content in `src/components/Footer.jsx`

## Available Scripts

In the project directory, you can run:

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production
- `npm run lint` - Runs ESLint for code quality
- `npm run preview` - Previews the production build locally

## Browser Support

This portfolio is compatible with all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## License

This project is open source and available under the MIT License.
