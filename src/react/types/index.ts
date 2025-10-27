/*!
 * KioskBoard React - Virtual Keyboard for React & NextUI
 * TypeScript Type Definitions
 * Version: 2.3.0
 * Author: Furkan (https://github.com/furcan)
 * Copyright 2022 KioskBoard - Virtual Keyboard, MIT Licence (https://opensource.org/licenses/MIT)
 */

/**
 * KioskBoard keyboard types
 */
export type KeyboardType = 'all' | 'keyboard' | 'numpad';

/**
 * KioskBoard keyboard themes
 */
export type KeyboardTheme = 'light' | 'dark' | 'flat' | 'material' | 'oldschool';

/**
 * KioskBoard keyboard placement on screen
 */
export type KeyboardPlacement = 'top' | 'bottom';

/**
 * CSS animation styles for keyboard
 */
export type AnimationStyle = 'slide' | 'fade';

/**
 * KioskBoard initialization options
 */
export interface IKioskBoardOptions {
  /**
   * Custom keys layout as array of objects
   * Each object creates a keyboard row
   * e.g. [{"0":"A","1":"B","2":"C"}, {"0":"D","1":"E","2":"F"}]
   */
  keysArrayOfObjects?: Array<{ [index: string]: string }> | null;

  /**
   * URL to language JSON file (kioskboard-keys-*.json)
   * Required if keysArrayOfObjects is not provided
   * e.g. '/dist/kioskboard-keys-english.json'
   */
  keysJsonUrl?: string | null;

  /**
   * Custom special characters array
   * e.g. ["#", "€", "%", "+", "-", "*"]
   */
  keysSpecialCharsArrayOfStrings?: string[] | null;

  /**
   * Custom numpad keys array (0-9 in any order)
   * e.g. [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
   */
  keysNumpadArrayOfNumbers?: number[] | null;

  /**
   * Language code (ISO 639-1)
   * @default 'en'
   * Supported: en, de, fr, hu, tr, ar, fa, ru, es, pt
   */
  language?: string;

  /**
   * Keyboard theme
   * @default 'light'
   */
  theme?: KeyboardTheme;

  /**
   * Auto-scroll to input element
   * @default true
   */
  autoScroll?: boolean;

  /**
   * Start with caps lock active
   * @default true
   */
  capsLockActive?: boolean;

  /**
   * Allow real/physical keyboard usage
   * @default false
   */
  allowRealKeyboard?: boolean;

  /**
   * Allow mobile keyboard usage
   * @default false
   */
  allowMobileKeyboard?: boolean;

  /**
   * Enable CSS animations
   * @default true
   */
  cssAnimations?: boolean;

  /**
   * Animation duration in milliseconds
   * @default 360
   */
  cssAnimationsDuration?: number;

  /**
   * Animation style
   * @default 'slide'
   */
  cssAnimationsStyle?: AnimationStyle;

  /**
   * Enable spacebar functionality
   * @default true
   */
  keysAllowSpacebar?: boolean;

  /**
   * Spacebar text/label
   * @default 'Space'
   */
  keysSpacebarText?: string;

  /**
   * Font family for keys
   * @default 'sans-serif'
   */
  keysFontFamily?: string;

  /**
   * Font size for keys
   * @default '22px'
   */
  keysFontSize?: string;

  /**
   * Font weight for keys
   * @default 'normal'
   */
  keysFontWeight?: string;

  /**
   * Icon size for special keys
   * @default '25px'
   */
  keysIconSize?: string;

  /**
   * Enter key text/label
   * @default 'Enter'
   */
  keysEnterText?: string;

  /**
   * Callback when Enter key is pressed
   */
  keysEnterCallback?: () => void;

  /**
   * Allow Enter key to close keyboard
   * @default true
   */
  keysEnterCanClose?: boolean;
}

/**
 * Props for VirtualKeyboard React component
 */
export interface VirtualKeyboardProps extends IKioskBoardOptions {
  /**
   * CSS class names to add to keyboard container
   */
  className?: string;

  /**
   * Keyboard type (data-kioskboard-type)
   * @default 'all'
   */
  type?: KeyboardType;

  /**
   * Keyboard placement on screen
   * @default 'bottom'
   */
  placement?: KeyboardPlacement;

  /**
   * Allow special characters
   * @default true
   */
  allowSpecialCharacters?: boolean;

  /**
   * CSS selector for input/textarea elements to attach keyboard
   * If not provided, uses ref-based attachment
   */
  selector?: string;

  /**
   * Callback when keyboard is opened
   */
  onOpen?: () => void;

  /**
   * Callback when keyboard is closed
   */
  onClose?: () => void;

