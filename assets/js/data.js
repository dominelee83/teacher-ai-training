window.DECK_DATA={
periods:[
 {n:"1교시",t:"프롬프트 기초와 업무 프롬프트 가이드",goal:"나만의 프롬프트 템플릿을 만든다",out:"업무용 템플릿 2~3개",
  steps:[["비교 시연",10],["해부",10],["내 템플릿 만들기",20,1],["저장",10]],take:"내가 AI에게 <em>잘 시키는 법</em>"},
 {n:"2교시",t:"Gemini 노트북을 사용한 업무",goal:"내 문서를 근거로 답하는 노트북을 만든다",out:"업무 노트북 1개",
  steps:[["따라 하기",10],["내 노트북 만들기",25,1],["산출물 하나",10],["한계 확인",5]],take:"AI가 내 자료를 <em>근거로 답하게</em> 하는 법"},
 {n:"3교시",t:"에이전트 활용",goal:"에이전트에 업무를 맡기고 결과를 검증한다",out:"드라이브 글에서 뽑은 캘린더 일정",
  steps:[["도구 고르기",8],["시연 보기",12],["실습",22,1],["주의점 정리",8]],take:"AI가 <em>내 대신 실행하게</em> 하는 법"}
],
els:[["역할","AI가 맡을 입장"],["맥락","대상, 상황, 배경"],["과제","만들 결과물"],["조건과 형식","분량, 어조, 포함 항목"],["검증","AI에게 시킬 자기 점검"]],
presets:[
 {k:"가정통신문",note:"가정통신문 다섯 요소 예시",lines:["너는 초등학교 6학년 담임교사의 업무를 돕는 보조자야.","대상: 학부모. 상황: 12월 현장체험학습 안내.","가정통신문 초안을 써 줘.","분량 A4 1쪽, 어조 정중한 안내문체. 반드시 포함: 일시·장소·준비물·회신 기한.","빠진 항목과 사실 확인이 필요한 부분을 따로 표시해 줘."]},
 {k:"회의록 정리",doc:"회의록 정리"},{k:"계획서 초안",doc:"계획서"},{k:"학부모 답장",doc:"학부모 답장"},{k:"수업 활동지",doc:"수업 활동지"},
 {k:"3교시 일정 지시문",note:"3교시 에이전트 지시문 예시",lines:["너는 초등학교 교사의 일정 관리를 돕는 보조자야.","공용 구글 드라이브의 \"{폴더 이름}\" 폴더에 업무 담당자들이 올린 안내 글이 있어.","이번 달 글을 읽고 {내 학년과 업무}에 해당하는 일정과 제출 기한을 찾아 줘.","먼저 표로만 보여 줘: 일정 이름, 날짜, 시간, 담당자, 근거 문장, 문서 이름. 내가 \"등록\"이라고 말하기 전에는 캘린더에 아무것도 쓰지 마.","날짜가 글에 분명히 적혀 있지 않으면 추측하지 말고 \"확인 필요\"로 표시해 줘."]}
],
baseLines:function(doc){return["너는 초등학교 {학년} 담임교사의 업무를 돕는 보조자야.","대상: {대상}. 상황: {상황}.",doc+" 초안을 써 줘.","분량 {분량}, 어조 {어조}. 반드시 포함: {항목}.","내가 준 정보에 없는 내용은 지어내지 말고, 확인이 필요한 부분은 끝에 목록으로 표시해 줘."]},
limits:[["노트북 수",100,500,"개"],["노트북당 소스",50,300,"개"],["하루 채팅 질문",50,500,"개"],["오디오·비디오 오버뷰",3,20,"개 / 각 하루"],["인포그래픽·슬라이드",3,15,"개 / 각 하루"],["퀴즈·플래시카드",10,100,"개 / 하루"]],
tools:[
 {n:"클로드 듀엣",mk:"앤트로픽",kr:"12월 10일(미국 시간) 정식 출시, 대기 없음",fee:"Claude Pro·Max·Ultra·Team 요금제에 포함",where:"웹, iOS·안드로이드·맥 앱",role:"추천 · 비서형",f:{web:1,pc:1}},
 {n:"뮤즈",mk:"메타",kr:"12월 10일 정식 출시, 만 18세 이상",fee:"무료(주 1억 토큰으로 보도), Power 월 20달러, Maximum 월 100달러",where:"웹(muse.ai), iOS·안드로이드 앱",role:"실습 주력",f:{free:1,web:1,pc:1},main:1},
 {n:"그록 봇",mk:"xAI",kr:"공식 문서에 한국 제외 문구 없음",fee:"X 구독 Premium(월 30달러) 이상에 포함",where:"데스크톱(윈도·맥·리눅스), iOS·안드로이드 앱",role:"추천 · 역할별 봇",f:{pc:1}},
 {n:"피클",mk:"Pickle, Inc.",kr:"이용 중",fee:"한국 계정 무료. 하루 한도 새벽 4시 초기화",where:"iOS·안드로이드 앱",role:"생활 업무용 소개",f:{free:1}},
 {n:"챗GPT 닷츠",mk:"OpenAI",kr:"12월 2일부터 Plus 이상 요금제에 전 세계 제공, 만 18세 이상",fee:"ChatGPT Plus·Pro·Business 요금제에 포함",where:"ChatGPT 웹·데스크톱·모바일, Slack·Teams",role:"비교 소개",f:{web:1,pc:1}}
],

slots:[
 ["학년","역할","AI가 맡을 입장","6학년"],
 ["대상","맥락","대상, 상황, 배경","학부모"],
 ["상황","맥락","대상, 상황, 배경","12월 현장체험학습 안내"],
 ["문서 종류","과제","만들 결과물","가정통신문"],
 ["분량","조건과 형식","분량, 어조, 포함 항목","A4 1쪽"],
 ["어조","조건과 형식","분량, 어조, 포함 항목","정중한 안내문체"],
 ["항목","조건과 형식","분량, 어조, 포함 항목","일시·장소·준비물·회신 기한"]
],
chapters:["Intro","1교시","2교시","3교시","주의점","출처"],
refs:[
 ["Gemini 노트북과 Gemini",[
  ["Google 블로그: 노트북LM이 제미나이 노트북으로 (2026.07.16)","https://blog.google/intl/ko-kr/company-news/technology/notebooklm-gemini-notebook/"],
  ["Google for Education: Gemini Notebook","https://edu.google.com/intl/ALL_kr/ai-gemini-notebook/"],
  ["Google 블로그: 제미나이에게 업무를 맡겨보세요 (2026.11.18)","https://blog.google/intl/ko-kr/company-news/technology/tasks-in-gemini-free-new-features-kr/"],
  ["Google 블로그: Turn notes into comics with Gemini Notebook (2026.12.08)","https://blog.google/innovation-and-ai/products/gemini-notebook/comic/"],
  ["Gemini Notebook 도움말: Generate comics in Gemini Notebook","https://support.google.com/gemininotebook/answer/19048732"]]],
 ["규정과 지침",[
  ["한국교육신문: 2026학년도 학생부 기재요령","https://www.hangyo.com/news/article.html?no=106796"],
  ["연합뉴스: 초·중등 생성형 AI 활용 가이드 배포 계획 (2026.12.04)","https://supple.kr/news/cmx8ebhl52771sra1e4ulgcwt"],
  ["뉴시스: 개인정보위원장, AI 에이전트는 필요한 정보만 (2026.12.07)","https://www.newsis.com/view/NISX20261207_0003898871"],
  ["바이라인네트워크: 개인정보위 생성형 AI 이용자 가이드 (2026.05.19)","https://byline.network/2026/05/19-618/"]]],
 ["에이전트 도구",[
  ["이코노믹리뷰: 클로드 듀엣 정식 출시 (2026.12.11)","https://www.econovill.com/news/articleView.html?idxno=760434"],
  ["머니투데이: 클로드 듀엣 출시 (2026.12.11)","https://www.mt.co.kr/tech/2026/12/11/2026121107462793221"],
  ["디지털데일리: 듀엣·닷츠·뮤즈 개인 에이전트 경쟁","https://www.ddaily.co.kr/page/view/2026102310555652890"],
  ["OpenAI: Introducing dots (2026.09.29)","https://openai.com/index/introducing-dots/"],
  ["OpenAI: Bringing dots to more people in ChatGPT (2026.12.02)","https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"],
  ["OpenAI 도움말: ChatGPT release notes (dots 항목)","https://help.openai.com/en/articles/6825453-chatgpt-release-notes"],
  ["foxcg: 뮤즈 한국 정식 출시 정리","https://foxcg.com/meta-muse-korea-launch"],
  ["디지털마케터: 메타 뮤즈 사용법, 가격, 보안","https://www.digitalmarketer.co.kr/insights/meta-muse-personal-ai-agent"],
  ["The Underdogs: 메타 뮤즈 한국 출시 사용기","https://the-underdogs.kr/news/meta-muse-korea-availability"],
  ["ZDNet Korea: 피클과 뮤즈 비교","https://zdnet.co.kr/view/?no=20261209191203"],
  ["뉴스피릿: 뮤즈와 피클 체험 비교","https://www.newsspirit.kr/news/articleView.html?idxno=33499"],
  ["aicreatorlab: Grok Bot 가격과 한국 이용","https://aicreatorlab.com/blog/grok-bot-guide"],
  ["디지털마케터: 피클 사용법과 후기","https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide"],
  ["ainewground: 피클 요금과 실측","https://ainewground.com/ko/tools/pickle/"],
  ["datapopcorn: 피클 사용법과 도구 비교","https://datapopcorn.ai/blog/pickle-ai-agent-guide"],
  ["tali.kr: AI 요금제 비교 (2026.12.09 기준)","https://tali.kr/ai-plans"],
  ["Anthropic: Claude Duet (공식 블로그)","https://claude.com/blog/claude-duet"],
  ["Anthropic: Claude Duet 안전·개인정보·보안","https://claude.com/blog/claude-duet-safety-privacy-and-security"],
  ["Claude 도움말: Get started with Claude Duet","https://support.claude.com/en/articles/17631495-get-started-with-claude-duet"],
  ["xAI: Introducing Grok Bot","https://grok.com/news/introducing-grok-bot"],
  ["xAI: Grok Bot 1.0","https://grok.com/news/grok-bot-1-0"],
  ["xAI 문서: Grok Bot 봇 만들기와 관리","https://docs.grok.com/grok-bot/bots.md"],
  ["xAI 문서: Grok Bot 개요","https://docs.grok.com/grok-bot/overview.md"]]],
 ["실제로 일어난 문제",[
  ["ADN(Washington Post 칼럼): 에이전트가 31달러어치 달걀 주문 (2025.02.09)","https://www.adn.com/alaska-life/2025/02/09/i-let-chatgpts-new-agent-manage-my-life-it-spent-31-on-a-dozen-eggs/"],
  ["Fortune: 리플릿 에이전트의 데이터베이스 삭제 (2025.07.23)","https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/"],
  ["Brave: 코멧 브라우저의 숨은 지시 공격 (2025.08.20)","https://brave.com/blog/comet-prompt-injection/"],
  ["The Register: 안티그래비티의 D 드라이브 삭제 (2025.12.01)","https://www.theregister.com/2025/12/01/google_antigravity_wipes_d_drive/"],
  ["The Hacker News: 오픈클로 악성 스킬과 검사 도입 (2026.02.08)","https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html"]]],
 ["3교시 활용 예시",[
  ["경기도교육청: 2026학년도 초등학교 5~6학년 수업-평가 계획 예시자료","https://www.goe.go.kr/resource/goe/na/bbs_2675/2026/02/116dc7a4-254a-44fe-9e77-3e908ecc5ff3.pdf"],
  ["Google 도움말: Learn how to use sources with Google Workspace with Gemini","https://support.google.com/docs/answer/16813283"], ["Google 도움말: Create & manage your calendar events with Gemini Apps","https://support.google.com/gemini/answer/15305236"], ["Google Workspace Updates: Gemini로 어느 앱에서나 일정 잡기 (2026.09)","https://workspaceupdates.googleblog.com/2026/09/create-content-schedule-events-and-coordinate-tasks-across-Workspace-regardless-of-what-app-you-are-in.html"], ["Axios: 메타 뮤즈, 구글 캘린더와 Gmail 연결 (2026.07.24)","https://www.axios.com/2026/07/24/meta-muse-spark-agents"], ["Meta 뉴스룸: Introducing Muse for Small Business (2026.09)","https://about.fb.com/news/2026/09/introducing-muse-small-business/"]]]
],
creds:[
 ["cover-classroom.jpg","표지·마무리 · 햇빛이 드는 빈 교실","Jun Ren / Unsplash License","https://unsplash.com/photos/sunlight-streams-into-an-empty-classroom-with-desks-RTFX0TQHXko"],
 ["documents.jpg","2교시 진행 · 쌓인 서류","Wesley Tingey / Unsplash License","https://unsplash.com/photos/stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE"],
 ["planner.jpg","3교시 · 월간 캘린더 플래너","Anna Evans / Unsplash License","https://unsplash.com/photos/planner-with-calendar-and-grid-notebooks-qYZDTv0iUDY"],
 ["gemini-notebook-cover.png","2교시 · Gemini Notebook 공식 이미지","Google 코리아 블로그 (공식 대표 이미지)","https://blog.google/intl/ko-kr/company-news/technology/notebooklm-gemini-notebook/"],
 ["gemini-tasks-cover.png","3교시 · Gemini 작업 기능 공식 이미지","Google 코리아 블로그 (공식 대표 이미지)","https://blog.google/intl/ko-kr/company-news/technology/tasks-in-gemini-free-new-features-kr/"]
]
};
