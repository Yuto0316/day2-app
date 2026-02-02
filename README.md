# Todo App

React (Vite + TypeScript) で構築したモダンな To-do アプリです。

## 技術スタック

- React 18 + Vite + TypeScript
- Tailwind CSS
- Lucide React（アイコン）
- Framer Motion（アニメーション）
- LocalStorage（データ永続化）

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

## ビルド

```bash
npm run build
```

## 機能

- **タスク管理**: 追加・完了/未完了切り替え・個別削除・完了済み一括削除
- **フィルタ**: すべて / 未完了 / 完了済み
- **永続化**: リロード後も LocalStorage から復元
- **ダークモード**: トグルでライト / ダーク / システムに切り替え
