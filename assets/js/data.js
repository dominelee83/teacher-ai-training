window.DECK_DATA={
periods:[
 {n:"1교시",t:"프롬프트 기초와 업무 프롬프트 가이드",goal:"나만의 프롬프트 템플릿을 만든다",out:"업무용 템플릿 2~3개",
  steps:[["비교 시연",10],["해부",10],["내 템플릿 만들기",20,1],["저장",10]],take:"내가 AI에게 <em>잘 시키는 법</em>"},
 {n:"2교시",t:"Gemini 노트북을 사용한 업무",goal:"내 문서를 근거로 답하는 노트북을 만든다",out:"업무 노트북 1개",
  steps:[["시연",10],["내 노트북 만들기",25,1],["산출물 하나",10],["한계 확인",5]],take:"AI가 내 자료를 <em>근거로 답하게</em> 하는 법"},
 {n:"3교시",t:"에이전트 활용",goal:"에이전트에 업무를 맡기고 결과를 검증한다",out:"드라이브 글에서 뽑은 캘린더 일정",
  steps:[["도구 비교",8],["강사 시연",12],["실습",22,1],["정리",8]],take:"AI가 <em>내 대신 실행하게</em> 하는 법"}
],
els:[["역할","AI가 맡을 입장"],["맥락","대상, 상황, 배경"],["과제","만들 결과물"],["조건과 형식","분량, 어조, 포함 항목"],["검증","AI에게 시킬 자기 점검"]],
presets:[
 {k:"가정통신문",note:"보고서의 다섯 요소 예시",lines:["너는 초등학교 6학년 담임교사의 업무를 돕는 보조자야.","대상: 학부모. 상황: 12월 현장체험학습 안내.","가정통신문 초안을 써 줘.","분량 A4 1쪽, 어조 정중한 안내문체. 반드시 포함: 일시·장소·준비물·회신 기한.","빠진 항목과 사실 확인이 필요한 부분을 따로 표시해 줘."]},
 {k:"회의록 정리",doc:"회의록 정리"},{k:"계획서 초안",doc:"계획서"},{k:"학부모 답장",doc:"학부모 답장"},{k:"수업 활동지",doc:"수업 활동지"},
 {k:"3교시 일정 지시문",note:"3교시 에이전트 지시문 예시",lines:["너는 초등학교 교사의 일정 관리를 돕는 보조자야.","공용 구글 드라이브의 \"{폴더 이름}\" 폴더에 업무 담당자들이 올린 안내 글이 있어.","이번 달 글을 읽고 {내 학년과 업무}에 해당하는 일정과 제출 기한을 찾아 줘.","먼저 표로만 보여 줘: 일정 이름, 날짜, 시간, 담당자, 근거 문장, 문서 이름. 내가 \"등록\"이라고 말하기 전에는 캘린더에 아무것도 쓰지 마.","날짜가 글에 분명히 적혀 있지 않으면 추측하지 말고 \"확인 필요\"로 표시해 줘."]}
],
baseLines:function(doc){return["너는 초등학교 {학년} 담임교사의 업무를 돕는 보조자야.","대상: {대상}. 상황: {상황}.",doc+" 초안을 써 줘.","분량 {분량}, 어조 {어조}. 반드시 포함: {항목}.","내가 준 정보에 없는 내용은 지어내지 말고, 확인이 필요한 부분은 끝에 목록으로 표시해 줘."]},
docs:[
 {id:1,name:"Google 코리아 블로그",src:"2026.07.16 공지",ps:["이제 노트북LM이 ‘제미나이 노트북(Gemini Notebook)’이라는 새로운 이름으로 찾아옵니다.","Gemini 앱 안에서도 같은 노트북을 만들고 쓸 수 있습니다.","접속 주소는 notebooklm.google 그대로입니다."]},
 {id:2,name:"Google for Education 안내",src:"Gemini Notebook 페이지",ps:["Workspace for Education 모든 버전에 무료로 포함되며, 관리자가 기능을 켜야 합니다.","무료 등급: 노트북 100개, 노트북당 소스 50개, 하루 채팅 질문 50개.","지원 형식: PDF, 웹사이트, YouTube, Google 문서·슬라이드.","사용자 데이터는 모델 학습과 광고에 쓰이지 않습니다."]}
],
qs:[
 {q:"NotebookLM과 Gemini 노트북은 다른 도구인가요?",a:"같은 도구입니다. 이름만 바뀌었고, Gemini 앱 안에서도 같은 노트북을 쓸 수 있습니다.",c:[[1,0],[1,1]]},
 {q:"무료 학교 계정은 하루에 몇 번 질문할 수 있나요?",a:"무료 등급은 하루 채팅 질문 50개입니다.",c:[[2,1]]},
 {q:"한글(HWP) 파일을 그대로 올릴 수 있나요?",a:"안내된 지원 형식은 PDF, 웹사이트, YouTube, Google 문서·슬라이드입니다. 한글(HWP)은 목록에 없습니다.",c:[[2,2]]},
 {q:"올린 자료가 모델 학습에 쓰이나요?",a:"사용자 데이터는 모델 학습과 광고에 쓰이지 않는다고 안내합니다.",c:[[2,3]]},
 {q:"우리 학교 현장체험학습 날짜는 언제인가요?",a:"올린 자료에서 해당 내용을 찾을 수 없습니다. 관련 문서를 소스로 추가해 주세요.",c:[],none:1}
],
limits:[["노트북 수",100,500,"개"],["노트북당 소스",50,300,"개"],["하루 채팅 질문",50,500,"개"],["오디오·비디오 오버뷰",3,20,"개 / 각 하루"],["인포그래픽·슬라이드",3,15,"개 / 각 하루"],["퀴즈·플래시카드",10,100,"개 / 하루"]],
tools:[
 {n:"클로드 듀엣",mk:"앤트로픽",kr:"12월 10일(미국 시간) 정식 출시, 대기 없음",fee:"Claude Pro(월 20달러) 이상 요금제에 포함",where:"웹, iOS·안드로이드·맥 앱",role:"강사 시연",f:{web:1,pc:1}},
 {n:"뮤즈",mk:"메타",kr:"12월 10일 정식 출시, 만 18세 이상",fee:"무료(주 1억 토큰으로 보도), Power 월 20달러, Maximum 월 100달러",where:"웹(muse.ai), iOS·안드로이드 앱",role:"실습 주력",f:{free:1,web:1,pc:1},main:1},
 {n:"그록 봇",mk:"xAI",kr:"공식 문서에 한국 제외 문구 없음",fee:"X 구독 Premium(월 30달러) 이상에 포함",where:"데스크톱(윈도·맥·리눅스), iOS·안드로이드 앱",role:"소개만",f:{pc:1}},
 {n:"피클",mk:"Pickle, Inc.",kr:"이용 중",fee:"한국 계정 무료. 하루 한도 새벽 4시 초기화",where:"iOS·안드로이드 앱",role:"생활 업무용 소개",f:{free:1}},
 {n:"챗GPT 닷츠",mk:"OpenAI",kr:"12월 2일부터 Plus 이상 요금제에 전 세계 제공, 만 18세 이상",fee:"ChatGPT Plus·Pro·Business 요금제에 포함",where:"ChatGPT 웹·데스크톱·모바일, Slack·Teams",role:"비교 소개",f:{web:1,pc:1}}
],
crit:[
 ["하는 일","올린 자료를 읽고 답, 요약, 학습 자료를 만든다","연결한 서비스에 들어가 읽고 쓰고 실행한다"],
 ["자료 범위","내가 올린 소스만","연결한 계정과 공개 웹"],
 ["결과물","인용이 붙은 답변, 오디오·영상 요약, 슬라이드, 퀴즈","캘린더 일정, 문서, 메일 초안 같은 실제 변경"],
 ["근거 확인","답마다 소스 인용이 자동으로 붙는다","근거를 표로 보고하라고 지시해야 확인할 수 있다"],
 ["실수의 영향","틀린 답을 읽는 데서 그친다","틀린 일정이 캘린더에 실제로 남는다"],
 ["계정 권한","필요 없다. 파일을 올리면 된다","구글 계정 연결이 필요하다"],
 ["학교 계정","Workspace for Education에 포함된다","개인이 가입하며 만 18세 이상만 쓴다"],
 ["앱을 닫은 뒤","멈춘다","클라우드에서 계속 일한다"]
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
risks:[
 ["01","공용 계정 비밀번호 공유","뮤즈가 이용자가 알려 준 비밀번호를 직접 입력했다는 보도가 있다 (출시 정리)","비밀번호를 나눠 주지 않는다. 강사가 연수용 폴더를 참가자 계정에 공유하고, 각자 구글 커넥터로 연결한다"],
 ["02","과도한 권한","에이전트는 연결된 계정이 할 수 있는 일을 모두 할 수 있다 (에이전트 비교)","드라이브는 읽기, 캘린더는 쓰기만 허용한다. 연수가 끝나면 연결을 해제한다"],
 ["03","학생 개인정보 노출","실명, 생년월일, 연락처, 주소, 얼굴 사진을 입력하지 않는 것이 교육부·교육청 지침의 공통 원칙이다 (수칙 정리)","가상의 안내 글로 실습한다. 실제 학교 드라이브는 연결하지 않는다"],
 ["04","문서에 숨은 지시","읽는 문서나 메일에 숨긴 문장으로 AI를 조종하는 공격이 있다","요청하지 않은 전송이나 파일 변경을 제안하면 멈추고 확인한다"],
 ["05","틀린 결과","한 사용기에서 에이전트가 조사한 장소 3곳 중 1곳의 주소와 가격이 틀렸다 (피클 사용기)","등록 전에 표로 보고받고 원문과 대조한다. 일을 작게 나눠 맡긴다"],
 ["06","데이터 처리 범위","뮤즈는 이용자별 가상 컴퓨터에서 일하지만 일부 처리는 그 밖에서 이뤄지고, 학습 활용은 끌 수 있는 별도 설정이다","가입 직후 학습 활용 설정을 끄도록 안내한다"],
 ["07","학생부·평가 규정","2026학년도 기재요령은 AI 생성 자료를 그대로 입력하는 것을 막고 윤문 같은 보조 용도만 인정한다 (한국교육신문)","학생부와 성적 관련 작업은 에이전트에 맡기지 않는다"]
],
changes:[
 ["공용 구글 드라이브에 로그인","연수용 폴더를 참가자 계정에 공유하고 커넥터로 연결","비밀번호를 에이전트에 넘기지 않고도 같은 과제를 할 수 있다"],
 ["네 도구 장단점 분석","표 한 장으로 8분 안에 마친다","3교시는 가입과 연결에 시간이 들어 실습 시간이 부족하다"],
 ["2교시와 3교시가 별개 과제","같은 안내 글 묶음으로 2교시에는 일정 추출, 3교시에는 등록","두 도구의 차이와 중복을 설명 없이 체감한다"],
 ["뮤즈 추천","무료로 체험하는 첫 에이전트로 범위를 한정해 추천","한국 출시 직후여서 업무 계정을 맡길 만한지는 아직 검증되지 않았다"],
 ["초대코드로 10억 토큰","릴레이 방식 운영, 강사도 토큰을 받는다는 점을 알림","코드마다 사용 횟수 상한이 있고, 추천의 이해관계는 밝히는 편이 신뢰를 얻는다"],
 ["비교 대상 네 가지","Gemini 작업 모드를 비교 대상에 더한다","드라이브와 캘린더가 구글 안에 있어 외부 연결이 필요 없는 경로다"],
 ["업무 중심 구성","1·2교시 실습 선택지에 수업 과제를 넣는다","수업 활동지 템플릿과 수업 자료 노트북을 고를 수 있게 한다"],
 ["안전 내용 없음","3교시 끝 8분을 안전수칙 정리로 고정한다","권한을 넘기는 도구를 소개하는 연수에는 사용 규칙이 함께 가야 한다"]
],
chapters:["Intro","1교시","2교시","3교시","비교·보안","출처"],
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
  ["교풀: 학교 생성형 AI 개인정보 수칙 정리","https://www.gyopool.com/blog/school-ai-privacy-guidelines"]]],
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
  ["osoma: AI 에이전트 비교","https://osoma.kr/blog/ai-agents-comparison/"],
  ["tali.kr: AI 요금제 비교 (2026.12.09 기준)","https://tali.kr/ai-plans"],
  ["서울경제: 구글의 외부 에이전트 연결 유료화","https://www.sedaily.com/article/20123361"]]]
],
creds:[
 ["cover-classroom.jpg","표지·마무리 · 햇빛이 드는 빈 교실","Jun Ren / Unsplash License","https://unsplash.com/photos/sunlight-streams-into-an-empty-classroom-with-desks-RTFX0TQHXko"],
 ["documents.jpg","2교시 진행 · 쌓인 서류","Wesley Tingey / Unsplash License","https://unsplash.com/photos/stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE"],
 ["planner.jpg","3교시 · 월간 캘린더 플래너","Anna Evans / Unsplash License","https://unsplash.com/photos/planner-with-calendar-and-grid-notebooks-qYZDTv0iUDY"],
 ["gemini-notebook-cover.png","2교시 · Gemini Notebook 공식 이미지","Google 코리아 블로그 (공식 대표 이미지)","https://blog.google/intl/ko-kr/company-news/technology/notebooklm-gemini-notebook/"],
 ["gemini-tasks-cover.png","3교시 · Gemini 작업 기능 공식 이미지","Google 코리아 블로그 (공식 대표 이미지)","https://blog.google/intl/ko-kr/company-news/technology/tasks-in-gemini-free-new-features-kr/"]
]
};
