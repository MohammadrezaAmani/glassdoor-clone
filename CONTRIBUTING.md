# Contributing to Glassdoor Clone

Thank you for your interest in contributing to the Glassdoor Clone project! We welcome contributions from developers of all skill levels. This document provides guidelines and instructions for contributing.

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct:

- Be respectful and inclusive
- Use welcoming and inclusive language
- Be collaborative and constructive
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

### Prerequisites

Before contributing, make sure you have:
- Node.js 18+ or Bun installed
- Git installed and configured
- A GitHub account
- Basic knowledge of React, Next.js, and TypeScript

### Development Setup

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/glassdoor-clone.git
   cd glassdoor-clone
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/MohammadrezaAmani/glassdoor-clone.git
   ```

4. **Install dependencies**
   ```bash
   bun install
   ```

5. **Start development server**
   ```bash
   bun dev
   ```

## 🛠️ Development Workflow

### Creating a Branch

Always create a new branch for your work:

```bash
# Update your main branch
git checkout main
git pull upstream main

# Create a new feature branch
git checkout -b feature/your-feature-name
```

### Branch Naming Convention

Use descriptive branch names with prefixes:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `style/` - Code style changes
- `test/` - Adding or updating tests

Examples:
- `feature/job-search-filters`
- `fix/mobile-navigation-bug`
- `docs/update-readme`

### Making Changes

1. **Follow the existing code style**
   - Use TypeScript for all new components
   - Follow the existing component structure
   - Use Tailwind CSS for styling
   - Use shadcn/ui components when possible

2. **Write clean, readable code**
   - Use meaningful variable and function names
   - Add comments for complex logic
   - Keep functions small and focused
   - Follow React best practices

3. **Test your changes**
   - Test on different screen sizes
   - Ensure accessibility standards
   - Check for TypeScript errors
   - Verify no console errors

## 📝 Coding Standards

### TypeScript

- Use strict TypeScript configuration
- Define proper types and interfaces
- Avoid `any` types when possible
- Use type assertions sparingly

```typescript
// Good
interface User {
  id: string;
  name: string;
  email: string;
}

// Avoid
const user: any = { id: 1, name: "John" };
```

### React Components

- Use functional components with hooks
- Implement proper prop types
- Use descriptive component names
- Keep components focused and reusable

```typescript
// Good
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export function CustomButton({ children, variant = 'primary', onClick }: ButtonProps) {
  return (
    <button
      className={`btn ${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### CSS and Styling

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Use semantic HTML elements
- Ensure proper contrast ratios

```typescript
// Good
<div className="flex flex-col md:flex-row gap-4 p-6">
  <h2 className="text-2xl font-bold text-gray-900">Title</h2>
</div>
```

### File Organization

- Place components in appropriate directories
- Use descriptive file names
- Export components properly
- Keep related files together

```
components/
├── ui/           # shadcn/ui components
├── layout/       # Layout components
├── forms/        # Form components
└── sections/     # Page sections
```

## 🧪 Testing

### Manual Testing

Before submitting a PR, test your changes:

1. **Responsive Design**
   - Test on mobile (375px)
   - Test on tablet (768px)
   - Test on desktop (1024px+)

2. **Browser Compatibility**
   - Chrome (latest)
   - Firefox (latest)
   - Safari (latest)
   - Edge (latest)

3. **Accessibility**
   - Use keyboard navigation
   - Check screen reader compatibility
   - Verify color contrast

### Code Quality

Run these commands before submitting:

```bash
# Lint code
bun run lint

# Type check
bun run type-check

# Build project
bun run build
```

## 📤 Submitting Changes

### Commit Messages

Write clear, descriptive commit messages:

```bash
# Good
git commit -m "feat: add job search filters component"
git commit -m "fix: resolve mobile navigation overlay issue"
git commit -m "docs: update installation instructions"

# Format: type: description
# Types: feat, fix, docs, style, refactor, test, chore
```

### Pull Request Process

1. **Ensure your branch is up to date**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**
   - Go to GitHub and click "New Pull Request"
   - Choose your branch as the source
   - Choose `main` as the target
   - Fill out the PR template

### Pull Request Template

When creating a PR, include:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on mobile devices
- [ ] Tested on different browsers
- [ ] Verified accessibility
- [ ] No TypeScript errors

## Screenshots
Include screenshots if UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated if needed
```

## 🐛 Reporting Issues

### Bug Reports

When reporting bugs, include:

1. **Bug description** - Clear and concise
2. **Steps to reproduce** - Detailed steps
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Environment** - Browser, OS, device
6. **Screenshots** - If applicable

### Feature Requests

For new features, include:

1. **Feature description** - What you want
2. **Use case** - Why it's needed
3. **Proposed solution** - How it might work
4. **Alternatives considered** - Other options

## 🏗️ Project Structure

Understanding the project structure helps with contributions:

```
glassdoor/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── header.tsx        # Navigation
│   ├── hero-section.tsx  # Hero section
│   ├── featured-companies.tsx
│   ├── testimonials.tsx
│   └── footer.tsx
├── lib/                  # Utilities
├── public/               # Static assets
└── docs/                 # Documentation
```

## 🎯 Areas for Contribution

We welcome contributions in these areas:

### High Priority
- 🐛 Bug fixes
- 📱 Mobile responsiveness improvements
- ♿ Accessibility enhancements
- 🎨 UI/UX improvements

### Medium Priority
- ✨ New features (job search, filters)
- 📊 Interactive components
- 🔍 SEO improvements
- ⚡ Performance optimizations

### Low Priority
- 📖 Documentation improvements
- 🧪 Testing additions
- 🔧 Developer tooling
- 🌐 Internationalization

## 💬 Getting Help

If you need help:

1. **Check existing issues** - Your question might be answered
2. **Join discussions** - GitHub Discussions tab
3. **Ask questions** - Create an issue with the "question" label
4. **Review documentation** - README and other docs

## 🎉 Recognition

Contributors will be recognized in:
- README contributors section
- Release notes
- GitHub contributors page

## 📋 Review Process

All contributions go through review:

1. **Automated checks** - Linting, type checking, builds
2. **Code review** - Maintainer review for quality and standards
3. **Testing** - Manual testing of changes
4. **Approval** - Final approval and merge

Reviews focus on:
- Code quality and standards
- Functionality and user experience
- Security and performance
- Documentation completeness

## 🚀 Release Process

We follow semantic versioning:
- **Major** (1.0.0) - Breaking changes
- **Minor** (0.1.0) - New features
- **Patch** (0.0.1) - Bug fixes

## 📞 Contact

For questions about contributing:
- Create an issue on GitHub
- Join our community discussions
- Check the documentation

---

Thank you for contributing to make this project better! 🙏

*This contributing guide is inspired by open source best practices and is updated regularly.*
