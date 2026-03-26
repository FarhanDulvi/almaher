# Contributing to Al-Maher Website

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/almaher.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Follow the setup instructions in [README.md](./README.md)

## Development Workflow

### Before You Start

- Check existing [Issues](https://github.com/FarhanDulvi/almaher/issues) and [Pull Requests](https://github.com/FarhanDulvi/almaher/pulls)
- For new features, create an issue first to discuss the approach

### Making Changes

1. Keep commits focused and atomic
2. Write clear, descriptive commit messages
3. Follow the existing code style (ESLint/Prettier configured)
4. Test your changes thoroughly

### Testing

```bash
cd almaher-app
npm run dev      # Test locally
npm run build    # Verify production build
npm run lint     # Check code quality
```

### Commit Messages

Use clear, imperative commit messages:

```
✨ feat: add language toggle to navbar
🐛 fix: correct owner name in testimonial
📝 docs: update contributing guidelines
♻️ refactor: consolidate product data
🎨 style: improve mobile responsiveness
```

Prefixes:
- `✨ feat:` — New feature
- `🐛 fix:` — Bug fix
- `📝 docs:` — Documentation
- `♻️ refactor:` — Code refactoring
- `🎨 style:` — Styling changes
- `⚡ perf:` — Performance improvement
- `🧪 test:` — Tests
- `🚀 chore:` — Build/dependency changes

## Pull Request Process

1. Ensure your branch is up to date with `main`
2. Use the PR template in [`.github/PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md)
3. Fill in all sections completely
4. Link any related issues with `Closes #123`
5. Request review from maintainers
6. Address feedback promptly

## Areas for Contribution

### High Priority

- [ ] Arabic/RTL internationalization (next-intl integration)
- [ ] Product detail pages (`/shop/[id]`)
- [ ] GA4/GTM analytics
- [ ] Image optimization (Next.js Image component)
- [ ] Per-page SEO metadata

### Medium Priority

- [ ] Contact form backend integration
- [ ] Additional shop filters (Fabric, Style)
- [ ] robots.txt & sitemap generation
- [ ] Enhanced accessibility (WCAG AAA)

### Lower Priority

- [ ] OG image generation
- [ ] Tailwind CSS 4 upgrade
- [ ] Lighthouse CI setup
- [ ] Additional testimonial carousel features

See [ROADMAP.md](./ROADMAP.md) for detailed implementation plans.

## Reporting Issues

Use the [Bug Report](https://github.com/FarhanDulvi/almaher/issues/new?template=bug_report.md) template and include:

- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/videos if helpful
- Environment details (browser, OS, device)

## Questions?

- Open a [Discussion](https://github.com/FarhanDulvi/almaher/discussions)
- Contact via WhatsApp: +966 54 319 7659

---

**Thank you for contributing to Al-Maher!** 🎉
