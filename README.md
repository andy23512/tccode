# TanChord Code (TC Code)

English | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md)

[![CI](https://github.com/andy23512/tccode/actions/workflows/ci.yml/badge.svg)](https://github.com/andy23512/tccode/actions/workflows/ci.yml)

An unofficial, experimental editor that allows you to edit the chord library of your CharaChorder device, similar to editing code in a code editor

## Links

- [Website](https://andy23512.github.io/tccode/)
- [Dev Note](https://andy23512.github.io/blog/tanchord-code-tc-code-an-unofficial-experimental-code-editor-for-the-chord-library-of-charachorder-device/)
- [TanChord Code Library (TCCL) Language Reference](https://andy23512.github.io/blog/tanchord-code-library-tccl-language-reference/)

## TCCL Language

This editor allows you to describe the chord library with a format similar to the [chord notation](https://docs.charachorder.com/Chords.html#chord-notation) described in the CharaChorder official document. I call this language TanChord Code Library language, or TCCL for short.

## Features

- Loading chords from various sources
  - CharaChorder device
  - JSON backup file of the official device manager
  - TCCL or TXT file in TCCL format
- Editing chords in a code editor
  - Syntax error and duplicated chords checking
  - Support popular keybindings (classic / emacs / vim)
- Saving chords to CharaChorder device or file

## Languages

The interface is available in English, Traditional Chinese and Japanese. It follows your browser's language by default, and you can change it in Settings. The TCCL syntax error messages from the parser stay in English.

## Disclaimer

This editor is not affiliated, associated, authorized, endorsed by, or in any way officially connected with CharaChorder.
