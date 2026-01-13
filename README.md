# Excellence Tuition LMS

**Version 1.0.0** - Stable Release

A modern React Learning Management System for Cambridge O-Level and IGCSE subjects including Chemistry, English, and more.

> 🎯 **Current Version**: 1.0.0 (Production Ready)  
> 📅 **Release Date**: January 2025  
> 🔄 **Development**: Ongoing improvements in development branch

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Excellence Tuition Centre LMS"
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
Excellence Tuition Centre LMS/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## 🎯 Features

- 📄 Paper Review - Review past papers from 2020-2025
- 🎯 MCQ Practice - Practice with multiple choice questions
- 📋 Syllabus - Complete Chemistry syllabus coverage
- 📊 Progress Tracking - Track your learning progress

## 📦 Original Files

All your existing files are safe and untouched:
- chemistry-paper-review.html
- chemistry-pdf-processor.js
- chemistry-syllabus.js
- Chemistry MCQ PP folder with all PDFs

## 🛠️ Built With

- React 18.2
- Vite 5.2
- ESLint

## 📝 Note

This is a separate React project that doesn't interfere with your existing HTML/JS/CSS files.

## 📌 Version Information

### Current Stable Version: 1.0.0

Version 1.0.0 represents the first stable release of Excellence Tuition LMS. This version includes:
- Complete test management system
- User approval workflow
- Class management
- Paper review system
- Theory and MCQ question support

### Development Workflow

**For Production Use:**
- Use the **main branch** (version 1.0.0)
- This is the stable, tested version
- Safe for daily use

**For Development:**
- Continue development in the **main branch** or create a **development branch**
- New features and fixes can be added while keeping 1.0.0 stable
- When ready, tag new versions (1.1.0, 1.2.0, etc.)

### Version History

See [CHANGELOG.md](./CHANGELOG.md) for detailed version history and changes.

## 🔄 Development Strategy

Since you need to use the system while continuing development:

1. **Keep 1.0.0 Stable**: The current codebase is marked as version 1.0.0
2. **Continue Development**: Add new features and fixes to the same codebase
3. **Version Tagging**: When you're ready, tag new versions (1.1.0, 1.2.0, etc.)
4. **Documentation**: Update CHANGELOG.md with each new version

### Recommended Git Workflow (if using Git)

```bash
# Current state is v1.0.0
git tag v1.0.0 -m "Stable release version 1.0.0"
git push origin v1.0.0

# Continue development on main branch
# When ready for next version:
git tag v1.1.0 -m "Version 1.1.0 - [describe changes]"
```

### Without Git

- Keep a backup of the current 1.0.0 codebase
- Continue development in the main folder
- Document changes in CHANGELOG.md
- When ready, create a new version folder or archive 1.0.0



