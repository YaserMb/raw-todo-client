# Todo Application

A React-based todo application built with Vite, Tailwind CSS, and React Router. This application provides user authentication and task management functionality.

## Features

- User registration and login
- Create, read, update, and delete tasks
- Protected routes for authenticated users
- Responsive design with Tailwind CSS
- Form validation
- Token-based authentication

## Technologies Used

- React 19
- Vite
- Tailwind CSS
- Axios for API requests
- React Router v7
- ESLint for code linting

## Project Structure

```
src/
├── api/              # API service functions
├── components/       # Reusable UI components
├── context/          # React context for global state
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── routes/           # Route configuration
├── utils/            # Utility functions
└── assets/           # Static assets
```

## Setup Instructions

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo
```

2. Install dependencies:
```bash
npm install
```

### Environment Configuration

Create a `.env` file in the root directory with the following content:

```env
VITE_API_URL=http://localhost:3001/api/v1/
```

Replace the API URL with your backend server address.

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port specified in the terminal).

### Building for Production

Create a production build:
```bash
npm run build
```

This will generate optimized static files in the `dist` directory.

### Linting

Run ESLint to check for code quality issues:
```bash
npm run lint
```

### Previewing Production Build

Preview the production build locally:
```bash
npm run preview
```

## API Endpoints

The application communicates with a backend API at the configured `VITE_API_URL`. The following endpoints are used:

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /tasks` - Get all user tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Dependencies

- `react`, `react-dom` - React library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `tailwindcss` - CSS framework

## Development Dependencies

- `vite` - Build tool
- `@vitejs/plugin-react` - Vite plugin for React
- `eslint` - Code linter
- `postcss`, `autoprefixer` - CSS processing

## License

This project is licensed under the MIT License.
