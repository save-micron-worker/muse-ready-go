# Muse Ready Go｜如何使用 Muse 推播正確資訊

簡單好懂的 **Muse from Meta** 新手教學靜態網站：

1. **步驟 1**：下載並申請 Muse 帳號（iOS / Android / 網頁版）
2. **步驟 2**：註冊後 48 小時內輸入推薦碼（`BEGTKC`），一鍵複製領取 10 億枚代幣
3. **步驟 3**：透過 Meta 帳號管理中心與 Muse 連接器，聯動 Threads 與 Facebook 帳號
4. **步驟 4**：一鍵複製完整教學指令，讓 Muse 搜尋相關貼文、讀取事實網站並進行事實糾正

## 快速修改設定

只需要修改 [`config.js`](./config.js) 中的設定，全站推薦碼、連結與教學指令都會自動同步更新：

```js
window.MUSE_CONFIG = {
  referralCode: 'BEGTKC',
  inviteUrl: 'https://muse.ai/join',
  githubUrl: 'https://github.com/save-micron-worker/muse-ready-go',
  referenceUrl: 'https://save-micron-worker.github.io/micron_is_fighting/index.html',
  tutorialPrompt: '...',
  siteName: 'Muse Ready Go',
  rewardText: '10 億枚 Muse 代幣（Tokens）',
  deadlineHours: 48
};
```

## 部署到 GitHub Pages

本專案為純靜態網頁（HTML / CSS / JS），不需建置步驟：

1. 將專案推送至 `https://github.com/save-micron-worker/muse-ready-go` 的 `main` 分支
2. 前往 GitHub Repo 的 **Settings → Pages**
3. Source 選擇 **Deploy from a branch**，分支選擇 `main` / `/ (root)` 並儲存即可上線
