# KioskBoard React - Virtual Keyboard for React & NextUI

Complete React wrapper for KioskBoard with TypeScript support and seamless NextUI integration.

## 🚀 Features

- ✅ **React Components** - Type-safe React components with full TypeScript support
- ✅ **NextUI Integration** - Pre-built Input/Textarea components that work with NextUI
- ✅ **Custom Hooks** - `useVirtualKeyboard()` and `useKeyboardRef()` for flexible integration
- ✅ **Context API** - Global keyboard state management with React Context
- ✅ **5 Themes** - light, dark, flat, material, oldschool
- ✅ **10 Languages** - English, German, French, Spanish, Portuguese, Turkish, Arabic, Russian, Hungarian, Persian
- ✅ **SSR Safe** - Works with Next.js and other SSR frameworks
- ✅ **Zero Breaking Changes** - Vanilla library remains unchanged and fully functional

## 📦 Installation

### 1. Install KioskBoard

```bash
npm install kioskboard
# or
yarn add kioskboard
```

### 2. Load the KioskBoard Library

You need to load the vanilla KioskBoard library before using React components:

#### Option A: Script Tag (HTML)
```html
<script src="https://cdn.jsdelivr.net/npm/kioskboard/dist/kioskboard-aio-2.3.0.min.js"></script>
```

#### Option B: Import in React
```typescript
import 'kioskboard';
// or if bundled separately
import 'kioskboard/dist/kioskboard-aio-2.3.0.min.js';
```

### 3. Install NextUI (if using NextUI components)

```bash
npm install @nextui-org/react framer-motion
# or
yarn add @nextui-org/react framer-motion
```

## 🎯 Quick Start

### Basic Usage with Provider

```typescript
import React, { useState } from 'react';
import {
  VirtualKeyboardProvider,
  NextUIVirtualKeyboardInput,
} from 'kioskboard/react';
import 'kioskboard/css'; // Import CSS if needed

export default function App() {
  const [name, setName] = useState('');

  return (
    <VirtualKeyboardProvider
      defaultConfig={{
        theme: 'dark',
        language: 'en',
        keysJsonUrl: '/dist/kioskboard-keys-english.json',
      }}
    >
      <div className="p-8">
        <NextUIVirtualKeyboardInput
          label="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          showKeyboardOnFocus
        />
      </div>
    </VirtualKeyboardProvider>
  );
}
```

### Using Hooks

```typescript
import { useVirtualKeyboard, useKeyboardRef } from 'kioskboard/react';

function MyComponent() {
  const { setTheme, setLanguage } = useVirtualKeyboard();
  const inputRef = useKeyboardRef({ theme: 'dark' });

  return (
    <div>
      <input
        ref={inputRef.ref}
        onFocus={() => inputRef.show()}
        onBlur={() => inputRef.hide()}
      />
      <button onClick={() => setTheme('light')}>Light Theme</button>
      <button onClick={() => setLanguage('de')}>Deutsch</button>
    </div>
  );
}
```

## 📚 Components

### VirtualKeyboardProvider

Global context provider for keyboard management.

```typescript
<VirtualKeyboardProvider
  defaultConfig={{
    theme: 'dark',
    language: 'en',
    keysJsonUrl: '/dist/kioskboard-keys-english.json',
    cssAnimations: true,
    cssAnimationsDuration: 360,
  }}
  debug={false}
>
  <YourApp />
</VirtualKeyboardProvider>
```

**Props:**
- `defaultConfig?: IKioskBoardOptions` - Default configuration for all keyboards
- `children: React.ReactNode` - Child components
- `debug?: boolean` - Enable debug logging

### NextUIVirtualKeyboardInput

Input component with integrated virtual keyboard.

```typescript
<NextUIVirtualKeyboardInput
  label="Name"
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  keyboardConfig={{
    type: 'keyboard',
    theme: 'dark',
    language: 'en',
  }}
  showKeyboardOnFocus
  hideKeyboardOnBlur={false}
  onKeyboardChange={(value) => console.log(value)}
/>
```

