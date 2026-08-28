---
name: ceo-workbench-builder
description: "從零設計與開發可長期使用的 CEO／角色型 Web 工作台；先定義使用者、反覆工作、流程與結果，再建立紀錄、安排、發布、數據與復盤閉環。"
---

# CEO／老闆工作台開發

用於從零開發可長期使用的 Web 工作台或工作駕駛艙。CEO／老闆工作台是預設案例，但不要在需求未確認前假設使用者一定是 CEO。產品目標不是做幾張漂亮卡片，而是建立可驗證、可安排、可發布、可追蹤、可復盤的工作流程：

> 靈感／紀錄 → 腳本／任務 → 發布／通知 → 數據 → 復盤

對 CEO 情境，上述流程可呈現為「推、看、決、令」：推送關鍵事實，看見全局，做出決策，再把決策變成任務並確認執行。這是一套產品開發規範，不是讓 AI 代替 CEO 經營公司的操作腳本。單一 Codex 就能完成開發；第二個 AI 只能作為日後可選的審查或複核角色，不得成為前置依賴。

## 需求釐清閘門：必須先問開發者

每次收到新的工作台／駕駛艙開發需求，先進入「需求釐清」階段，直接詢問提出需求的開發者或產品負責人：他想做什麼樣的 CEO／老闆工作台。不要先生成畫面、卡片、資料表、API、元件、專案骨架或程式碼。

四個問題必須由開發者回答，不可由 AI 自行假設：

1. **誰在用？**「這個工作台要給誰用？是學校、職場、創業還是創作？實際使用角色是誰？誰輸入資料、誰查看結果、誰確認發布或通知？」
2. **每天反覆處理什麼？**「每天反覆處理的是課程項目、工作項目、專案項目、選題，還是其他工作單位？一個項目需要哪些基本資料？」
3. **事情怎麼流程運作？**「從紀錄／靈感開始，如何安排、寫成腳本／任務、設定期限，如何發布或通知，發布後如何記錄數據，什麼條件算完成？」
4. **最後看到什麼？**「最後要看的是進度、風險、成效、阻塞、待決事項、復盤，還是其他結果？哪些結果會觸發下一個動作？」

互動規則：

- 優先一次問一個最關鍵的問題；答案模糊時再追問，不用技術問題取代產品問題。
- 可提供「學校／職場／創業／創作」與「課程／工作／專案／選題」作為回答選項，但不得替開發者選定。
- 四項未回答完整前，不開始 UI 設計、技術選型、資料庫設計或程式修改。
- 四項回答後，先輸出一份「已確認產品 brief」，列出使用者、反覆工作單位、流程階段、角色責任、最終結果、第一版範圍與待確認事項。
- 只有開發者確認 brief 後，才進入設計與開發。若仍有矛盾，回到提問階段，不用通用 dashboard 先填空。

確認後，才把四件事映射到頁面、資料模型、API、狀態機、通知、排程、報表與驗收案例。這道閘門的目的，是讓系統真的貼近使用者預期，而不是產出幾張漂亮卡片。

## 產品邊界

- 第一階段只做瀏覽器 Web 系統，先在本機／公司內網驗證。
- 可支援學校、職場、創業與創作等情境；第一版需先選定一個主要情境與一種反覆工作對象，再設計資料模型。CEO／老闆情境預設使用 10–100 人中小企業的部門、客戶、專案、行銷、收款與任務資料。
- 第一版為獨立系統，由工作對象的負責人人工維護資料；不先串接 Email、CRM、聊天、廣告或財務平台。
- 預留未來外部工具 adapter（介接層），但不得為了整合而把第一版的核心流程複雜化。
- Web 版完成功能、權限、資料正確性與驗收，並具備可長期訪問的網址或穩定內網入口後，才開發手機 App。手機版必須重用同一套後端 API、資料模型、權限與商業規則，不得複製一套獨立商業邏輯。
- 預設介面與 AI 文字使用繁體中文，先講結論，清楚區分事實、推論、建議與待確認。

## 開發前工作

在任何程式修改前：

1. 檢查目前工作區、既有啟動方式、資料庫設定、測試與部署文件。
2. 若存在 `開發日誌.md`、`全局複利的採坑日志.md`、`工作區的命名與開發規範.md`，先讀取；不存在時標示缺少，不要自行補建。
3. 先完成「生成前四件事」；CEO 情境再確認公司目標、部門、角色、資料負責人、關鍵指標、資料更新頻率與 CEO 的決策權限。
4. 先產出可驗收的產品 brief、領域詞彙、資料來源清單、角色權限表、流程狀態圖與第一版 acceptance checklist，再開始建立系統。
5. 修改前向使用者說明預計修改的檔案與風險；保留既有未相關變更，不重設、覆蓋或刪除使用者資料。

