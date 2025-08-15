# React Authentication App

A modern React application with authentication, protected routes, and a beautiful UI. This app demonstrates user authentication flow with login/signup functionality and route protection.

## Features

- 🔐 **Authentication System**: Login and signup functionality with form validation
- 🛡️ **Protected Routes**: Automatic redirection to login for unauthenticated users
- 🎨 **Modern UI**: Beautiful, responsive design with gradient backgrounds and animations
- 📱 **Mobile Responsive**: Optimized for all device sizes
- 🧭 **Navigation**: Clean navigation bar with authentication state management
- 📄 **Multiple Pages**: Home, About, Contact pages with rich content
- 💾 **Local Storage**: Persistent login state using browser storage

## Pages

### Public Pages
- **Login**: User authentication with email and password
- **Signup**: User registration with form validation

### Protected Pages
- **Home**: Hero section with features and call-to-action
- **About**: Company information, team, and statistics
- **Contact**: Contact form and company information

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation bar component
│   ├── Navbar.css      # Navigation styles
│   └── ProtectedRoute.js # Route protection component
├── context/            # React context
│   └── AuthContext.js  # Authentication context
├── pages/              # Page components
│   ├── Home.js         # Home page with hero section
│   ├── Home.css        # Home page styles
│   ├── About.js        # About page
│   ├── About.css       # About page styles
│   ├── Contact.js      # Contact page with form
│   ├── Contact.css     # Contact page styles
│   ├── Login.js        # Login page
│   ├── Signup.js       # Signup page
│   └── Auth.css        # Authentication page styles
├── App.js              # Main app component
├── App.css             # App styles
├── index.js            # App entry point
└── index.css           # Global styles
```

## Authentication Flow

1. **Initial Load**: App checks localStorage for existing user session
2. **Unauthenticated Access**: Users are redirected to login page
3. **Login/Signup**: Users can authenticate or create new accounts
4. **Protected Routes**: Only authenticated users can access Home, About, Contact
5. **Logout**: Users can logout and are redirected to login page

## Demo Credentials

For testing purposes, you can use any email and password combination:
- Email: `test@example.com`
- Password: `password123`

## Technologies Used

- **React 18** - Frontend framework
- **React Router 6** - Client-side routing
- **Context API** - State management
- **CSS3** - Styling with modern features
- **Local Storage** - Session persistence

## Customization

### Styling
- Modify CSS files in respective component directories
- Update color schemes in `src/index.css`
- Customize gradients and animations

### Authentication
- Replace localStorage with actual API calls
- Implement proper backend integration
- Add JWT token management

### Content
- Update page content in respective component files
- Modify hero sections and feature cards
- Customize contact information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue in the repository. 