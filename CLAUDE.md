# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Chinese Writing Practice Generator (小學生寫字練習產生器)** - a modern web application that generates printable A4 practice sheets for Chinese character writing. The target users are parents and elementary school teachers who need customizable handwriting practice materials.

## Technology Stack & Architecture

The application is built with modern frontend technologies:

- **Build System**: Vite (fast development server and bundler)
- **Language**: TypeScript (type safety and better developer experience)
- **Styling**: SCSS with modular component styles
- **Testing**: Vitest with jsdom environment
- **Code Quality**: ESLint + Prettier for consistent formatting
- **Dependency**: HanziWriter (npm package for stroke order animations)

### Modular Architecture

```
src/
├── components/           # Modular UI components
│   ├── PracticeGrid/    # Nine-grid practice cell system
│   ├── PinyinEditor/    # Phonetic notation editor with custom support
│   ├── StrokeAnimation/ # HanziWriter integration for stroke orders
│   └── PrintLayout/     # A4 print formatting
├── utils/               # Utility functions
│   └── characterValidator.ts # Chinese character validation and filtering
├── data/               # Static data and dictionaries
│   └── pinyinMap.ts    # Taiwan Zhuyin phonetic mappings (100+ characters)
├── types/              # TypeScript type definitions
└── styles/             # Global and component styles
```

## Development Commands

```bash
# Install dependencies
npm install

# Development server (with hot reload)
npm run dev

# Build production version
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Generate test coverage report
npm run coverage

# Code quality checks
npm run lint           # ESLint checking
npm run lint:fix       # Auto-fix ESLint issues
npm run format         # Prettier formatting
npm run type-check     # TypeScript type checking
```

## Key Components & Features

### 1. PracticeGrid System (`src/components/PracticeGrid/`)

- **True 3×3 grid cells**: Each 60×60px cell contains genuine nine-grid internal structure
- **Three tracing modes**: Blank (example only), semi-trace (alternating), full-trace (all)
- **Configurable opacity**: 0.1-0.7 transparency for trace characters
- **A4 print optimization**: Automatic pagination with 12 characters per page

### 2. PinyinEditor (`src/components/PinyinEditor/`)

- **Auto-phonetics**: Taiwan Zhuyin notation for 100+ common characters
- **Manual editing**: Click-to-edit with validation for custom phonetics
- **Polyphone support**: Special handling for characters with multiple pronunciations
- **Local storage**: Persistent custom phonetic settings

### 3. StrokeAnimation (`src/components/StrokeAnimation/`)

- **HanziWriter integration**: Dynamic loading of stroke order library
- **Interactive controls**: Play animation, show/hide character, reset
- **Error handling**: Graceful fallback for characters without stroke data
- **Performance**: Efficient writer instance management

### 4. Character Validation (`src/utils/characterValidator.ts`)

- **Chinese-only filtering**: Unicode range-based Chinese character detection
- **Deduplication**: Automatic removal of duplicate characters
- **Input limits**: Configurable maximum character count (default: 100)
- **Validation feedback**: User-friendly error messages

## TypeScript Integration

Key type definitions in `src/types/index.ts`:

```typescript
interface Character {
  char: string;
  pinyin: string;
  hasStrokeOrder: boolean;
}

interface PracticeConfig {
  title: string;
  showPinyin: boolean;
  showStrokeOrder: boolean;
  traceMode: 'blank' | 'semi' | 'full';
  opacity: number;
  gridCount: number;
}
```

## Development Workflow

1. **Start Development**: `npm run dev` (opens http://localhost:3000)
2. **Code Changes**: Hot reload for immediate feedback
3. **Type Checking**: `npm run type-check` for TypeScript validation
4. **Code Quality**: `npm run lint` and `npm run format`
5. **Testing**: `npm run test` for unit tests
6. **Build**: `npm run build` for production deployment

## Testing Strategy

### Unit Tests (Vitest + jsdom)

- **Character validation**: Test Chinese character filtering and validation logic
- **Component logic**: Test core functionality without DOM dependencies
- **Data processing**: Verify phonetic mapping and character processing

Example test command:

```bash
npm run test -- CharacterValidator  # Run specific test suite
```

## Built-in Data & Features

- **Taiwan Zhuyin dictionary**: 100+ common characters with proper phonetic notation
- **Polyphone characters**: Support for characters with multiple pronunciations
- **Stroke order database**: 9000+ characters via HanziWriter integration
- **Print optimization**: A4 format (210mm × 297mm) with proper margins
- **Responsive design**: Mobile and tablet compatibility
- **Accessibility**: Keyboard navigation and screen reader support

## Performance Requirements

- **Development build**: < 2 seconds initial load
- **Production build**: < 1 second initial load
- **Practice sheet generation**: < 2 seconds for 50 characters
- **Stroke order loading**: < 1 second per character
- **Memory management**: Proper cleanup of HanziWriter instances

## Testing Approach

Use "我愛台灣" (I love Taiwan) as the standard test input:

1. **Character Processing**: Verify 4 unique characters extracted
2. **Phonetic Display**: Check correct Zhuyin (ㄨㄛˇ ㄞˋ ㄊㄞˊ ㄨㄢ)
3. **Grid Generation**: Confirm proper 3×3 internal grid structure
4. **Stroke Orders**: Validate HanziWriter integration
5. **Print Format**: Test A4 layout and pagination
6. **Cross-browser**: Verify Chrome, Firefox, Safari, Edge compatibility

## Common Development Tasks

- **Add new characters**: Update `src/data/pinyinMap.ts`
- **Modify grid styling**: Edit `src/components/PracticeGrid/PracticeGrid.scss`
- **Change print layout**: Adjust CSS in `@media print` sections
- **Update types**: Modify `src/types/index.ts`
- **Add tests**: Create files in `tests/` directory

## Deployment

Build production version with `npm run build`. The `dist/` directory contains all assets ready for deployment to any static hosting service.