如果工作區是空白的，建立最小可運作的 Web 專案，至少具備：前端、後端 API、關聯式資料庫、登入、角色權限、資料驗證、異動紀錄、測試與本機／內網啟動說明。技術選擇可依環境決定，但要記錄選擇理由與替代方案，不要把特定框架當成產品需求。

## 建議的系統分層

保持以下責任分離，讓未來手機 App 與外部工具接入時能重用核心：

- **Domain**：公司、部門、使用者、指標、訊號、簡報事項、決策、任務、執行回報與通知狀態。
- **Workflow**：靈感／紀錄、腳本、工作項目、發布／通知事件、數據紀錄與復盤；每個反覆工作對象都必須能追溯完整生命週期。
- **Application/API**：資料提交、查詢、簡報產生、決策操作、任務拆解、執行掃描與權限檢查。
- **Presentation**：CEO 總覽、每日簡報、決策佇列、任務與負責人工作頁面；不要把商業規則只放在前端。
- **AI advisor**：只接收已授權且有來源的結構化資料，輸出結構化建議；AI 不直接寫入正式決策，也不直接發送通知。
- **Adapters**：未來串接外部工具的介面；第一版可只有明確的空介面或 mock，不實作外部同步。

AI unavailable 時，核心的狀態、規則型異常、資料查詢與任務流程仍須可運作。可先用可測試的規則引擎產生簡報與候選建議，再把模型能力放在可替換的 advisor 介面後方。

## 通用工作流程

除非生成前四件事明確選擇不同流程，第一版採用以下可追蹤生命週期：

1. **靈感／紀錄**：收進想法、需求、觀察、課程項目、工作項目、專案項目或選題，保留來源、建立者與時間。
2. **腳本／任務**：把可執行內容寫成目的、步驟、負責人、期限、交付物與驗收條件；必要時拆成多個任務。
3. **發布／通知**：設定發布或通知種類、對象、時間、內容與確認人；高風險或對外動作不得無確認自動執行。
4. **數據**：發布／通知後持續記錄實際結果、回應、進度、投入、轉換或其他與情境相關的指標，包含來源與觀測時間。
5. **復盤**：比較目標與實際結果，整理進度、風險、阻塞、有效做法、失敗原因與下一步，並能回連原始靈感、腳本與數據。

頁面設計要呈現「下一步怎麼走」與「目前卡在哪裡」，而不是只顯示各階段數量。任一工作項目都要能從結果追溯到腳本、從腳本追溯到靈感／紀錄。

## 四動作最小閉環

### 1. 推：每日 CEO 簡報與主動提醒

每日簡報至少顯示：

- 今日最重要事項
- 客戶或業務跟進異常
- 專案交付與延期風險
- 行銷／投放異常
- 逾期任務與阻塞
- 等待 CEO 決定的事項

每個 `BriefItem` 必須提供：優先級、目前狀態、建議行動、資料時間、資料來源、負責人、判斷理由與可追溯的證據。沒有足夠資料時顯示「待確認」，不可用推測補齊。

簡報應排序「對營收、客戶、交付、現金或關鍵目標的影響」與「需要介入的時效」，不要按照資料筆數或部門順序堆疊。

### 2. 看：經營總覽

建立單一 CEO 入口，至少涵蓋：

- 客戶與業務：線索、成交、重要客戶、跟進狀態
- 專案與交付：里程碑、交付進度、延期風險
- 行銷與投放：投入、產出、異常變化、待複查項目
- 收款與現金：應收、已收、逾期、現金相關手動紀錄
- 部門任務：進度、逾期、阻塞、負責人與需要升級的項目

每張卡片同時呈現目前值、目標或基準、趨勢、最後更新時間、資料負責人與異常原因。優先採用能提前反映結果的領先指標，不建立只展示結果的數字牆。

### 3. 決：決策佇列

每筆 `Decision` 至少包含：

- 問題或情境
- 已知事實與證據連結
- 影響程度與受影響範圍
- 可選方案
- AI 建議與理由
- CEO 動作：同意、修改、否決、延後
- 決策人、決策時間、異動紀錄與後續任務

