import { UiLanguage } from './language.model';

export enum KeyBindings {
  Classic = 'Classic',
  Vim = 'Vim',
  Emacs = 'Emacs',
}

export interface Setting {
  showWelcomeDialogWhenStart: boolean;
  keyBindings: KeyBindings;
  detectConflictsWithBopomofoChords: boolean;
  autoConnectToDevice: boolean;
  editorLocked: boolean;
  /** `null` follows the browser's language. */
  uiLanguage: UiLanguage | null;
}
