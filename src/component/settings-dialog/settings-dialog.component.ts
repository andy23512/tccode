import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { UI_LANGUAGE_OPTIONS, UiLanguage } from '../../model/language.model';
import { KeyBindings } from '../../model/setting.model';
import { LanguageService } from '../../service/language.service';
import { SettingStore } from '../../store/setting.store';

@Component({
  imports: [
    TranslatePipe,
    MatButtonModule,
    MatCheckboxModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  selector: 'app-settings-dialog',
  templateUrl: './settings-dialog.component.html',
})
export class SettingsDialogComponent {
  private settingStore = inject(SettingStore);
  private languageService = inject(LanguageService);
  public uiLanguage = this.languageService.language;
  public uiLanguageOptions = UI_LANGUAGE_OPTIONS;
  public showWelcomeDialogWhenStart =
    this.settingStore.showWelcomeDialogWhenStart;
  public keyBindings = this.settingStore.keyBindings;
  public keyBindingOptions: { label: string; value: KeyBindings }[] = [
    { label: 'Classic', value: KeyBindings.Classic },
    { label: 'Vim', value: KeyBindings.Vim },
    { label: 'Emacs', value: KeyBindings.Emacs },
  ];
  public detectConflictsWithBopomofoChords =
    this.settingStore.detectConflictsWithBopomofoChords;
  public autoConnectToDevice = this.settingStore.autoConnectToDevice;

  public setUiLanguage(value: UiLanguage) {
    this.languageService.setLanguage(value);
  }

  public setShowWelcomeDialogWhenStart(value: boolean) {
    this.settingStore.set('showWelcomeDialogWhenStart', value);
  }

  public setKeyBindings(value: KeyBindings) {
    this.settingStore.set('keyBindings', value);
  }

  public setDetectConflictsWithBopomofoChords(value: boolean) {
    this.settingStore.set('detectConflictsWithBopomofoChords', value);
  }

  public setAutoConnectToDevice(value: boolean) {
    this.settingStore.set('autoConnectToDevice', value);
  }
}
