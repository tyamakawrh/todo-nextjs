# TODO App - Next.js App Router + useContext

Next.js 16のApp RouterとuseContextを使用したシンプルなTODOアプリです。

## 技術スタック

- **Next.js 16.2** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **useContext** (状態管理)
- **LocalStorage** (データ永続化)

## 特徴

- ✅ タスクの追加・削除・完了切り替え
- ✅ 開始日時と期限の設定
- ✅ フィルター機能（すべて/未完了/完了）
- ✅ LocalStorageでのデータ永続化
- ✅ 期限切れタスクの強調表示
- ✅ useContextによるグローバル状態管理

## 開発サーバーの起動

```bash
npm run dev
```

http://localhost:3000 でアクセス

## デプロイ

このアプリはVercelで公開されています。

**🌐 Live Demo**: https://todo-nextjs-cyan.vercel.app

### Vercelへのデプロイ方法

1. GitHubにプッシュ
```bash
git push origin main
```

2. Vercel CLIでデプロイ
```bash
vercel --prod
```

または、Vercel Dashboardから自動デプロイ設定が可能です。
