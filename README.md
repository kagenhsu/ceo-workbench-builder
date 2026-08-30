# CEO／老闆工作台開發 Skill

一套給 Codex／Claude Code 使用的產品開發規範：在生成 UI 或程式碼以前，先問清楚使用者、反覆工作、流程與結果，再從零建立可以長期使用的 Web 工作台

## 核心流程

```text
靈感／紀錄 → 腳本／任務 → 發布／通知 → 數據 → 復盤
```

CEO／老闆情境會再呈現為：

```text
推 → 看 → 決 → 令
```

一人公司 CEO 另有獨立模式：

```text
焦點 → 安排 → 執行 → 回收 → 復盤
```

一人模式不套用主管分派與員工管理介面，而是讓同一個人快速完成判斷、執行、數據回收與下一步決定

## CEO 團隊模式：企業 AI 化不是多開幾個工具

多人公司預設使用「推 → 看 → 決 → 令」把 AI 放進可追蹤的經營工作流：AI 先整理有來源、時間與理由的事實與建議，CEO 保留正式決策權，核准後才轉成任務，結果與回饋再改善下一次建議排序。

- **推**：晨間簡報推送客戶、交付、現金、任務與已授權 AI 運作的異常；缺資料時標示待確認
- **看**：一分鐘看見全局、趨勢、部門與 Agent／工作流狀態；只使用任務、交付、期限與阻塞等可驗證訊號，不評斷人格或「摸魚」
- **決**：AI 提供事實、選項與理由；CEO 同意、修改、否決或延後。回饋只調整後續建議排序，能查看與重設，不會自動執行
- **令**：已核准決策可轉成任務草稿；通知、外部寫入與 Agent 執行仍需依權限明確確認

「黑燈工廠」是隔日可審核的執行報告，整理收到、開始、阻塞、逾期與待確認事項；它不會自行催辦、發訊息或替人做高風險決定。這套規範不承諾 AI 取代會議或自動管理公司，而是要求每個 AI 場景先定義業務目標、資料來源、資料負責人、KPI、權限、人工核准與回饋機制，先驗證一至兩個高價值工作流後再擴大。

## 安裝方式

先從 GitHub 下載或 clone 本專案，將整個資料夾命名為 `ceo-workbench-builder`，放到 AI 開發工具能讀取的 skills 目錄

### Codex

Windows 使用者可放在：

```text
%USERPROFILE%\\.codex\\skills\\ceo-workbench-builder
```

確認資料夾內能看到 `SKILL.md`，重新開啟 Codex 或新開工作階段後即可使用

### Claude Code

放在目前專案的：

```text
.claude/skills/ceo-workbench-builder
```

若要讓多個專案共用，也可以放在 Claude Code 的使用者層級 skills 目錄，實際位置依安裝環境為準，但最終資料夾內必須包含 `SKILL.md`

## 使用方式

在 Codex 或 Claude Code 的新對話中輸入：

```text
請使用 /ceo-workbench-builder
先不要寫程式，先問我四個問題，再等我確認產品 brief
```

接著依序完成：

1. 回答誰在用：學校、職場、創業或創作，以及實際角色
2. 說明每天反覆處理的工作單位：課程、工作、專案、選題或其他項目
3. 說明流程：從靈感／紀錄、腳本／任務、安排、發布／通知到數據與復盤
4. 說明最後要看到的結果：進度、風險、成效、阻塞、待決事項或復盤
5. 檢查 AI 產出的產品 brief，確認範圍、角色、資料來源與待確認事項
6. 確認 brief 後才開始設計與寫程式；先完成 Web 版，再規劃手機 App

每次開發都要要求 AI 回報「改了什麼、怎麼確認、尚未完成、下一步」，沒有資料時必須標示「待確認」，不可自行猜測

若要建立 CEO 團隊模式，可使用：

```text
請使用 /ceo-workbench-builder，規劃一個 CEO 團隊模式工作台。
先釐清公司目標、資料來源、資料負責人、KPI、權限與人工核准點。
以推、看、決、令設計流程；AI 只能提出有來源的建議，決策後只產生待確認任務草稿。
黑燈工廠只產生可審核執行報告，不得自行通知、催辦或執行高風險動作。
```

## 可搭配的 Skill

### grill-me

用在開始開發以前，協助逐題釐清：

1. 誰會使用
2. 每天反覆處理什麼
3. 流程如何從紀錄走到完成
4. 最後要看到進度、風險、成效或復盤什麼結果

使用方式：

```text
請使用 /grill-me，先一次問我一個問題，釐清這個 CEO／老闆工作台要做什麼
```

每題都要等使用者回答，再進入下一題；能從專案檔案確認的內容，AI 應先自行查看，不重複詢問

### impeccable

用在產品 brief 確認與功能完成後，檢查資訊層級、版面、可讀性、響應式、互動、無障礙與介面細節

Codex 全域安裝方式：

```powershell
npx impeccable install --providers=codex --scope=global
```

安裝後重新開啟 Codex，使用方式：

```text
請使用 /impeccable，先檢查目前頁面的資訊層級、響應式與可讀性，再列出需要修改的項目
```

建議執行順序是 `grill-me` → `ceo-workbench-builder` → `impeccable` → 驗收；兩個協作 Skill 都不能取代產品負責人確認 brief，也不能代替 CEO 做正式決策

### pm-workbench-planner

若需求需要完整的 PM 梳理、設計稿交接、MCP 介接或 Agent 分工，可使用專用的 `pm-workbench-planner` Skill

安裝位置：

```text
%USERPROFILE%\.codex\skills\pm-workbench-planner
```

使用方式：

