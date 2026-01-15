# User Management CMS Application

A modern, responsive Content Management System (CMS) application built with React, TypeScript, Material-UI, and Vite. This application provides a complete user management interface with CRUD (Create, Read, Update, Delete) operations.

## 🚀 Features

- **User List Management**: View all users in a responsive table with avatars
- **User Details**: View detailed information about each user in a modal popup
- **Add Users**: Create new users with a comprehensive form
- **Edit Users**: Update existing user information
- **Delete Users**: Remove users with confirmation dialog
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **State Management**: Centralized state management using React Context API
- **Profile Avatars**: Dynamic avatar images from Picsum Photos
- **Unit Testing**: Comprehensive test coverage with Vitest and React Testing Library

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library
- **React Context API** - State management
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities
- **Picsum Photos** - Avatar image service

## 📋 Prerequisites

- Node.js (v20.19.0 or higher recommended)
- npm or yarn package manager

## 🏃 Getting Started

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd user-app
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🧪 Testing

### Run Tests

Run all tests:
```bash
npm test
```

Run tests once (no watch mode):
```bash
npm run test:run
```

Run tests in watch mode:
```bash
npm test -- --watch
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Troubleshooting Test Issues

#### EMFILE: Too Many Open Files Error

If you encounter the "EMFILE: too many open files" error on macOS, try the following:

**Temporary Fix (for current session):**
```bash
ulimit -n 4096
npm test
```

**Permanent Fix (macOS):**

1. Check current limit:
```bash
ulimit -n
```

2. Create or edit `/etc/launchd.conf` (requires sudo):
```bash
sudo nano /etc/launchd.conf
```

Add this line:
```
limit maxfiles 65536 200000
```

3. Alternatively, add to your shell profile (`~/.zshrc` or `~/.bash_profile`):
```bash
ulimit -n 4096
```

4. Restart your terminal or run:
```bash
source ~/.zshrc  # or source ~/.bash_profile
```

**Note:** The test scripts in `package.json` already include `ulimit -n 4096` to help prevent this issue.

### Test Coverage

The project includes comprehensive unit tests for:
- **UserContext**: Tests for state management, CRUD operations, and modal controls
- **App Component**: Tests for user interactions, form submissions, and UI rendering

Test files are located in `src/__tests__/` directory.

## 📁 Project Structure

```
user-app/
├── src/
│   ├── __tests__/          # Test files
│   │   ├── App.test.tsx
│   │   └── UserContext.test.tsx
│   ├── contexts/           # React Context providers
│   │   └── UserContext.tsx
│   ├── test/               # Test setup files
│   │   └── setup.ts
│   ├── App.tsx             # Main application component
│   ├── App.css             # Application styles
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json           # Project dependencies
```

## 🎯 Usage

### Viewing Users

1. The application automatically loads users from the JSONPlaceholder API on startup
2. Users are displayed in a table with their avatar, name, username, email, and phone
3. Click the eye icon (👁️) to view detailed user information in a modal

### Adding Users

1. Click the "Add User" button in the top right
2. Fill in all required fields:
   - Name
   - Username
   - Email
   - Phone
   - Address
   - Company
3. Click "Add User" to save
4. The new user will appear in the list immediately

### Editing Users

1. Click the edit icon (✏️) next to the user you want to edit
2. Modify the fields in the edit form
3. Click "Update User" to save changes
4. Changes will be reflected in the user list immediately

### Deleting Users

1. Click the delete icon (🗑️) next to the user you want to delete
2. Confirm the deletion in the dialog
3. The user will be removed from the list

## 🔌 API Integration

The application fetches initial user data from:
- **JSONPlaceholder API**: `https://jsonplaceholder.typicode.com/users`

Profile avatars are generated from:
- **Picsum Photos**: `https://picsum.photos/seed/{userId}/{width}/{height}`

## 🎨 Components

### UserContext

Centralized state management for:
- User list
- Selected user for detail view
- Modal states (view, add, edit, delete)
- CRUD operations

### App Component

Main application component featuring:
- User table with actions
- Add User modal
- Edit User modal
- User Detail modal
- Delete confirmation dialog

## 🧩 Key Features Explained

### State Management

The application uses React Context API for centralized state management. All user-related state and operations are managed in `UserContext.tsx`, making it easy to:
- Share state across components
- Maintain consistent data
- Simplify state updates

### Responsive Design

The application is fully responsive:
- **Desktop**: Full sidebar and table layout
- **Tablet**: Optimized spacing and layout
- **Mobile**: Stacked layout with touch-friendly buttons

### Avatar Generation

User avatars are generated using Picsum Photos with a seed based on the user ID, ensuring:
- Consistent avatar per user
- No external dependencies
- Fast loading times

## 🐛 Troubleshooting

### EMFILE: Too Many Open Files Error

This is a common issue on macOS. The test scripts already include a fix, but if you still encounter it:

**Quick Fix:**
```bash
ulimit -n 4096 && npm test
```

**Permanent Fix:**
Add to your `~/.zshrc` or `~/.bash_profile`:
```bash
ulimit -n 4096
```

Then restart your terminal or run `source ~/.zshrc`.

### Tests Not Running

If tests fail to run, ensure:
1. All dependencies are installed: `npm install`
2. Node.js version is compatible (v20+ recommended)
3. Test setup file exists at `src/test/setup.ts`
4. Try running with `npm run test:run` instead of `npm test` to avoid watch mode issues

### Build Errors

If you encounter build errors:
1. Check TypeScript configuration: `tsconfig.json`
2. Verify all imports are correct
3. Ensure all dependencies are up to date: `npm update`

### API Errors

If user data doesn't load:
1. Check internet connection
2. Verify JSONPlaceholder API is accessible
3. Check browser console for error messages

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for providing a free fake REST API
- [Picsum Photos](https://picsum.photos/) for placeholder images
- [Material-UI](https://mui.com/) for the component library
- [Vite](https://vitejs.dev/) for the build tool

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository.

---

Built with ❤️ using React, TypeScript, and Material-UI
