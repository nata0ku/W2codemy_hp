# 稼働率計算（ネイル／エステ共有版）

スタッフがログインなしで開けて、数値が保存される稼働率計算アプリです。

- フロント: GitHub Pages (`index.html`)
- 保存先: Googleスプレッドシート「稼働率計算データ（Kainails共有）」
  https://docs.google.com/spreadsheets/d/1CLXETvdh6ecgNgtvR8CtNQ7v99aiHYJa-IYt7ApcYtI/edit
- 橋渡し: Apps Script (`apps-script/Code.gs`)

## 最初の1回だけ必要な設定

### 1. Apps Scriptをデプロイ
1. 上のスプレッドシートを開く
2. 拡張機能 → Apps Script
3. `apps-script/Code.gs` の中身を貼り付けて保存
4. デプロイ → 新しいデプロイ → ウェブアプリ
   - 実行ユーザー: 自分
   - アクセスできるユーザー: 全員
5. 発行されたウェブアプリURL（`https://script.google.com/macros/s/.../exec`）をコピー

### 2. GitHub Pages
公開済み: https://nata0ku.github.io/W2codemy_hp/kainails-utilization/

### 3. スタッフに渡すリンク
`https://nata0ku.github.io/W2codemy_hp/kainails-utilization/?api=<Apps ScriptのURL>`

このリンクを開くだけで、ログインなしで全員が同じ数値を見て編集できます。