```text
請使用 /pm-workbench-planner，先整理 PM 開發包，再規劃設計稿、MCP、Agent 與開發驗收
```

它會要求交付產品 brief、流程狀態、設計稿交接規範、MCP 權限與錯誤回復、Agent 任務輸入輸出，以及 Web 與手機 App 的共用規則與平台分流

## 跨平台開發管線

不論做網站或手機 App，都先走：

```text
PM Skill → 設計稿 → MCP → Agent 規劃設計 → 開發落地 → 驗收回饋
```

- `01 想清楚`：PM Skill 與 grill-me 一起使用，先釐清目標用戶、核心場景、頁面結構、大圖比例、卡片層級、顏色變量、字體層級與組件狀態
- `02 出設計稿`：交付可編輯、可複用、可協作的高保真設計源文件，不用單張 UI 圖取代設計檔、元件、變量與狀態
- `03 進開發`：MCP 讀取設計源文件資訊，交給 Agent 規劃，再以 D2C（暫按 Design to Code 理解，實際工具待確認）落地
- PM Skill 定義使用者、工作單位、流程、結果、權限與範圍
- 設計源文件交付頁面、Token、狀態、響應式、元件、文案、資產與驗收對照
- MCP 只開放必要資料與動作，預設只讀，高風險操作需要確認
- Agent 依 brief 與設計源文件分工，標示輸入、輸出、依賴、限制與驗收
- Web 先驗證桌面、窄螢幕、網址、備份、健康檢查與回滾，再進入手機 App
- 手機 App 重用同一套後端與產品規則，只處理觸控、推播、離線與裝置差異

沒有實際 MCP 或 D2C 工具時，先用版本化檔案與人工交接完成同一個契約，不得把待串接內容寫成已完成

## AI 搭建設計感網站：五個靈感庫

設計網站或工作台時，可先查看這 5 個來源，再把觀察轉成符合產品 brief 的設計決策：

1. [Cuelume](https://cuelume.dev/)：互動音效與微互動參考
2. [Paper Shaders](https://shaders.paper.design/)：Shader、材質與動態視覺效果參考；不是完整的通用網站元件庫，採用前要確認效能與技術棧
3. [Deck Gallery](https://deck.gallery/)：簡報、大字報與 PPT 式 HTML 版面參考
4. [21st](https://www.21st.sh/)：React 元件、完整模板與主題參考
5. [Brand Archive](http://brandarchive.xyz/)：品牌識別、色彩、字體與圖像資料庫

使用原則：

- 先確認使用者、流程與結果，再選靈感來源
- 每次最多選一至兩個來源，記錄借鑑原則與最後決策
- 不直接複製受版權保護的圖像、文案或品牌識別
- 使用音效、Shader 或動畫前，準備關閉方式、無障礙替代方案與低效能裝置策略

## 學習進度保存

若工作台用於學校、培訓或能力成長，第一版要能長期保存學習進度，並提供 JSON 與 CSV 匯出、匯入

- 匯入前先預覽、驗證格式、檢查版本、權限與重複資料
- 使用者確認後才正式寫入
- 不靜默覆蓋或刪除既有紀錄
- 匯入失敗可取消或重試，並留下異動紀錄
- 匯出保留階段、狀態、更新時間、更新者與證據來源

## Cloud Studio 部署

若指定 Cloud Studio，先完成本機與預覽環境驗收，再設定建置、環境變數、資料庫、健康檢查、穩定網址與回滾方式

Cloud Studio 的實際服務名稱、方案、區域、費用與正式發布狀態若尚未確認，要標示「待確認」，不可自行猜測

## 第一版原則

- 先做獨立 Web 系統，資料由負責人維護
- 不先串接 Email、CRM、聊天、廣告或財務平台
- 每項判斷都要有來源、時間、負責人與證據
- AI 提供推論與建議，不代替 CEO 做正式決策
- 任務可以先建立，正式通知前仍需確認
- 不用人格、情緒或主觀態度判斷員工，只使用任務、交付與阻塞等可驗證訊號

## 延伸閱讀

以下資料是設計依據與延伸閱讀，不是法規意見，也不保證特定經營成效：

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)：AI 系統生命週期中的可信度與風險管理
- [OpenAI Human-in-the-loop guide](https://openai.github.io/openai-agents-python/human_in_the_loop/)：敏感工具動作的暫停、核准與拒絕模式
- [OpenAI Practices for Governing Agentic AI Systems](https://cdn.openai.com/papers/practices-for-governing-agentic-ai-systems.pdf)：限制動作範圍、可讀性、監控與可中斷性
- [McKinsey: The state of AI in 2025](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai?os=roku..)：工作流重設與企業層級 AI 價值的觀察

完整規範請見 [`SKILL.md`](./SKILL.md)

## 介紹網站

網站現在是可安裝 Skill 的產品介紹站，每個主題都有自己的獨立網址，首頁負責說明產品定位，主題頁負責深入說明：

- [首頁總覽](./index.html)
- [四個問題](./questions.html)
- [工作流程](./workflow.html)
- [角色插圖](./roles.html)
- [靈感庫](./references.html)
- [開發管線](./pipeline.html)
- [使用方式](./use.html)
- [安裝教學與提示詞](./install.html)
- [詳細說明圖](./details.html)
- [完成驗收](./definition.html)
- [SKILL.md 網頁版](./skill.html)

也可以直接開啟原始 [SKILL.md](./SKILL.md)

專案首頁是 Skill 產品入口，提供安裝、使用與 10 個獨立主題頁入口。PM Skill → 設計稿 → MCP → Agent → 開發落地的完整內容，分別放在對應主題頁中，適合單獨分享給開發者
