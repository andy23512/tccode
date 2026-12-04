import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom } from 'rxjs';
import { SAMPLE_CHORD_LISTS } from '../data/sample-chords.const';
import {
  Chord,
  ChordInNumberListForm,
  ChordTreeNode,
} from '../model/chord.model';
import { EditorStore } from '../store/editor.store';
import { KeyboardLayoutStore } from '../store/keyboard-layout.store';
import {
  convertChordInNumberListFormToChord,
  convertChordsToChordTreeNodes,
  convertChordTreeNodesToTcclFile,
} from '../util/chord.util';
import { LanguageService } from './language.service';
import { SerialService } from './serial.service';

@Injectable({ providedIn: 'root' })
export class ChordLoaderService {
  private editorStore = inject(EditorStore);
  private serialService = inject(SerialService);
  private keyboardLayout = inject(KeyboardLayoutStore).selectedEntity;
  private matSnackBar = inject(MatSnackBar);
  private languageService = inject(LanguageService);

  public async loadChordTreeNodesFromDevice(
    { disconnect = true }: { disconnect: boolean } = { disconnect: true },
  ): Promise<ChordTreeNode[]> {
    await this.serialService.connect();
    let chords: Chord[] | undefined;
    try {
      ({ chords } = await lastValueFrom(this.serialService.loadChords()));
    } catch (e) {
      // Do not leave the port open when the device stops answering.
      await this.serialService.disconnect().catch(() => undefined);
      throw e;
    }
    if (disconnect) {
      await this.serialService.disconnect();
    }
    if (!chords) {
      return [];
    }
    const chordTreeNodes = convertChordsToChordTreeNodes(chords);
    return chordTreeNodes;
  }

  public async loadFromDevice() {
    let chordTreeNodes: ChordTreeNode[];
    try {
      chordTreeNodes = await this.loadChordTreeNodesFromDevice();
    } catch (e) {
      console.error(e);
      this.matSnackBar.open(
        this.languageService.translate('message.deviceCommunicationFailed'),
      );
      return;
    }
    const keyboardLayout = this.keyboardLayout();
    if (!keyboardLayout) {
      this.matSnackBar.open(
        this.languageService.translate('message.loadFromDeviceNoLayout'),
      );
      return;
    }
    if (chordTreeNodes.length === 0) {
      this.matSnackBar.open(
        this.languageService.translate('message.deviceHasNoChords'),
      );
      return;
    }
    const indent = this.editorStore.indent();
    this.editorStore.appendContent(
      convertChordTreeNodesToTcclFile(chordTreeNodes, keyboardLayout, indent),
    );
    this.matSnackBar.open(
      this.languageService.translate('message.loadedFromDevice'),
    );
  }

  public loadFromFile(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) {
        this.matSnackBar.open(
          this.languageService.translate('message.fileEmpty'),
        );
        return;
      }
      if (file.name.endsWith('.json')) {
        this.loadFromJson(result);
      } else {
        this.loadFromText(result);
      }
    };

    reader.readAsText(file);
  }

  private loadFromJson(input: string) {
    let chords: Chord[];
    try {
      const data = JSON.parse(input);
      if (!data || !data.chords) {
        this.matSnackBar.open(
          this.languageService.translate('message.jsonNoChordList'),
        );
        return;
      }
      chords = (data.chords as ChordInNumberListForm[]).map(
        convertChordInNumberListFormToChord,
      );
    } catch {
      this.matSnackBar.open(
        this.languageService.translate('message.jsonInvalid'),
      );
      return;
    }
    const keyboardLayout = this.keyboardLayout();
    if (!keyboardLayout) {
      this.matSnackBar.open(
        this.languageService.translate('message.jsonNoLayout'),
      );
      return;
    }
    if (chords.length === 0) {
      this.matSnackBar.open(
        this.languageService.translate('message.jsonNoChords'),
      );
      return;
    }
    const chordTreeNodes: ChordTreeNode[] =
      convertChordsToChordTreeNodes(chords);
    const indent = this.editorStore.indent();
    this.editorStore.appendContent(
      convertChordTreeNodesToTcclFile(chordTreeNodes, keyboardLayout, indent),
    );
    this.matSnackBar.open(
      this.languageService.translate('message.loadedFromJson'),
    );
  }

  private loadFromText(input: string) {
    this.editorStore.appendContent(input);
    this.matSnackBar.open(
      this.languageService.translate('message.loadedFromFile'),
    );
  }

  public loadSample(index: keyof typeof SAMPLE_CHORD_LISTS) {
    const chordLibrary = SAMPLE_CHORD_LISTS[index];
    this.editorStore.appendContent(chordLibrary);
    this.matSnackBar.open(
      this.languageService.translate('message.loadedSample'),
    );
  }
}
