# テスト

このプロジェクトではVitestとReact Testing Libraryを使用してテストを実行しています。

## テストの実行

```bash
# すべてのテストを実行
npm test

# 1回だけ実行
npm run test:run

# カバレッジレポートを生成
npm run test:coverage
```

## テストファイル

### Context Tests
- `contexts/TodoContext.test.tsx` - TodoContext（useContext実装）のテスト
  - ✅ 初期状態の確認
  - ✅ タスクの追加
  - ✅ タスクの完了切り替え
  - ✅ タスクの削除
  - ✅ 日付付きタスクの追加
  - ✅ LocalStorageへの永続化

### Component Tests
- `components/TodoInput.test.tsx` - TodoInputコンポーネントのテスト
  - ✅ 入力フィールドとボタンのレンダリング
  - ✅ 送信後の入力クリア
  - ✅ 空の入力での送信防止

## テスト結果

```
✓ Test Files  2 passed (2)
✓ Tests      9 passed (9)
```

すべてのテストが正常にパスしています！

## テスト技術スタック

- **Vitest** - 高速なテストランナー
- **@testing-library/react** - React コンポーネントテスト
- **@testing-library/user-event** - ユーザーインタラクションシミュレーション
- **@testing-library/jest-dom** - DOM マッチャー
- **jsdom** - ブラウザ環境のシミュレーション

## useContext のテスト

`TodoContext.test.tsx`では、useContextを使用したグローバル状態管理のテストを実装しています。

```tsx
function TestComponent() {
  const { todos, addTodo, toggleTodo } = useTodos();
  // ... テスト用のUI
}

render(
  <TodoProvider>
    <TestComponent />
  </TodoProvider>
);
```

このパターンにより、Context経由での状態管理が正しく機能することを確認できます。

## CI/CD

テストはVercelのデプロイプロセスでも自動的に実行されます。
