# SmartEdu Setup Guide for Visual Studio Code

## Quick Start

1. **Download/Clone the Project**
   - Download all files to a folder on your computer
   - Open the folder in Visual Studio Code

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - Use demo credentials to log in

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | student@smartedu.com | password123 |
| Lecturer | lecturer@smartedu.com | password123 |
| Admin | admin@smartedu.com | password123 |
| Accountant | accountant@smartedu.com | password123 |

## File Structure Overview

```
SmartEdu/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Layout.tsx
│   │   ├── LoginForm.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── LecturerDashboard.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── AccountantDashboard.tsx
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx
│   ├── lib/              # Utilities
│   │   └── supabase.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── .env                  # Environment variables
├── package.json          # Dependencies
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## VS Code Extensions (Recommended)

The project includes recommended extensions in `.vscode/extensions.json`:
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- TypeScript and JavaScript Language Features
- Auto Rename Tag
- Path Intellisense

## Troubleshooting

### Common Issues

1. **Port 5173 already in use**
   - Kill the process using the port or use a different port
   - Vite will automatically suggest an alternative port

2. **Module not found errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check that all import paths are correct

3. **TypeScript errors**
   - Ensure all files have proper TypeScript syntax
   - Check that types are properly imported

### Getting Help

1. Check the browser console for errors
2. Review the terminal output for build errors
3. Ensure all files are saved before running commands

## Next Steps

1. **Customize the Design**
   - Modify Tailwind classes in components
   - Update colors in `tailwind.config.js`

2. **Add Real Database**
   - Set up Supabase project
   - Update `.env` with real credentials
   - Remove mock authentication

3. **Add New Features**
   - Create new components
   - Add routes for new pages
   - Extend user roles and permissions

## Production Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your web server
3. Configure environment variables for production
4. Set up proper database connections

For more detailed information, see the main README.md file.