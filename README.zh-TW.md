# TanChord Code (TC Code)

[English](README.md) | 繁體中文 | [日本語](README.ja.md)

[![CI](https://github.com/andy23512/tccode/actions/workflows/ci.yml/badge.svg)](https://github.com/andy23512/tccode/actions/workflows/ci.yml)

一個非官方的實驗性編輯器，讓你可以像在程式碼編輯器中編輯程式碼一樣，編輯 CharaChorder 裝置的和弦庫。

## 連結

- [網站](https://andy23512.github.io/tccode/)
- [開發筆記](https://andy23512.github.io/blog-zh-tw/tanchord-code-tc-code-%E9%9D%9E%E5%AE%98%E6%96%B9%E7%9A%84%E3%80%81%E5%AF%A6%E9%A9%97%E6%80%A7%E7%9A%84-charachorder-%E5%92%8C%E5%BC%A6%E5%BA%AB%E4%BB%A3%E7%A2%BC%E7%B7%A8%E8%BC%AF%E5%99%A8/)
- [TanChord Code Library (TCCL) 語言參考文件](https://andy23512.github.io/blog-zh-tw/tanchord-code-library-tccl-%E8%AA%9E%E8%A8%80%E5%8F%83%E8%80%83%E6%96%87%E4%BB%B6/)

## TCCL 語言

這個編輯器讓你可以用類似 CharaChorder 官方文件中所述[和弦記法](https://docs.charachorder.com/Chords.html#chord-notation)的格式來描述和弦庫。我把這個語言稱為 TanChord Code Library 語言，簡稱 TCCL。

## 功能

- 從多種來源載入和弦
  - CharaChorder 裝置
  - 官方裝置管理工具的 JSON 備份檔
  - TCCL 格式的 TCCL 或 TXT 檔案
- 在程式碼編輯器中編輯和弦
  - 檢查語法錯誤與重複的和弦
  - 支援常見的按鍵綁定（classic / emacs / vim）
- 將和弦儲存到 CharaChorder 裝置或檔案

## 語言

介面提供英文、繁體中文與日文，預設跟隨瀏覽器的語言，也可以在設定中更改。解析器產生的 TCCL 語法錯誤訊息維持英文。

## 免責聲明

本編輯器與 CharaChorder 沒有隸屬、關聯、授權、背書，或任何官方上的連結。
