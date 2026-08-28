(() => {
  const promptSets = {
    'index.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始建立 CEO 駕駛艙</em>',
      intro: '先釐清公司要看見什麼，再開始設計與開發',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '我要建立一個可長期使用的 CEO／老闆工作台，請先用 /grill-me 一次問一個問題，確認誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n再用 /pm-workbench-planner 整理產品 brief，包含目標用戶、核心場景、工作單位、角色責任、資料來源、權限、頁面範圍與驗收條件\n請依照 /ceo-workbench-builder 的規範，把靈感／紀錄 → 腳本／任務 → 發布／通知 → 數據 → 復盤，對應到推、看、決、令的工作流程\n四個問題與 brief 未確認前，不要生成畫面、程式碼或正式資料，缺少資料請標示待確認'
    },
    'pipeline.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始開發管線</em>',
      intro: '先啟用規劃、需求釐清與設計檢查能力',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '請依照 PM Skill、設計源文件、MCP、Agent 與開發落地的順序檢查這個專案\n先列出目標用戶、核心場景、頁面結構、大圖比例、卡片層級、顏色變量、字體層級與組件狀態\n再列出設計交接資料、MCP 讀寫權限、Agent 任務、依賴、驗證方式與尚未確認的風險\n缺少資料請標示待確認，未經確認不要修改程式'
    },
    'install.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始使用 CEO 駕駛艙</em>',
      intro: '確認 Skill 已安裝，再用正確指令啟用',
      commands: '/ceo-workbench-builder',
      prompt: '你是 Codex，請先檢查是否能使用 ceo-workbench-builder\n如果尚未安裝，請從 GitHub Repository https://github.com/kagenhsu/ceo-workbench-builder 說明安裝位置與缺少的步驟，不要修改其他 Skill\n確認可用後請啟用 /ceo-workbench-builder，先問我四個問題：誰在用、每天處理什麼、流程怎麼運作、最後看到什麼\n回答完成後整理產品簡報，等我確認後才進入設計與開發\n缺少資料請標示待確認，不要自行猜測或直接產生畫面'
    },
    'questions.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>先把四個問題問清楚</em>',
      intro: '先釐清使用者、工作單位、流程與完成結果',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，先不要生成畫面、卡片、API 或程式碼\n請用 /grill-me 一次問一個問題，依序確認：誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n每個問題都要追問實際角色、工作單位、輸入資料、負責人、期限、狀態、完成條件與資料來源，答案不完整時標示待確認，不要自行補猜\n四個問題回答完成後，請用 /pm-workbench-planner 整理產品簡報，包含目標用戶、核心場景、工作流程、角色責任、資料來源、權限、頁面範圍、驗收條件與第一版不做的事情\n請將事實、推論、建議與待確認分開，先讓我確認產品簡報與範圍，確認前不要進入設計、MCP、Agent 規劃或開發'
    },
    'skill-planning.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>規劃 AI 動作與權限</em>',
      intro: '先定義模型、工具、資料、輸出與確認流程',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner',
      prompt: '請啟用 /ceo-workbench-builder 與 /pm-workbench-planner，規劃一套給公司老闆或一人公司的 AI Skill\n先確認使用者目前使用的是訂閱人工交接、平台內建連接、API 自動呼叫或本機開發工具\n再列出可使用的模型與工具，例如 GPT、Gemini、Claude、MiniMax、Codex、Claude Code、Copilot、WorkBuddy AI 或其他 Agent，並標示主要用途、替代方案與待確認的費用或權限\n為每個 AI 動作定義觸發條件、輸入資料、資料來源、輸出格式、可讀／可寫範圍、確認人、錯誤回復、取消方式與 audit log\n先從查詢、摘要、草稿三種低風險動作開始；寫入、通知、發布、付款、刪除與對外承諾必須設為確認後執行\n請將事實、推論、建議與待確認分開，沒有確認前不要修改程式、建立正式資料或連接正式服務'
    },
    'ai-tools.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>選擇 AI 介入方式</em>',
      intro: '先分清楚模型、工具、訂閱與系統連接，再設定安全動作',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner',
      prompt: '請啟用 /ceo-workbench-builder 與 /pm-workbench-planner，協助我把 AI 接入已開發的 CEO 駕駛艙\n在安裝或啟用前，先檢查這台電腦是否適合當作 24 小時運作的 CEO 控制台主機：作業系統與版本、CPU 核心數、記憶體、SSD 可用空間、網路連線、散熱、備份與 UPS 狀況。以 4 核心以上、16GB RAM、512GB SSD（建議 1TB）作為參考；Windows 或 Mac 都可以，Mac mini M4 可作為實例。請把每項結果標示為符合、不足或待確認，並說明不足會影響什麼。不要把日常筆電當主要長期主機，也不要把 NAS 當成主要運行主機。\n只有在我看過檢查結果並明確確認後，才安裝或啟用 Skill；未確認前只能讀取環境與提出建議，不得下載、覆蓋、修改或啟動正式服務。\n先把 GPT、Gemini、Claude、MiniMax 視為模型，把 Codex、Claude Code、Copilot、WorkBuddy AI 視為可協助開發或操作的工具；Windows 或 Mac 電腦只視為運行環境，不要當成模型\n確認網站開始開發後，準備一台專門長時間運作個人控制台或 CEO 駕駛艙的 Windows 或 Mac 電腦；盡量不要使用日常筆電存放與 24 小時運作，也不要把 NAS 當成主要運行主機，實際規格、備份與遠端存取需求請標示待確認\n請確認我目前是只有 ChatGPT、Gemini、Claude 等訂閱，還是有平台連接、API、MCP 或本機開發工具\n如果只有訂閱，請設計可複製資料包、提示詞、人工確認與回填結果的流程；如果要自動呼叫，請另外列出 API 金鑰、費用、權限、逾時、錯誤回復與 audit log\n為查詢、摘要、草稿、寫入、通知、發布、付款與刪除分別定義可讀／可寫範圍與確認人，正式動作一律先產生草稿並等待確認\n請輸出模型與工具對照表、專用電腦配置、連接方式、設定步驟、風險與驗收案例；沒有確認前不要連接正式服務或執行正式動作'
    },
    'prompts.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>使用完整提示詞流程</em>',
      intro: '先啟動 Skill，再選擇目前要推進的階段',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請先確認目前要推進的階段是：收進靈感、問清楚四件事、整理 PM 簡報、建立設計交接、規劃 MCP 與 Agent、開發落地、完成驗收或持續優化\n請讀取目前專案與既有文件，選擇本頁對應階段的提示詞執行；一次只推進一個階段，不要跳過產品 brief、設計交接、權限或驗收\n每個階段都要回報：已知事實、使用的資料來源、推論、待確認事項、預計產出與下一步\n如果涉及修改程式、建立正式資料、連接 API、MCP 或外部服務，先列出檔案、權限、風險、費用與回復方式，等負責人確認後才執行\nAI 只能整理資料、提出建議與產生草稿；正式寫入、通知、發布、付款、刪除與對外承諾必須經使用者或授權負責人確認'
    },
    'details.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>設計 CEO 四個操作區</em>',
      intro: '把推、看、決、令轉成可操作的 CEO 介面',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /emil-design-eng，檢查 CEO／老闆使用工作台時的推、看、決、令四個操作區\n請分別定義：推送今日簡報與風險提醒、查看全局進度與目標差距、根據事實與方案做決策、把決策拆成任務並追蹤執行回報\n每個操作區都要列出使用者要看的資料、資料來源、更新時間、負責人、可執行動作、完成條件與下一步，不能只做數字卡片\n請檢查 CEO 是否能在一頁內先看到最重要的事，再進入全局、決策與任務；AI 只能整理事實與提出建議，正式決策與通知必須由 CEO 確認\n請用 /emil-design-eng 檢查四個操作區的資訊層級、狀態、可讀性、空白狀態、錯誤狀態、逾期狀態與手機適配\n請將事實、推論、建議與待確認分開，先提出介面修正方案，等我確認後再修改程式或建立正式資料'
    },
    'use.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>照流程開始工作</em>',
      intro: '先啟用規範，再從需求釐清走到 Web 驗收',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，協助我把想法推進成可長期使用的工作台或駕駛艙\n請先用 /grill-me 一次問一個問題，確認誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n再用 /pm-workbench-planner 整理產品簡報，包含目標用戶、核心場景、工作對象、角色責任、頁面結構、資料來源、權限、流程狀態與驗收條件\n請依序執行：需求釐清 → 產品簡報 → 可編輯設計稿 → MCP 與 Agent 規劃 → Web 開發 → 實際驗收 → 持續優化\n先完成 Web 與穩定網址，再規劃手機 App；每一階段都要列出事實、推論、建議與待確認事項，缺少資料不得猜測，不要跳過 brief 或直接產生畫面\n未經我確認產品簡報與範圍，不要修改程式、建立正式資料或對外發布'
    },
    'safety.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>守住工作台邊界</em>',
      intro: '讓 AI 提供建議，但由負責人確認正式動作',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder 與 /emil-design-eng，檢查這個工作台或駕駛艙的安全邊界\n所有內容請分成事實、推論、建議與待確認，先引用資料來源、觀測時間、負責人與證據，再提出建議\n請逐項檢查 AI 建議、正式資料、決策、任務、通知、發布、外部承諾、付款、刪除與其他高風險操作是否有清楚的權限、確認人、審計紀錄、取消方式與失敗回復\nAI 只能提供建議，不能代替 CEO 或授權負責人做正式決策，也不能自行修改正式資料、發送通知、對外發布或執行高風險操作\n請輸出已通過、未通過、待確認三種狀態，附上風險、修正建議與驗收步驟；缺少資料不得猜測，未經我確認不要修改程式或執行正式動作'
    },
    'templates.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>套用模板與案例</em>',
      intro: '先釐清工作對象，再選擇最接近的流程模板',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '我要建立一套 CEO 駕駛艙系統，請先用 /grill-me 一次問一個問題，確認目標用戶、每天反覆處理的工作、從紀錄到完成的流程，以及最後要看到的進度、風險或復盤\n再用 /pm-workbench-planner 整理產品 brief、資料欄位、角色權限、狀態與驗收條件\n請用本頁三個角色模板設計同一套系統的三種工作台介面：CEO／老闆看全局、判斷風險、確認決策；主管／負責人補資料、拆任務、安排期限；執行者／員工收通知、做任務、回報結果\n三個角色共用同一套資料模型、流程、權限與驗收規則，但首頁資訊層級、可做動作與回報方式必須不同，請用 /emil-design-eng 檢查桌面與手機介面、空白、逾期、阻塞與無權限狀態\n請從本頁三個角色案例選出最接近的模板，列出可沿用與必須改寫的部分，缺少資料請標示待確認，不要直接產生不適用的畫面或程式'
    },
    'definition.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>完成驗收工作台</em>',
      intro: '把流程、資料、任務與結果逐項驗收',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請依照完成驗收條件檢查這個工作台或駕駛艙\n逐項確認資料可追溯、流程可執行、任務可驗收、結果可復盤、權限有邊界與失敗可恢復\n請用已通過、未通過、待確認三種狀態回報，附上證據來源、影響、修正建議與驗證案例\n驗收完成後提出下一輪優化清單，未經確認不要修改程式或宣告正式完成'
    },
    'optimization.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>持續優化工作台</em>',
      intro: '把每次使用留下的證據帶回下一輪改善',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請同時使用 /ceo-workbench-builder 與 /emil-design-eng 協同檢查這個工作台最近的使用紀錄、錯誤、逾期、卡點、回饋與實際結果\n先分開整理事實、影響、推論、建議與待確認事項\n由 /ceo-workbench-builder 檢查流程、資料、權限、狀態、可追溯性與驗收條件，再由 /emil-design-eng 檢查資訊層級、操作步驟、可讀性、響應式與互動細節\n整合兩個 Skill 的結果，列出改善優先級、改動範圍、風險與驗收方式\n請先提出一份共同優化方案，等我確認後再修改，完成後用真實案例重新驗證並留下學習紀錄'
    },
    'solo-ceo.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>建立一人公司駕駛艙</em>',
      intro: '讓同一個人完成判斷、執行、回收與復盤',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '我要建立一個一人公司的 CEO 駕駛艙，請先用 grill-me 一次問一個問題，確認我每天反覆處理的工作、從靈感到完成的流程，以及最後要看到的進度、風險或復盤\n再用 pm-workbench-planner 整理最小產品簡報、資料欄位、工作狀態、提醒與驗收條件\n請把介面設計成一個人可以快速判斷、安排、執行、回收數據與復盤，不要套用多人公司的主管分派與員工管理介面\n請用 /emil-design-eng 檢查資訊層級、操作步驟、空白狀態與手機使用情境\n缺少資料請標示待確認，未經確認不要產生畫面或修改程式'
    },
    'workflow.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>建立可追蹤工作流程</em>',
      intro: '讓每個工作對象從紀錄走到結果，再回到下一輪復盤',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，檢查這個工作台的完整工作流程\n請依序整理靈感／紀錄、腳本／任務、安排期限、發布／通知、數據記錄與復盤六個階段，為每一階段列出輸入資料、負責人、狀態、完成條件、資料來源、更新時間與下一步\n請確認每個工作對象都能從結果追溯到數據、從數據追溯到發布、從發布追溯到任務、從任務追溯到原始紀錄\n請找出缺少的欄位、可能卡點、逾期條件與需要 CEO 決定的節點，缺少資料標示待確認，不要先生成不適用的畫面或程式'
    },
    'roles.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>設計三種工作台角色</em>',
      intro: '共用同一套資料，但讓 CEO、主管與執行者看到不同重點',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /emil-design-eng，為同一套工作台設計 CEO／老闆、主管／負責人、執行者／員工三種工作台介面\n請分別定義每個角色要看到的資訊、可以做的動作、需要提交的資料、可以查看的範圍、提醒方式與完成條件：CEO 聚焦全局、風險、決策與執行回報；主管聚焦資料、任務拆解、負責人與期限；執行者聚焦自己的任務、交付物、驗收條件與阻塞回報\n三個角色共用同一套資料模型與流程，但不要共用同一個首頁布局，請檢查權限、空白、逾期、阻塞與無權限狀態\n請先提出資訊層級與介面差異的設計方案，缺少資料標示待確認，未經確認不要修改程式'
    },
    'references.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>把靈感轉成設計決策</em>',
      intro: '研究互動、版面、元件與品牌，不直接複製別人的畫面',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder 與 /emil-design-eng，依照本頁的 Cuelume、Paper Shaders、Deck Gallery、21st、Brand Archive 研究來源，檢查這個產品 brief 最適合參考哪些互動、版面、元件、色彩與品牌原則\n每次最多選一至兩個來源，請分別列出來源、觀察到的原則、授權或技術風險、沒有採用的原因，以及最後要轉成哪些設計 Token、元件、狀態或響應式規則\n請把研究結果套回 CEO 駕駛艙的目標用戶、核心場景與工作流程，不要直接複製網站圖像、文案、品牌識別或不適用的視覺效果\n缺少產品資料或來源資訊請標示待確認，先提出設計決策再等待確認'
    },
    'skill.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>讓 AI 介入已開發系統</em>',
      intro: '讓 AI 讀取允許的資料、提出草稿，再由負責人確認正式動作',
      commands: '/ceo-workbench-builder',
      prompt: '請啟用 /ceo-workbench-builder，檢查已開發系統要如何讓 AI 介入工作流程\n先確認使用者採用訂閱人工交接、平台內建連接、API 自動呼叫或本機開發工具\n再為每個 AI 動作定義觸發條件、輸入資料、資料來源、輸出格式、可讀／可寫範圍、確認人、錯誤回復與 audit log\nAI 可以查詢、整理、分析與產生草稿，但不得直接修改正式資料、發送通知、發布內容、付款、刪除或對外承諾\n如果只有 ChatGPT、Gemini、Claude 或其他訂閱，請產生可複製的資料包與提示詞；如果有 API、MCP 或平台連接，才規劃自動呼叫\n請先提出 AI 介入方案與待確認事項，未經確認不要連接正式服務或執行正式動作'
    },
  }

  const pageName = window.location.pathname.split('/').pop() || 'index.html'
  const developmentNav = [...document.querySelectorAll('.docs-sidebar-nav')].find((nav) => nav.getAttribute('aria-label') === '開發')

  document.querySelectorAll('.docs-sidebar-link[href="./SKILL.md"]').forEach((link) => link.remove())

  if (developmentNav && !developmentNav.querySelector('[href="./solo-ceo.html"]')) {
    const soloLink = document.createElement('a')
    soloLink.className = 'docs-sidebar-link'
    soloLink.href = './solo-ceo.html'
    soloLink.innerHTML = '<span class="nav-icon" aria-hidden="true">◉</span><span>一人 CEO</span>'
    if (pageName === 'solo-ceo.html') soloLink.setAttribute('aria-current', 'page')
    const optimizationLink = developmentNav.querySelector('[href="./optimization.html"]')
    developmentNav.insertBefore(soloLink, optimizationLink || null)
  }

  if (developmentNav && !document.querySelector('[href="./ai-tools.html"]')) {
    const aiToolsLink = document.createElement('a')
    aiToolsLink.className = 'docs-sidebar-link'
    aiToolsLink.href = './ai-tools.html'
    aiToolsLink.innerHTML = '<span class="nav-icon" aria-hidden="true">AI</span><span>AI 工具與訂閱</span>'
    if (pageName === 'ai-tools.html') aiToolsLink.setAttribute('aria-current', 'page')
    developmentNav.appendChild(aiToolsLink)
  }

  const planningNav = [...document.querySelectorAll('.docs-sidebar-nav')].find((nav) => nav.getAttribute('aria-label') === '方法')
  if (planningNav && !document.querySelector('[href="./skill-planning.html"]')) {
    const planningLink = document.createElement('a')
    planningLink.className = 'docs-sidebar-link'
    planningLink.href = './skill-planning.html'
    planningLink.innerHTML = '<span class="nav-icon" aria-hidden="true">⚙</span><span>規劃 Skill 與 AI</span>'
    if (pageName === 'skill-planning.html') planningLink.setAttribute('aria-current', 'page')
    planningNav.appendChild(planningLink)
  }

  const sidebarPlan = [
    {
      label: '先了解',
      links: [
        ['./index.html', '首頁：先看懂'],
        ['./roles.html', '公司老闆與一人公司'],
        ['./solo-ceo.html', '一人公司怎麼用'],
        ['./references.html', '設計靈感與參考']
      ]
    },
    {
      label: '規劃自己的系統',
      links: [
        ['./questions.html', '先回答四個問題'],
        ['./details.html', '工作台要看什麼'],
        ['./workflow.html', '從想法到完成'],
        ['./skill-planning.html', '規劃 Skill 與 AI']
      ]
    },
    {
      label: '做出與改善',
      links: [
        ['./pipeline.html', '怎麼用 AI 開發'],
        ['./templates.html', '直接套用的模板'],
        ['./definition.html', '怎麼確認完成']
      ]
    },
    {
      label: 'AI 介入已開發系統',
      links: [
        ['./skill.html', '先規劃 Skill，再接入 AI'],
        ['./ai-tools.html', 'AI 工具與訂閱怎麼接']
      ]
    },
    {
      label: '開始使用',
      links: [
        ['./install.html', '先準備好工具'],
        ['./use.html', '第一句怎麼開始'],
        ['./prompts.html', '直接試一句話'],
        ['./safety.html', '哪些事情要確認']
      ]
    },
    {
      label: '重複更新自己的系統',
      links: [
        ['./optimization.html', '根據使用持續改善']
      ]
    }
  ]
  const sidebarLinkMap = new Map([...document.querySelectorAll('.docs-sidebar-link')].map((link) => [link.getAttribute('href'), link]))
  const sidebar = document.querySelector('.docs-sidebar')
  const sidebarNavs = [...document.querySelectorAll('.docs-sidebar-nav')]
  while (sidebarNavs.length < sidebarPlan.length && sidebar) {
    const label = document.createElement('p')
    label.className = 'docs-nav-label'
    const nav = document.createElement('nav')
    nav.className = 'docs-sidebar-nav'
    nav.setAttribute('aria-label', '')
    sidebar.append(label, nav)
    sidebarNavs.push(nav)
  }
  let savedSidebarState = {}
  try {
    savedSidebarState = JSON.parse(window.localStorage.getItem('ceo-cockpit-sidebar') || '{}')
  } catch {
    try {
      const savedName = window.name.startsWith('ceo-cockpit-sidebar:') ? window.name.slice('ceo-cockpit-sidebar:'.length) : '{}'
      savedSidebarState = JSON.parse(savedName)
    } catch {
      savedSidebarState = {}
    }
  }

  sidebarNavs.forEach((nav, index) => {
    const section = sidebarPlan[index]
    if (!section) return
    const label = nav.previousElementSibling
    if (label?.classList.contains('docs-nav-label')) label.textContent = section.label
    nav.setAttribute('aria-label', section.label)
    nav.replaceChildren(...section.links.map(([href, text]) => {
      const link = sidebarLinkMap.get(href)
      if (link) link.querySelector('span:last-child').textContent = text
      return link
    }).filter(Boolean))
  })

  sidebarNavs.forEach((nav, index) => {
    const label = nav.previousElementSibling
    if (!label?.classList.contains('docs-nav-label') || nav.dataset.collapsible === 'true') return
    const toggle = document.createElement('button')
    const groupId = `docs-nav-group-${index + 1}`
    toggle.type = 'button'
    toggle.className = 'docs-nav-toggle'
    toggle.setAttribute('aria-expanded', 'true')
    toggle.setAttribute('aria-controls', groupId)
    toggle.innerHTML = `<span>${label.textContent.trim()}</span><span class="docs-nav-chevron" aria-hidden="true">⌄</span>`
    nav.id = groupId
    nav.dataset.collapsible = 'true'
    label.replaceWith(toggle)
    const setExpanded = (expanded) => {
      toggle.setAttribute('aria-expanded', String(expanded))
      nav.hidden = !expanded
    }
    const hasSavedState = Object.prototype.hasOwnProperty.call(savedSidebarState, index)
    const activeGroup = Boolean(nav.querySelector('[aria-current="page"]'))
    setExpanded(hasSavedState ? savedSidebarState[index] === true : activeGroup)
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') !== 'true'
      setExpanded(expanded)
      savedSidebarState[index] = expanded
      try {
        window.localStorage.setItem('ceo-cockpit-sidebar', JSON.stringify(savedSidebarState))
      } catch {
        try {
          window.name = `ceo-cockpit-sidebar:${JSON.stringify(savedSidebarState)}`
        } catch {
          // The current page still works when browser storage is unavailable.
        }
      }
    })
  })

  const promptSet = promptSets[pageName]
  const article = document.querySelector('.docs-article')

  if (article && pageName !== 'index.html' && !article.querySelector('.site-topic-context')) {
    const topicContext = document.createElement('aside')
    topicContext.className = 'site-topic-context'
    topicContext.innerHTML = `
      <div><p class="site-topic-kicker">CEO 駕駛艙 SKILL / AI 開發案例</p><strong>這個網站介紹 Skill，不限定你使用哪一個 AI</strong><p>閱讀順序：先了解 → 規劃自己的系統 → 做出與改善 → AI 介入已開發系統 → 開始使用 → 重複更新自己的系統。</p><p class="site-topic-host"><b>運行環境：</b>Windows 或 Mac 專用電腦／主機；不要用日常筆電或 NAS 當主要運行主機。</p></div>
      <a href="./index.html">回到主題首頁 ↗</a>`
    article.prepend(topicContext)
  }

  if (article && pageName === 'install.html' && !article.querySelector('.server-spec-section')) {
    const serverSpecSection = document.createElement('section')
    serverSpecSection.className = 'docs-article-section server-spec-section'
    serverSpecSection.innerHTML = `
      <div class="server-spec-heading"><div><p class="eyebrow">開始使用 / 24 小時運作</p><h2>準備一台專用電腦<br /><em>當作 CEO 控制台主機</em></h2></div><p>網站開發完成後，不是把它隨便放在 NAS 或日常筆電裡就算完成。準備一台專門長時間運作的 Windows 或 Mac 電腦，讓控制台在你需要時一直能使用。</p></div>
      <div class="server-spec-grid"><article><b>基本配置</b><strong>4 核心以上・16GB RAM</strong><span>最低可從 8GB 開始；若同時運作資料庫、網站與 AI 服務，建議 16GB 以上。</span></article><article><b>儲存空間</b><strong>512GB SSD，建議 1TB</strong><span>系統與資料放 SSD；重要資料另做備份，不把單一硬碟當成唯一保存位置。</span></article><article><b>網路與電力</b><strong>有線網路・UPS</strong><span>盡量使用穩定有線網路，搭配不斷電設備與自動重開機，降低斷電或斷線影響。</span></article><article><b>使用界線</b><strong>不要用日常筆電或 NAS</strong><span>筆電留給日常工作；NAS 可作檔案儲存或備份，但不當成 CEO 控制台主要運行主機。</span></article></div>
      <div class="resource-note"><b>規格仍可依需求調整</b><span>Windows 或 Mac 都可以；如果只運作簡單網站，配置可以較低。若要同時運作資料庫、多人使用、API 或本機 AI，需再提高記憶體、儲存與散熱，正式規格待確認。</span></div>`
    serverSpecSection.insertAdjacentHTML('beforeend', '<div class="server-recommendations"><p class="eyebrow">推薦方向</p><div class="server-recommendation-grid"><article><b>MAC 選項</b><strong>Mac mini M4</strong><span>你目前使用的類型，可作為專用 CEO 控制台主機；建議 16GB／512GB 起步，長期資料另做備份。</span></article><article><b>WINDOWS 選項</b><strong>Windows mini PC</strong><span>選擇 16GB／512GB SSD 起步、可有線連網與長時間運作的機型；品牌與型號依預算待確認。</span></article><article><b>較高負載</b><strong>32GB／1TB 以上</strong><span>若要同時跑資料庫、多人使用、API 或本機 AI，再考慮增加記憶體、SSD、散熱與 UPS。</span></article></div></div>')
    const hero = article.querySelector('.docs-article-hero')
    if (hero) hero.after(serverSpecSection)
    else article.prepend(serverSpecSection)
  }

  if (pageName === 'install.html') {
    const installImage = article?.querySelector('.install-figure img')
    if (installImage) {
      installImage.src = './assets/install-explainer-v3.png'
      installImage.alt = '安裝與啟用 CEO 控制台說明圖：準備 Windows 或 Mac 專用電腦、下載 Clone、放入 skills、啟用 Skill、24 小時運作、確認 brief'
    }
    const installDetails = article?.querySelector('.install-details')
    if (installDetails) {
      installDetails.innerHTML = `
        <div class="install-detail-row"><b>01</b><strong>先檢查主機規格</strong><p>先讓 AI 檢查作業系統、CPU、記憶體、SSD、網路、散熱、備份與 UPS，判斷這台 Windows 或 Mac 是否適合 24 小時運作；結果由你確認後，才進入安裝。</p><div class="guide-flow"><span>檢查</span><i>→</i><span>判斷</span><i>→</i><span>確認</span></div></div>
        <div class="install-detail-row"><b>02</b><strong>下載／Clone 專案</strong><p>從 GitHub 取得 CEO 駕駛艙 Skill 專案，確認來源與版本。</p></div>
        <div class="install-detail-row"><b>03</b><strong>放入 skills 目錄</strong><p>把 Skill 資料夾放入 AI 工具能讀取的 skills 目錄，不要覆蓋其他 Skill。</p><div class="guide-path"><span>Codex</span><code>%USERPROFILE%\\.codex\\skills\\ceo-workbench-builder</code></div><div class="guide-path"><span>Claude Code</span><code>專案\\.claude\\skills\\ceo-workbench-builder</code></div></div>
        <div class="install-detail-row"><b>04</b><strong>啟用 Skill</strong><p>在新對話或新專案中啟用 <code>/ceo-workbench-builder</code>，先讀取現有文件與目前環境。</p></div>
        <div class="install-detail-row"><b>05</b><strong>設定 24 小時運作</strong><p>確認有穩定網路、散熱、備份與 UPS；讓專用電腦可以長時間運作控制台。</p></div>
        <div class="install-detail-row"><b>06</b><strong>回答四問並確認 brief</strong><p>回答誰在用、處理什麼、流程怎麼跑、最後看什麼；確認 brief 後才進入正式開發。</p><div class="guide-flow"><span>四問</span><i>→</i><span>Brief</span><i>→</i><span>開發</span></div></div>`
    }
  }

  if (promptSet && article && pageName !== 'index.html') {
    if (pageName === 'install.html') article.querySelector('.prompt-pair')?.closest('.docs-article-section')?.remove()
    const section = document.createElement('section')
    section.className = 'docs-article-section developer-prompt-section'
    const activationPrompt = `請先啟用以下 Skill，確認可以使用後再執行詳細提示詞：\n${promptSet.commands}\n\n請先讀取目前專案與既有文件，回報已知事實、待確認事項與預計產出；未經負責人確認，不要修改程式、建立正式資料、連接正式服務或對外發布。`
    const installHostCheck = pageName === 'install.html'
      ? '\n\n【安裝前主機檢查】\n請先檢查這台電腦是否適合當作 24 小時運作的 CEO 控制台主機：作業系統與版本、CPU 核心數、記憶體、SSD 可用空間、網路連線、散熱、備份與 UPS。以 4 核心以上、16GB RAM、512GB SSD（建議 1TB）作為參考，Windows 或 Mac 都可以，Mac mini M4 可作為實例。每項請標示符合、不足或待確認，並說明不足的影響。先使用雲端 AI 訂閱或 API，不需要十幾萬、二十幾萬的本地模型主機。檢查結果要先交給我確認；確認前不得下載、安裝、覆蓋、修改或啟動正式服務。'
      : ''
    const installHostPhaseRule = pageName === 'install.html'
      ? '\n\n階段規則：如果目前只是用筆電規劃、設計或開發自己的系統，可以先跳過 24 小時主機檢查；但在正式使用、長時間運作或交給他人使用前，主機檢查是強制步驟，必須確認專用 Windows 或 Mac 主機符合條件後才能啟動。'
      : ''
    const completePrompt = `【啟用 Skill】\n${activationPrompt}\n\n【詳細提示詞】${installHostCheck}${installHostPhaseRule}\n${promptSet.prompt}`
    section.dataset.combinedPrompt = completePrompt
    section.innerHTML = `
      <p class="eyebrow">${promptSet.eyebrow}</p>
      <h2>${promptSet.title}</h2>
      <article class="developer-prompt-unified">
        <div class="developer-prompt-single"><header><div><strong>完整提示詞</strong><span>啟用 Skill＋詳細工作要求</span></div><button class="prompt-copy" type="button" data-copy-combined>複製完整提示詞</button></header><p class="developer-prompt-single-intro">${promptSet.intro} 以下內容已經合在同一份提示詞裡，可直接整段貼給 AI。</p><pre><code>${completePrompt}</code></pre></div>
      </article>
      <div class="developer-prompt-note"><span>使用時先讀取現有文件，再讓負責人確認範圍與下一步</span></div>`
    article.appendChild(section)
  }

  document.querySelectorAll('[data-copy-combined]').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.closest('.developer-prompt-section')?.dataset.combinedPrompt || ''
      const original = button.textContent
      button.textContent = '已複製'
      window.setTimeout(() => { button.textContent = original }, 1400)
      try {
        await navigator.clipboard.writeText(code)
      } catch {
        const textarea = document.createElement('textarea')
        textarea.value = code
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        textarea.remove()
      }
    })
  })

  const button = document.createElement('button')

  button.type = 'button'
  button.className = 'back-to-top'
  button.setAttribute('aria-label', '回到頂端')
  button.setAttribute('title', '回到頂端')
  button.innerHTML = '<span aria-hidden="true">↑</span>'

  const updateVisibility = () => {
    button.classList.toggle('is-visible', window.scrollY > 320)
  }

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })

  document.body.appendChild(button)
  window.addEventListener('scroll', updateVisibility, { passive: true })
  updateVisibility()
})()
