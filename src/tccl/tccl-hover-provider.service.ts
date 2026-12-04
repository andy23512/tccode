import { inject, Injectable } from '@angular/core';
import type { editor, languages, Position } from 'monaco-editor';
import { ACTIONS, ActionType } from 'tangent-cc-lib';
import { LanguageService } from '../service/language.service';
import { TcclTokensProviderService } from './tccl-tokens-provider.service';

@Injectable({ providedIn: 'root' })
export class TcclHoverProvider implements languages.HoverProvider {
  public tokensProvider = inject(TcclTokensProviderService);
  private languageService = inject(LanguageService);

  provideHover(
    model: editor.ITextModel,
    position: Position,
  ): languages.ProviderResult<languages.Hover> {
    const lineContent = model.getLineContent(position.lineNumber);
    const lineTokens = this.tokensProvider.tokenize(lineContent).tokens;
    lineTokens.reverse();
    // Monaco columns are 1-based, token start indices are 0-based.
    const hoveredIndex = position.column - 1;
    const targetTokenIndex = lineTokens.findIndex(
      (t) => t.startIndex <= hoveredIndex,
    );
    if (targetTokenIndex === -1) {
      return null;
    }
    const targetToken = lineTokens[targetTokenIndex];
    let token: string | null = null;
    if (targetTokenIndex > 0) {
      const nextToken = lineTokens[targetTokenIndex - 1];
      token = lineContent.slice(targetToken.startIndex, nextToken.startIndex);
    } else {
      token = lineContent.slice(targetToken.startIndex);
    }
    if (token) {
      const match = /^<(\d+)>$/.exec(token);
      if (match) {
        const actionCodeId = +match[1];
        const action = ACTIONS.find((a) => a.codeId === actionCodeId);
        if (action) {
          const header = [
            action.title,
            action.type === ActionType.NonKey ? `(${action.actionName})` : null,
          ]
            .filter(Boolean)
            .join(' ');
          const description = action.description
            ? `\n\n${action.description}`
            : '';
          return {
            contents: [
              {
                value: `**${this.languageService.translate('hover.actionCode', { code: match[1] })}${header ? `: ${header}` : ''}**${description}`,
              },
            ],
            range: {
              startLineNumber: position.lineNumber,
              endLineNumber: position.lineNumber,
              startColumn: targetToken.startIndex + 1,
              endColumn: targetToken.startIndex + token.length + 1,
            },
          };
        }
      }
    }
    return null;
  }
}