AI 只能提出建議。只有具備 CEO 明確操作的決策，才可進入正式決策狀態。修改、否決與延後也要留下原因或備註欄位，避免決策脈絡消失。

### 4. 令：決策轉任務並確認執行

CEO 確認決策後，系統可自動建立任務草稿或正式內部任務。每個 `Task` 至少包含：

- 任務來源決策
- 負責人與必要協作者
- 完成期限
- 要交付的結果
- 驗收條件
- 執行狀態、阻塞原因與最後更新時間

第一版採「自動拆任務，通知前再確認」：系統可以先建立任務，但正式通知相關人員前必須經 CEO 確認。不得自動對外承諾、發信、付款、刪除資料或執行其他高風險操作。

下班後或每日指定時間產生 `ExecutionCheck`，告訴 CEO：誰已收到、誰已開始、誰未開始、誰卡住、哪些任務逾期，以及哪裡需要 CEO 介入。掃描結果是工作執行訊號，不是員工人格或態度評分。

## 最小資料契約

實作時讓前後端、規則引擎與 AI advisor 共用同一套明確型別。欄位名稱可依技術棧調整，但不能省略證據、來源、時間與責任歸屬。

```ts
type EvidenceKind = "fact" | "inference" | "recommendation" | "unknown";
type Priority = "low" | "medium" | "high" | "critical";
type UsageContext = "school" | "workplace" | "entrepreneurship" | "creative";
type WorkObjectType = "course" | "work" | "project" | "topic" | "custom";

type Evidence = {
  kind: EvidenceKind;
  source: string;
  observedAt: string;
  summary: string;
  recordId?: string;
};

type WorkspaceProfile = {
  id: string;
  usageContext: UsageContext;
  audience: string;
  repeatedObjectType: WorkObjectType;
  repeatedObjectLabel: string;
  desiredOutcome: "progress" | "risk" | "performance" | "review" | "custom";
  ownerId: string;
};

type WorkItem = {
  id: string;
  profileId: string;
  title: string;
  objectType: WorkObjectType;
  stage: "inspiration" | "script" | "scheduled" | "published_or_notified" | "measuring" | "reviewed";
  sourceNote?: string;
  ownerId: string;
  dueAt?: string;
  deliverable?: string;
  acceptanceCriteria?: string;
  evidence: Evidence[];
  createdAt: string;
  updatedAt: string;
};

type DeliveryEvent = {
  id: string;
  workItemId: string;
  kind: "publish" | "notify";
  audience?: string;
  content: string;
  scheduledAt: string;
  approvedBy?: string;
  executedAt?: string;
  status: "draft" | "pending_approval" | "approved" | "sent" | "failed" | "cancelled";
};

type Measurement = {
  id: string;
  workItemId: string;
  metric: string;
  value: string;
  source: string;
  observedAt: string;
  recordedBy: string;
};

type Review = {
  id: string;
  workItemId: string;
  progress: string;
  risks: string[];
  blockers: string[];
  result: string;
  learnings: string[];
  nextAction?: string;
  reviewedBy: string;
  reviewedAt: string;
};

type Signal = {
  id: string;
  category: "customer" | "sales" | "project" | "marketing" | "cash" | "task";
  title: string;
  severity: Priority;
  status: "open" | "acknowledged" | "resolved" | "dismissed";
  ownerId?: string;
  evidence: Evidence[];
  reason: string;
  createdAt: string;
  updatedAt: string;
};

type BriefItem = {
  id: string;
  title: string;
  priority: Priority;
  status: "new" | "read" | "snoozed" | "converted" | "closed";
  suggestedAction?: string;
  signalId?: string;
  evidence: Evidence[];
  ownerId?: string;
  generatedAt: string;
};

type Decision = {
  id: string;
  title: string;
  situation: string;
  facts: Evidence[];
  impact: string;
  options: { label: string; consequence: string }[];
  recommendation?: string;
  status: "pending" | "approved" | "modified" | "rejected" | "deferred";
  decidedBy?: string;
  decidedAt?: string;
  decisionNote?: string;
  auditLog: string[];
};

type Task = {
  id: string;
  decisionId?: string;
  title: string;
  ownerId: string;
  dueAt: string;
  deliverable: string;
  acceptanceCriteria: string;
  status: "draft" | "assigned" | "acknowledged" | "in_progress" | "blocked" | "completed" | "overdue";
  blocker?: string;
  notificationStatus: "not_required" | "pending_approval" | "approved" | "sent" | "failed";
  updatedAt: string;
};

type ExecutionCheck = {
  id: string;
  taskId: string;
  checkedAt: string;
  received: boolean;
  started: boolean;
  blocked: boolean;
  blocker?: string;
  escalation: "none" | "watch" | "needs_ceo";
};
```