  /**
   * Callback when value changes
   */
  onChange?: (value: string) => void;
}

/**
 * Props for virtual keyboard input wrappers
 */
export interface VirtualKeyboardInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * KioskBoard configuration options
   */
  keyboardConfig?: Omit<VirtualKeyboardProps, 'selector'>;

  /**
   * Show keyboard on focus
   * @default true
   */
  showKeyboardOnFocus?: boolean;

  /**
   * Hide keyboard on blur
   * @default true
   */
  hideKeyboardOnBlur?: boolean;

  /**
   * Callback when keyboard value changes
   */
  onKeyboardChange?: (value: string) => void;
}

/**
 * Props for virtual keyboard textarea wrapper
 */
export interface VirtualKeyboardTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * KioskBoard configuration options
   */
  keyboardConfig?: Omit<VirtualKeyboardProps, 'selector'>;

  /**
   * Show keyboard on focus
   * @default true
   */
  showKeyboardOnFocus?: boolean;

  /**
   * Hide keyboard on blur
   * @default true
   */
  hideKeyboardOnBlur?: boolean;

  /**
   * Callback when keyboard value changes
   */
  onKeyboardChange?: (value: string) => void;
}

/**
 * Virtual keyboard context value
 */
export interface IVirtualKeyboardContext {
  /**
   * Check if keyboard is visible
   */
  isVisible: boolean;

  /**
   * Show keyboard
   */
  show: (selectorOrElement: string | HTMLElement) => void;

  /**
   * Hide keyboard
   */
  hide: () => void;

  /**
   * Toggle keyboard visibility
   */
  toggle: (selectorOrElement: string | HTMLElement) => void;

  /**
   * Destroy keyboard instance
   */
  destroy: () => void;

  /**
   * Current keyboard configuration
   */
  currentConfig: IKioskBoardOptions;

  /**
   * Update keyboard configuration
   */
  setConfig: (config: Partial<IKioskBoardOptions>) => void;

  /**
   * Set keyboard theme
   */
  setTheme: (theme: KeyboardTheme) => void;

  /**
   * Set keyboard language
   */
  setLanguage: (language: string) => void;
}

/**
 * Hook return type for useVirtualKeyboard
 */
export interface UseVirtualKeyboardReturn
  extends Omit<IVirtualKeyboardContext, 'currentConfig'> {
  /**
   * Set keyboard configuration
   */
  setConfig: (config: Partial<IKioskBoardOptions>) => void;

  /**
   * Get current configuration
   */
  getConfig: () => IKioskBoardOptions;
}

/**
 * Hook return type for useKeyboardRef
 */
export interface UseKeyboardRefReturn<T extends HTMLElement> {
  /**
   * Ref to attach to input/textarea element
   */
  ref: React.RefObject<T>;

  /**
   * Show keyboard
   */
  show: () => void;

  /**
   * Hide keyboard
   */
  hide: () => void;

  /**
   * Toggle keyboard
   */
  toggle: () => void;

  /**
   * Get current value
   */
  getValue: () => string;

  /**
   * Set value
   */
  setValue: (value: string) => void;

  /**
   * Clear value
   */
  clear: () => void;
}

/**
 * Props for VirtualKeyboardProvider
 */
export interface VirtualKeyboardProviderProps {
  /**
   * React children
   */
  children: React.ReactNode;

  /**
   * Default configuration for all keyboards
   */
  defaultConfig?: IKioskBoardOptions;

  /**
   * Enable debug logging
   * @default false
   */
  debug?: boolean;
}

/**
 * Props for NextUI Input integration
 */
export interface NextUIVirtualKeyboardInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * NextUI Input props
   */
  nextUIProps?: any; // NextUI Input component props

  /**
   * KioskBoard configuration
   */
  keyboardConfig?: Omit<VirtualKeyboardProps, 'selector'>;

  /**
   * Label for the input
   */
  label?: string;

  /**
   * Error message to display
   */
  errorMessage?: string;

  /**
   * Show keyboard on focus
   * @default true
   */
  showKeyboardOnFocus?: boolean;
}

/**
 * Props for NextUI Textarea integration
 */
export interface NextUIVirtualKeyboardTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * NextUI Textarea props
   */
  nextUIProps?: any; // NextUI Textarea component props

  /**
   * KioskBoard configuration
   */
  keyboardConfig?: Omit<VirtualKeyboardProps, 'selector'>;

  /**
   * Label for the textarea
   */
  label?: string;

  /**
   * Error message to display
   */
  errorMessage?: string;

  /**
   * Show keyboard on focus
   * @default true
   */
  showKeyboardOnFocus?: boolean;
}