**Props:**
- `label?: string` - Input label
- `errorMessage?: string` - Error message to display
- `keyboardConfig?: Partial<IKioskBoardOptions>` - Keyboard configuration
- `showKeyboardOnFocus?: boolean` - Show keyboard on input focus (default: true)
- `hideKeyboardOnBlur?: boolean` - Hide keyboard on input blur (default: false)
- `onKeyboardChange?: (value: string) => void` - Callback when value changes
- All standard HTML input attributes

### NextUIVirtualKeyboardTextarea

Textarea component with integrated virtual keyboard.

```typescript
<NextUIVirtualKeyboardTextarea
  label="Message"
  placeholder="Enter your message"
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  keyboardConfig={{
    type: 'all',
    placement: 'top',
  }}
  showKeyboardOnFocus
  minRows={3}
/>
```

**Props:** Same as NextUIVirtualKeyboardInput

### VirtualKeyboard

Standalone keyboard component (for advanced use cases).

```typescript
<VirtualKeyboard
  theme="dark"
  language="en"
  keysJsonUrl="/dist/kioskboard-keys-english.json"
  type="all"
  placement="bottom"
  onOpen={() => console.log('Keyboard opened')}
  onClose={() => console.log('Keyboard closed')}
/>
```

## 🪝 Hooks

### useVirtualKeyboard()

Access global keyboard instance (must be inside VirtualKeyboardProvider).

```typescript
const {
  isVisible,        // boolean - Is keyboard visible
  show,             // (element) => void - Show keyboard
  hide,             // () => void - Hide keyboard
  toggle,           // (element) => void - Toggle visibility
  destroy,          // () => void - Destroy keyboard
  setTheme,         // (theme) => void - Change theme
  setLanguage,      // (language) => void - Change language
  setConfig,        // (config) => void - Update configuration
  getConfig,        // () => IKioskBoardOptions - Get current config
} = useVirtualKeyboard();
```

### useKeyboardRef()

Create ref-based keyboard for independent input elements.

```typescript
const {
  ref,              // React.RefObject<HTMLInputElement>
  show,             // () => void
  hide,             // () => void
  toggle,           // () => void
  getValue,         // () => string
  setValue,         // (value: string) => void
  clear,            // () => void
} = useKeyboardRef({
  theme: 'dark',
  language: 'en',
});

return <input ref={ref.ref} onFocus={() => ref.show()} />;
```

## 🎨 Themes

Five built-in themes available:

```typescript
type KeyboardTheme = 'light' | 'dark' | 'flat' | 'material' | 'oldschool';

// Using hook
const { setTheme } = useVirtualKeyboard();
setTheme('dark');

// Using component props
<NextUIVirtualKeyboardInput
  keyboardConfig={{ theme: 'material' }}
/>
```

## 🌍 Languages

Ten supported languages (with built-in JSON key layouts):

- `en` - English 🇬🇧
- `de` - Deutsch 🇩🇪
- `fr` - Français 🇫🇷
- `es` - Español 🇪🇸
- `pt` - Português (Brasil) 🇧🇷
- `tr` - Türkçe 🇹🇷
- `ar` - العربية 🇸🇦
- `ru` - Русский 🇷🇺
- `hu` - Magyar 🇭🇺
- `fa` - فارسی 🇮🇷

```typescript
// Change language at runtime
const { setLanguage } = useVirtualKeyboard();
setLanguage('de');

// Or in component props
<NextUIVirtualKeyboardInput
  keyboardConfig={{
    language: 'de',
    keysJsonUrl: '/dist/kioskboard-keys-german.json',
  }}
/>
```

## 📝 Configuration Options

Complete configuration interface:

```typescript
interface IKioskBoardOptions {
  // Keyboard type
  type?: 'all' | 'keyboard' | 'numpad';

  // Appearance
  theme?: 'light' | 'dark' | 'flat' | 'material' | 'oldschool';
  language?: string; // ISO 639-1 code

  // Keys customization
  keysArrayOfObjects?: Array<{[index: string]: string}>;
  keysJsonUrl?: string;
  keysSpecialCharsArrayOfStrings?: string[];
  keysNumpadArrayOfNumbers?: number[];

  // Behavior
  autoScroll?: boolean;
  capsLockActive?: boolean;
  allowRealKeyboard?: boolean;
  allowMobileKeyboard?: boolean;
  keysAllowSpacebar?: boolean;
  keysEnterCanClose?: boolean;

  // Styling
  keysFontFamily?: string;
  keysFontSize?: string;
  keysFontWeight?: string;
  keysIconSize?: string;
  keysSpacebarText?: string;
  keysEnterText?: string;

  // Animation
  cssAnimations?: boolean;
  cssAnimationsDuration?: number;
  cssAnimationsStyle?: 'slide' | 'fade';

  // Callbacks
  keysEnterCallback?: () => void;
}
```

## 📋 Examples

Complete examples available in `examples/nextui/`:

1. **BasicUsage.tsx** - Simple input/textarea usage
2. **FormValidation.tsx** - Form with validation integration
3. **MultiLanguage.tsx** - Language switching
4. **AdvancedThemes.tsx** - Theme customization

Run examples:
```bash
# Copy example files to your project
cp examples/nextui/*.tsx your-project/

# Or view them for reference
cat examples/nextui/BasicUsage.tsx
```

## 🔄 Migration from Vanilla KioskBoard

If you're currently using vanilla KioskBoard, migration is straightforward:

### Before (Vanilla)
```html
<input class="js-virtual-keyboard" id="myInput" />

<script src="kioskboard.js"></script>
<script>
  KioskBoard.init({ theme: 'dark' });
  KioskBoard.run('.js-virtual-keyboard');
</script>
```

### After (React)
```typescript
import { NextUIVirtualKeyboardInput } from 'kioskboard/react';

<VirtualKeyboardProvider defaultConfig={{ theme: 'dark' }}>
  <NextUIVirtualKeyboardInput
    id="myInput"
    showKeyboardOnFocus
  />
</VirtualKeyboardProvider>
```

## 🛠 Development

### Type Checking
```bash
yarn react:types
```

### Building
React components are TypeScript source files meant for direct use. No build step required.

## ⚠️ Important Notes

1. **KioskBoard Library Required** - The vanilla KioskBoard library must be loaded before using React components
2. **Provider Recommended** - Use `VirtualKeyboardProvider` at the root level for best results
3. **Focus Management** - Keyboard automatically appears/disappears based on input focus (configurable)
4. **Multiple Keyboards** - Each input can have different keyboard configurations
5. **SSR Compatible** - Safe for use with Next.js and SSR frameworks

## 📦 Package Size

The React wrapper adds minimal overhead:
- React components: ~15KB (TypeScript source)
- Vanilla library: ~30KB (minified + gzipped)
- Total: ~45KB for full functionality

## 🤝 Contributing

This React wrapper maintains the same philosophy as the original KioskBoard:
- Keep it lightweight and dependency-free (React is optional/peer dependency)
- Maintain full backward compatibility
- Comprehensive TypeScript support
- Clear, well-documented code

## 📄 License

MIT - Same as KioskBoard

## 🔗 Resources

- [KioskBoard Main Repository](https://github.com/furcan/KioskBoard)
- [NextUI Documentation](https://nextui.org)
- [React Documentation](https://react.dev)

## 💬 Support

For issues with:
- **Vanilla KioskBoard** - See [KioskBoard GitHub Issues](https://github.com/furcan/KioskBoard/issues)
- **React Wrapper** - Create an issue in this repository
- **NextUI Integration** - See [NextUI Support](https://nextui.org/support)