資料庫實作要保留建立者、更新者、建立時間、更新時間與異動紀錄。使用軟刪除或狀態封存保存經營脈絡；不要為了清理畫面而破壞正式紀錄。

## 角色、權限與資料責任

至少支援以下角色，實際名稱可依產品語言調整：

- **CEO**：查看全公司、建立／確認決策、確認通知、查看執行回報。
- **主管**：查看所屬範圍、提交指標與異常、提出決策建議、管理所屬任務。
- **部門負責人**：更新自己負責的業務資料、提交證據、回報阻塞。
- **任務執行者**：查看被指派任務、確認收到、更新開始／完成／阻塞狀態。

採最小權限：財務、薪資或敏感人事資料不可因為是 CEO 總覽而對所有角色公開。員工狀態只使用任務、交付與阻塞等可驗證訊號；不得由 AI 推論人格、忠誠度、情緒、偷懶或「工作態度」。

## AI 輸出規則

- 先引用來源，再給推論，最後才給建議。
- 明確標記 `fact`、`inference`、`recommendation`、`unknown`。
- 每個建議要能回答「為什麼現在要處理」與「建議誰做什麼」。
- 沒有資料、資料過期、資料互相矛盾時，標示待確認並列出缺口。
- 不把模型語氣或信心當成事實可信度；可信度必須來自資料品質與來源。
- 不讓 AI 直接改寫正式指標、正式決策、任務負責人或外部訊息；這些操作需經適當角色確認並留下紀錄。

## 驗收與測試

完成後至少驗證以下情境：

1. 部門負責人可新增、修改、提交自己的資料，且不能越權修改其他部門資料。
2. 開發者已回答四項需求問題，並確認產品 brief；未確認前沒有產生產品程式碼或 UI。
3. 使用者可收進靈感／紀錄，轉成腳本／任務，設定負責人、期限、交付物與驗收條件。
4. 工作項目能依序經過靈感、腳本、安排、發布／通知、數據與復盤，且每一階段都有狀態與責任人。
5. CEO 能在單一入口看到重要異常、待決事項、任務卡點與資料最後更新時間；其他情境也要能看到其已定義的結果。
6. 每個簡報事項、異常、腳本、數據與 AI 建議都能回溯到來源、時間、負責人與證據。
7. 缺資料或資料過期時顯示待確認，不產生看似確定的結論。
8. CEO 同意或修改決策後，系統能正確拆出負責人、期限、交付物與驗收條件。
9. 未經通知確認不得正式發送；通知失敗要可見、可重試且不可假報成功。
10. 發布／通知後可以持續新增數據，並由復盤頁產出進度、風險、阻塞、結果與下一步。
11. 下班掃描能辨識已收到、已開始、未開始、逾期、阻塞與需要 CEO 介入的任務。
12. 角色權限、決策操作、任務異動與通知確認都有可追蹤的 audit log。
13. 規則引擎與 AI advisor 失效時，基本資料查詢、狀態流程與人工操作仍可運作。
14. Web 版在桌面與窄螢幕可用，並可部署到穩定可訪問的網址或內網入口；只有 Web 版完成上述驗收後，才開始規劃手機 App。

驗證方式依技術棧執行格式檢查、單元測試、API／整合測試、權限測試、建置與實際瀏覽器操作。測試結果要區分「本機驗證」「內網驗證」「正式部署驗證」；未完成的項目標示為待確認，不得宣稱已完成。

## 交付要求

每次開發工作完成時，回報：

- 改了什麼：功能、資料模型、API、頁面與權限變更。
- 怎麼確認：執行過的測試、建置、瀏覽器流程與結果。
- 尚未完成：資料整合、部署、真實資料或外部通知等仍待確認事項。
- 下一步：只列一個最重要的後續工作。

不要在第一版加入未經確認的外部整合、背景自動排程、正式環境寫入、對外發布或高風險自動化。發布／通知排程若要實作，先在本機／內網用可觀測、可取消的流程驗證。先讓使用者看見可信事實，做出明確決策，再安全地把腳本與命令推進執行。
