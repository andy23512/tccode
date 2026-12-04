# TanChord Code (TC Code)

[English](README.md) | [繁體中文](README.zh-TW.md) | 日本語

[![CI](https://github.com/andy23512/tccode/actions/workflows/ci.yml/badge.svg)](https://github.com/andy23512/tccode/actions/workflows/ci.yml)

コードエディターでコードを編集するように、CharaChorder デバイスの和音ライブラリを編集できる、非公式の実験的なエディターです。

## リンク

- [ウェブサイト](https://andy23512.github.io/tccode/)
- [開発ノート](https://andy23512.github.io/blog-ja/tanchord-code-tc-code-charachorder-%E3%83%87%E3%83%90%E3%82%A4%E3%82%B9%E5%90%91%E3%81%91%E3%81%AE%E9%9D%9E%E5%85%AC%E5%BC%8F%E3%83%BB%E5%AE%9F%E9%A8%93%E7%9A%84%E3%81%AA%E5%92%8C%E9%9F%B3%E3%83%A9%E3%82%A4%E3%83%96%E3%83%A9%E3%83%AA%E3%82%A8%E3%83%87%E3%82%A3%E3%82%BF/)
- [TanChord Code Library (TCCL) 言語リファレンス](https://andy23512.github.io/blog-ja/tanchord-code-library-tccl-%E8%A8%80%E8%AA%9E%E3%83%AA%E3%83%95%E3%82%A1%E3%83%AC%E3%83%B3%E3%82%B9/)

## TCCL 言語

このエディターでは、CharaChorder の公式ドキュメントに記載されている[和音表記](https://docs.charachorder.com/Chords.html#chord-notation)に似た形式で和音ライブラリを記述できます。この言語を TanChord Code Library 言語、略して TCCL と呼んでいます。

## 機能

- さまざまな方法で和音を読み込み
  - CharaChorder デバイス
  - 公式デバイスマネージャーの JSON バックアップファイル
  - TCCL 形式の TCCL ファイルまたは TXT ファイル
- コードエディターで和音を編集
  - 構文エラーと重複した和音のチェック
  - 一般的なキーバインド（classic / emacs / vim）に対応
- CharaChorder デバイスまたはファイルに和音を保存

## 言語

画面は英語、繁体字中国語、日本語に対応しています。既定ではブラウザーの言語に従い、設定で変更できます。パーサーが出力する TCCL の構文エラーメッセージは英語のままです。

## 免責事項

このエディターは CharaChorder と提携・関連しておらず、CharaChorder から承認・支持を受けておらず、公式に関係するものでもありません。
