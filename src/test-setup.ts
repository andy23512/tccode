import { TestBed } from '@angular/core/testing';
import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';
import { provideTranslateTesting } from './testing/translate-testing';

setupZoneTestEnv({
  errorOnUnknownElements: true,
  errorOnUnknownProperties: true,
});

// Tests must not depend on the language of the machine: they run in English
// unless a test chooses another language.
beforeEach(() => {
  jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['en-US']);
  jest.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US');
  TestBed.configureTestingModule({ providers: provideTranslateTesting() });
});
