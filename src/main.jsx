







import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Home, Search, Sparkles, FileText, UserRound, Bell, Bookmark,
  ChevronRight, MapPin, BriefcaseBusiness, GraduationCap, Target,
  Wallet, ArrowRight, Building2, MessageCircle, Users, Menu, X,
  CreditCard, Smartphone, CheckCircle2, Upload, ArrowLeft,
  Megaphone, Headphones, CircleHelp, Gift, TriangleAlert, ShieldCheck,
  ListChecks, Send, Paperclip, ChevronDown, MessageSquareText,
  Heart, Eye, Plus, MessageSquare, Phone, MoreVertical, ArrowUpRight
} from 'lucide-react';
import './style.css';

const Field = ({ label, value, onChange, placeholder = '', type = 'text', required = false }) => (
    <label className="field">
      <span>{label}{required && <b className="required"> *</b>}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );

const AuthShell = ({ children }) => (
    <div className="auth-shell">
      <div className="auth-brand"><div className="brand-symbol">↗</div><div><strong>CareerNav</strong><small>커리어 길잡이</small></div></div>
      {children}
    </div>
  );

const PromoAd = ({ variant = 'mentor', onNavigate = () => {}, userType = '' }) => {
  const ads = {
    mentor: { tag: 'CAREERNAV PICK', title: '현직자에게 직접 듣는 직무 이야기', desc: '관심 직무 멘토와 1:1 커리어 상담을 시작해 보세요.', action: '멘토링 둘러보기', target: '채팅' },
    resume: { tag: 'CAREER TIP', title: '이력서, 혼자 고민하지 마세요', desc: '합격자 이력서와 자기소개서 작성 팁을 확인해 보세요.', action: '합격자 데이터 보기', target: '합격자 데이터' },
    course: { tag: '광고 예시 · 온라인 교육', title: '실무형 데이터 분석 강의 얼리버드 할인', desc: 'SQL·Python·대시보드 실습 과정을 할인된 가격으로 만나보세요.', action: '강의 혜택 확인', target: '필수 스펙' },
    device: { tag: '광고 예시 · 업무 기기', title: '노트북·태블릿 신학기 기획전', desc: '취업 준비와 업무 생산성을 위한 디지털 기기 프로모션입니다.', action: '기획전 살펴보기', target: '채용공고' },
    language: { tag: '광고 예시 · 어학 교육', title: '토익·오픽 겨울방학 집중 패키지', desc: '목표 점수별 학습 플랜과 모의고사 패키지를 확인하세요.', action: '학습 과정 보기', target: '필수 스펙' },
    photo: { tag: '광고 예시 · 취업 사진', title: '면접·이력서 프로필 사진 촬영 이벤트', desc: '증명사진과 링크드인 프로필 촬영 패키지를 소개합니다.', action: '촬영 패키지 보기', target: '이력서' },
    reward: { tag: 'CAREERNAV PICK', title: '취업 준비가 어려울 땐?', desc: 'CareerNav에서 나의 스펙을 진단받고 커리어 방향을 확인해 보세요.', action: '스펙 진단받기', target: 'AI' }
  };
  const ad = ads[variant] || ads.mentor;
  if (variant === 'reward') return <aside className="promo-ad promo-ad-reward sketch-reward-promo">
    <div className="sketch-reward-promo-top"><span className="promo-ad-label">CAREERNAV EVENT</span><Gift size={25}/></div>
    <b className="sketch-reward-promo-title">{userType === '합격생 / 현직자' ? '현직자를 위한 리워드 이벤트' : '취준생을 위한 참여 이벤트'}</b>
    <p className="sketch-reward-promo-desc">{userType === '합격생 / 현직자' ? '멘토링과 합격자 데이터 등록에 참여하고 리워드를 받아 보세요.' : '취업 준비 미션과 AI 모의면접에 참여하고 혜택을 받아 보세요.'}</p>
    <div className="sketch-reward-promo-items">
      {userType === '합격생 / 현직자' ? <><div><strong>멘토링 리워드</strong><span>멘토링 활동 참여 혜택</span></div><div><strong>데이터 리워드</strong><span>합격자 데이터 등록 혜택</span></div></> : <><div><strong>취업 준비 챌린지</strong><span>이력서 · 자기소개서 · 포트폴리오 미션</span></div><div><strong>AI 모의면접 이벤트</strong><span>AI 면접 참여 및 피드백 확인</span></div></>}
    </div>
    <button onClick={() => onNavigate('이벤트')}>이벤트 자세히 보기 <ArrowRight size={14}/></button>
  </aside>;
  return <aside className={`promo-ad promo-ad-${variant}`}><div className="promo-ad-copy"><span className="promo-ad-label">광고 · {ad.tag}</span><b>{ad.title}</b><p>{ad.desc}</p><button onClick={() => onNavigate(ad.target)}>{ad.action} <ArrowRight size={14}/></button></div><div className="promo-ad-art"><Megaphone size={30}/></div></aside>;
};

function App() {
  const [screen, setScreen] = useState('splash');
  const [userType, setUserType] = useState('');
  const [plan, setPlan] = useState('Free');
  const [payment, setPayment] = useState('카드');
  const [activeTab, setActiveTab] = useState('홈');
  const [adminSection, setAdminSection] = useState('대시보드');
  const [adminMemberFilter, setAdminMemberFilter] = useState('전체');
  const [adminMemberSearch, setAdminMemberSearch] = useState('');
  const [adminMembers, setAdminMembers] = useState([
    {id:1,name:'김민지',type:'취업준비생',email:'minji@example.com',status:'정상'}, {id:2,name:'이서연',type:'합격생 / 현직자',email:'seoyeon@example.com',status:'정상'}, {id:3,name:'박준호',type:'취업준비생',email:' junho@example.com',status:'정상'},
    ...['최유나','정다은','한지민','오민재','윤서진','장현우','배수빈','강태현','문채원','임서준','조은우','신예린','권도현','백지우','송하윤','유준서','안서현','전민규','홍서연','남지호','서지안','황도윤'].map((name,i)=>({id:i+4,name,type:i%3===0?'합격생 / 현직자':'취업준비생',email:`member${i+4}@example.com`,status:'정상'}))
  ]);
  const [adminReports, setAdminReports] = useState([{id:1,title:'부적절한 게시글 신고',writer:'익명 회원',status:'확인 대기',date:'2026.11.29'}]);
  const [adminInquiries, setAdminInquiries] = useState([{id:1,title:'로그인 오류 문의',writer:'김민지',status:'답변 대기',date:'2026.11.29'},{id:2,title:'결제 취소 문의',writer:'박준호',status:'답변 대기',date:'2026.11.28'}]);
  const [adminAdTitle, setAdminAdTitle] = useState('CareerNav 프리미엄 멘토링');
  const [adminAdPeriod, setAdminAdPeriod] = useState('2026.12.01 ~ 2026.12.31');
  const [savedJobs, setSavedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [openedReviewId, setOpenedReviewId] = useState(null);
  const [mentorVerificationStatus, setMentorVerificationStatus] = useState('미제출');
  const [verificationFiles, setVerificationFiles] = useState({employment:null, graduation:null, transcript:null});
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [linkedLoginProviders, setLinkedLoginProviders] = useState({ kakao: false, google: false, naver: false, apple: false });
  const [notificationSettings, setNotificationSettings] = useState({
    jobAlerts: true, mentoringChat: true, community: true, marketing: false
  });
  const [memberInfoReturn, setMemberInfoReturn] = useState('settings');
  const [applicationFilter, setApplicationFilter] = useState('전체');
  const [recentViewedJobs, setRecentViewedJobs] = useState([
    { id: 2, company: '(주) SK 하이닉스', title: '반도체 신입 채용', location: '경기', type: '신입', deadline: 'D-20', viewedAt: '2026. 11. 25' },
    { id: 1, company: '(주) 삼성전자', title: '마케팅 신입 채용', location: '서울', type: '신입', deadline: 'D-3', viewedAt: '2026. 11. 24' }
  ]);
  const [search, setSearch] = useState('');
  const [selectedSpecField, setSelectedSpecField] = useState('');
  const [selectedSpecRole, setSelectedSpecRole] = useState('');
  const [selectedSuccessId, setSelectedSuccessId] = useState(null);
  const [successCategory, setSuccessCategory] = useState('전체');
  const [selectedCostCategory, setSelectedCostCategory] = useState('전체');
  const [selectedAiTool, setSelectedAiTool] = useState('');
  const [aiSearchQuery, setAiSearchQuery] = useState('');
  const [aiSearchSubmitted, setAiSearchSubmitted] = useState('');
  const [companyQuery, setCompanyQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [mentorManageTab, setMentorManageTab] = useState('신청 관리');
  const [mentorSchedule, setMentorSchedule] = useState([{day:'2026-12-03',time:'오후 7시',available:true,title:'서비스 기획 포트폴리오 상담'},{day:'2026-12-08',time:'오후 8시',available:true,title:'데이터 분석 직무 상담'},{day:'2026-12-14',time:'오후 6시',available:false,title:'이력서 피드백'},{day:'2026-12-21',time:'오후 7시',available:true,title:'IT 기업 면접 준비'}]);
  const [editingMentorScheduleId, setEditingMentorScheduleId] = useState(null);
  const [mentorScheduleDraft, setMentorScheduleDraft] = useState({day:'',time:'',title:''});
  const [mentorCalendarMonth, setMentorCalendarMonth] = useState('2026-12');
  const [mentorSelectedMentee, setMentorSelectedMentee] = useState(null);
  const [mentorRequestList, setMentorRequestList] = useState([{id:1,name:'김민지',purpose:'이력서·자기소개서 피드백',date:'2026-12-02',time:'오후 7시',method:'화상 상담',status:'신청 대기',profile:{school:'서울여자대학교 경영학과',grade:'졸업예정 · 4학년',gpa:'3.8 / 4.5',target:'서비스 기획',desiredCompany:'네이버 · 카카오 · 토스 등 IT 플랫폼 기업',certificates:'컴퓨터활용능력 1급, SQLD',skills:'Figma, Excel, GA4 기초, Notion',activities:'교내 창업동아리 운영진, IT 서비스 기획 공모전 우수상',projects:'교내 배달 서비스 개선 프로젝트 — 사용자 설문 120건 분석, 핵심 불편 요소 3개 도출 및 화면 개선안 제안',experience:'스타트업 서비스 운영 인턴 2개월 — 고객 문의 유형 분류 및 FAQ 개선',portfolio:'서비스 개선 기획서 2건, 사용자 리서치 결과물 1건',prepStage:'포트폴리오 보완 및 서류 지원 단계',preferredFeedback:'기획서의 논리성, 문제 정의와 데이터 활용 방식에 대한 피드백',intro:'사용자 경험을 개선하는 서비스 기획자가 되고 싶습니다. 실제 사용자 데이터를 바탕으로 문제를 정의하고 실행 가능한 개선안을 제안하는 역량을 키우고 있습니다.'}},{id:2,name:'박준호',purpose:'면접 준비 및 답변 피드백',date:'2026-12-04',time:'오후 8시',method:'채팅',status:'수락',profile:{school:'국민대학교 산업공학과',grade:'4학년',gpa:'4.0 / 4.5',target:'데이터 분석·사업기획',desiredCompany:'금융 플랫폼 · IT 대기업 · 중견기업',certificates:'ADsP, SQLD',skills:'Python, SQL, Excel, Tableau',activities:'공공데이터 분석 프로젝트, 데이터톤 참가',projects:'서울시 공공데이터 분석 — 데이터 전처리 및 시각화, 지역별 수요 차이 분석과 정책 제안',experience:'교내 산학협력 프로젝트 1회 참여',portfolio:'Python 분석 프로젝트 2건, Tableau 대시보드 1건',prepStage:'면접 전형 준비 단계',preferredFeedback:'분석 결과를 비즈니스 의사결정으로 연결하는 설명 방식',intro:'데이터 분석 결과를 실제 비즈니스 문제 해결에 활용하는 직무를 희망합니다. 분석 과정뿐 아니라 결과를 이해하기 쉽게 전달하는 역량을 강화하고 있습니다.'}},{id:3,name:'최수아',purpose:'IT 플랫폼 기업 취업 전략 상담',date:'2026-12-06',time:'오후 2시',method:'화상 상담',status:'신청 대기',profile:{school:'동덕여자대학교 정보통계학과',grade:'졸업예정 · 4학년',gpa:'4.2 / 4.5',target:'IT 플랫폼 서비스 기획',desiredCompany:'IT 플랫폼 기업 및 콘텐츠 서비스 기업',certificates:'SQLD, 컴퓨터활용능력 1급',skills:'Excel, SQL 기초, Figma, PowerPoint',activities:'앱 서비스 개선 프로젝트, 대학생 서포터즈',projects:'대학생 대상 커뮤니티 앱 개선 — 사용자 인터뷰 8명 진행, 가입 단계 이탈 원인 분석',experience:'교내 홍보 서포터즈 1년',portfolio:'앱 개선 기획서 및 사용자 인터뷰 리포트',prepStage:'직무 탐색 및 포트폴리오 제작 단계',preferredFeedback:'서비스 기획 직무 역량과 포트폴리오 구성 방향',intro:'데이터를 기반으로 사용자 문제를 해결하는 기획자가 목표입니다. 사용자 의견을 분석해 서비스 개선으로 연결하는 경험을 쌓고 있습니다.'}}]);
  const [mentorHistory] = useState([{id:1,name:'정다은',date:'2026-11-22',topic:'서비스 기획 포트폴리오 피드백',method:'화상 상담',rating:'5.0',memo:'사용자 문제 정의와 KPI 설정 방향을 함께 점검했습니다.'},{id:2,name:'이수민',date:'2026-11-18',topic:'데이터 분석 직무 준비 상담',method:'채팅',rating:'4.9',memo:'프로젝트 분석 과정과 결과를 포트폴리오로 정리하는 방법을 안내했습니다.'},{id:3,name:'김하은',date:'2026-11-10',topic:'IT 기업 면접 및 자기소개서',method:'화상 상담',rating:'5.0',memo:'직무 경험을 구조화하고 면접 답변을 구체화했습니다.'}]);
  const [costItems, setCostItems] = useState([{id:1,category:'자격증 응시료',detail:'SQLD 시험 접수',date:'2026.11.04',amount:50000},{id:2,category:'교재 구입',detail:'서비스 기획·데이터 분석 도서 2권',date:'2026.11.08',amount:32000},{id:3,category:'온라인 강의',detail:'SQL 실무 강의 수강권',date:'2026.11.15',amount:53000},{id:4,category:'교통비',detail:'취업 박람회 및 면접 이동',date:'2026.11.21',amount:10000}]);
  const [costDraft, setCostDraft] = useState({category:'교재 구입',detail:'',date:'2026-12-01',amount:''});
  const [professionalCostItems, setProfessionalCostItems] = useState([{id:16,category:'포트폴리오 제작',detail:'경력직 이직용 포트폴리오 템플릿·디자인 제작',date:'2026.11.18',amount:120000,group:'이직 준비'},{id:17,category:'이력서·경력기술서 첨삭',detail:'경력기술서 전문 첨삭 서비스',date:'2026.11.20',amount:60000,group:'이직 준비'},{id:18,category:'면접 준비',detail:'실무·임원 면접 코칭',date:'2026.11.23',amount:89000,group:'이직 준비'},{id:19,category:'면접 교통비',detail:'기업 면접 이동 교통비',date:'2026.11.25',amount:18000,group:'이직 준비'}]);
  const [professionalMonthlyIncome, setProfessionalMonthlyIncome] = useState('3200000');
  const [professionalCostFilter, setProfessionalCostFilter] = useState('전체');
  const [showCostForm, setShowCostForm] = useState(false);
  const [editingCostId, setEditingCostId] = useState(null);
  const [adminReviewList, setAdminReviewList] = useState([{id:1,name:'이서연',type:'합격자·현직자',docs:'졸업증명서·성적증명서·재직증명서',status:'검토 대기'},{id:2,name:'정우진',type:'취업준비생',docs:'재학증명서·성적증명서',status:'검토 대기'},{id:3,name:'박서연',type:'합격생 / 현직자',docs:'졸업증명서·재직증명서',status:'승인'},{id:4,name:'김도윤',type:'합격생 / 현직자',docs:'졸업증명서·합격증',status:'승인'},{id:5,name:'최유나',type:'합격생 / 현직자',docs:'졸업증명서·재직증명서',status:'승인'},{id:6,name:'한지민',type:'합격생 / 현직자',docs:'졸업증명서·경력증명서',status:'승인'},{id:7,name:'오민재',type:'합격생 / 현직자',docs:'졸업증명서·합격증',status:'승인'},{id:8,name:'윤서진',type:'합격생 / 현직자',docs:'졸업증명서·재직증명서',status:'검토 대기'},{id:9,name:'장현우',type:'합격생 / 현직자',docs:'졸업증명서·합격증',status:'승인'},{id:10,name:'배수빈',type:'합격생 / 현직자',docs:'졸업증명서·재직증명서',status:'승인'}]);
  const adminSuccessProfiles = [
    {id:101,name:'박서연',company:'네이버',role:'서비스 기획',school:'성균관대학교',major:'경영학과',gpa:'4.12 / 4.5',certs:'SQLD, ADsP, 컴퓨터활용능력 1급',activities:'IT 서비스 기획 동아리 운영, 데이터 분석 공모전 우수상',experience:'플랫폼 서비스 기획 인턴 6개월, 사용자 리서치 및 기능 개선 프로젝트',skills:'SQL, Excel, Figma, GA4',story:'사용자 행동 데이터를 분석해 검색 기능 개선안을 제안하고 A/B 테스트 결과를 바탕으로 전환율 개선 프로젝트를 수행했습니다.'},
    {id:102,name:'김도윤',company:'카카오',role:'데이터 분석',school:'중앙대학교',major:'응용통계학과',gpa:'3.98 / 4.5',certs:'ADsP, SQLD, 빅데이터분석기사',activities:'공공데이터 분석 프로젝트, 데이터톤 본선 진출',experience:'데이터 분석 인턴 4개월, 대시보드 구축 및 지표 모니터링',skills:'Python, SQL, Tableau, Excel',story:'서비스 퍼널 분석으로 이탈 구간을 발견하고 데이터 시각화 대시보드를 구축한 경험을 직무 포트폴리오로 정리했습니다.'},
    {id:103,name:'최유나',company:'토스',role:'Product Operations',school:'이화여자대학교',major:'산업공학과',gpa:'4.20 / 4.5',certs:'SQLD, 정보처리기사',activities:'창업학회, 프로덕트 개선 해커톤 대상',experience:'핀테크 스타트업 운영 인턴 5개월, VOC 분석 및 운영 프로세스 개선',skills:'SQL, Notion, Jira, Figma',story:'고객 문의 유형을 분류해 반복 이슈를 줄이고 운영 프로세스를 개선한 경험을 정량적 성과와 함께 제시했습니다.'}
  ];
  const [interviewRole, setInterviewRole] = useState('서비스 기획');
  const [interviewMode, setInterviewMode] = useState('실전 모의면접');
  const [interviewQuestionIndex, setInterviewQuestionIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [interviewAnswers, setInterviewAnswers] = useState([]);
  const [interviewFeedback, setInterviewFeedback] = useState(null);
  const [companyJobFocus, setCompanyJobFocus] = useState('');
  const [openCompanyAnswer, setOpenCompanyAnswer] = useState(null);
  const [interviewView, setInterviewView] = useState('화상 모의면접');
  const [interviewCompany, setInterviewCompany] = useState('삼성전자');
  const [cameraError, setCameraError] = useState('');
  const [cameraOn, setCameraOn] = useState(false);
  const candidateVideoRef = useRef(null);
  const cameraStreamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cameraStreamRef.current) cameraStreamRef.current.getTracks().forEach(track => track.stop());
    };
  }, []);

  const toggleInterviewCamera = async () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach(track => track.stop());
      cameraStreamRef.current = null;
      if (candidateVideoRef.current) candidateVideoRef.current.srcObject = null;
      setCameraOn(false);
      setCameraError('');
      return;
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('이 브라우저에서는 카메라를 사용할 수 없습니다. HTTPS 환경에서 접속해 주세요.');
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      cameraStreamRef.current = stream;
      if (candidateVideoRef.current) candidateVideoRef.current.srcObject = stream;
      setCameraOn(true);
      setCameraError('');
    } catch (error) {
      setCameraOn(false);
      setCameraError(error?.name === 'NotAllowedError' ? '카메라·마이크 권한을 허용해 주세요.' : (error?.message || '카메라를 시작하지 못했습니다.'));
    }
  };
  const [chatView, setChatView] = useState('list');
  const [selectedChatId, setSelectedChatId] = useState(1);
  const [chatCategory, setChatCategory] = useState('전체');
  const [chatSearch, setChatSearch] = useState('');
  const [chatDraft, setChatDraft] = useState('');
  const chatMessagesEndRef = useRef(null);
  const [chatProfileExpanded, setChatProfileExpanded] = useState(false);
  const [chatRooms, setChatRooms] = useState([
    { id: 1, name: '정윤우', role: '금융공기업 | 일반행정 멘토', studentProfile: { name: '김하은', school: '수도권 4년제 경영학과', grade: '졸업예정', gpa: '3.8 / 4.5', target: '금융공기업 일반행정', strengths: '컴퓨터활용능력 1급 · 금융 서포터즈', question: '공공기관 인턴 경험과 NCS 준비 방향' }, preview: '인턴 시절 행정 업무 경험이 궁금해요!', time: '오후 2:41', unread: 2, favorite: true, messages: [
      { id: 1, from: 'them', text: '안녕하세요! 금융공기업 일반행정 직무를 준비하고 계신가요?', time: '오후 2:30' },
      { id: 2, from: 'me', text: '네! 인턴 경험과 자격증 준비에 대해 여쭤보고 싶어요.', time: '오후 2:35' },
      { id: 3, from: 'them', text: '인턴 시절에는 행정 업무의 비효율을 개선했던 경험을 강조했어요. 준비하시는 직무와 연결해서 설명하면 좋아요!', time: '오후 2:41' }
    ]},
    { id: 2, name: '이지원', role: '증권사 | 리서치 IB 멘토', studentProfile: { name: '박도현', school: '서울 소재 대학 경제학과', grade: '4학년', gpa: '4.1 / 4.5', target: '증권사 리서치·기업분석', strengths: '투자 동아리 · SQLD · 기업분석 프로젝트', question: '기업분석 포트폴리오 구성과 산업 리서치 방법' }, preview: '기업분석 포트폴리오는 어떻게 준비하셨나요?', time: '어제', unread: 0, favorite: false, messages: [
      { id: 1, from: 'them', text: '기업분석 포트폴리오는 관심 산업을 정하고 기업 실적과 시장 흐름을 분석하면서 만들었어요.', time: '어제' }
    ]},
    { id: 3, name: '박서준', role: '인터넷은행 | 데이터 리스크 멘토', studentProfile: { name: '이수민', school: '전문대 산업경영공학과', grade: '졸업예정', gpa: '4.2 / 4.5', target: 'IT·금융 데이터 분석', strengths: 'ADsP · Python 분석 프로젝트 · 엑셀', question: '전문대 출신으로 데이터 직무 포트폴리오를 준비하는 방법' }, preview: '파이썬 프로젝트 경험을 정리해 보세요.', time: '11.24', unread: 0, favorite: true, messages: [
      { id: 1, from: 'them', text: '파이썬 프로젝트에서 본인이 맡은 역할과 결과를 수치로 정리하면 좋아요.', time: '11.24' }
    ]},
    { id: 4, name: '최유진', role: '보험사 | 상품개발·계리 멘토', studentProfile: { name: '정다은', school: '수도권 대학 수학과', grade: '4학년', gpa: '3.9 / 4.5', target: '보험사 상품개발·계리', strengths: '통계 프로젝트 · 보험 관련 자격 공부', question: '계리·상품개발 직무에 필요한 전공 역량과 자격증' }, preview: '통계 역량을 보여주는 게 중요해요.', time: '11.22', unread: 0, favorite: false, messages: [
      { id: 1, from: 'them', text: '통계 관련 프로젝트나 분석 경험을 구체적으로 정리해 보세요.', time: '11.22' }
    ]}
  ]);
  const [mentorChatRooms, setMentorChatRooms] = useState([
    { id: 1, name: '김하은', role: '취업준비생 | 금융공기업 일반행정', studentProfile: { name: '김하은', school: '수도권 4년제 경영학과', grade: '졸업예정', gpa: '3.8 / 4.5', target: '금융공기업 일반행정', strengths: '컴퓨터활용능력 1급 · 금융 서포터즈', question: '공공기관 인턴 경험과 NCS 준비 방향' }, preview: '인턴 경험을 면접에서 어떻게 설명하면 좋을까요?', time: '오후 2:41', unread: 2, favorite: true, messages: [
      { id: 1, from: 'them', text: '안녕하세요! 금융공기업 일반행정 직무를 준비하고 있습니다. 인턴 경험을 면접에서 어떻게 설명하면 좋을까요?', time: '오후 2:30' },
      { id: 2, from: 'me', text: '단순 업무 나열보다 맡은 역할과 개선한 점, 결과를 구체적으로 정리해 보세요.', time: '오후 2:35' },
      { id: 3, from: 'them', text: '감사합니다! 제 경험을 직무 역량과 연결해서 정리해 볼게요.', time: '오후 2:41' }
    ]},
    { id: 2, name: '박도현', role: '취업준비생 | 증권사 리서치·IB', studentProfile: { name: '박도현', school: '서울 소재 대학 경제학과', grade: '4학년', gpa: '4.1 / 4.5', target: '증권사 리서치·기업분석', strengths: '투자 동아리 · SQLD · 기업분석 프로젝트', question: '기업분석 포트폴리오 구성과 산업 리서치 방법' }, preview: '기업분석 포트폴리오 구성에 조언을 구하고 싶어요.', time: '어제', unread: 0, favorite: false, messages: [
      { id: 1, from: 'them', text: '기업분석 포트폴리오를 만들고 있는데 어떤 항목을 중심으로 구성해야 할지 궁금합니다.', time: '어제' },
      { id: 2, from: 'me', text: '관심 산업의 시장 규모, 주요 기업 실적, 경쟁 구도와 본인의 투자·분석 의견을 논리적으로 연결해 보세요.', time: '어제' }
    ]},
    { id: 3, name: '이수민', role: '취업준비생 | IT·금융 데이터 분석', studentProfile: { name: '이수민', school: '전문대 산업경영공학과', grade: '졸업예정', gpa: '4.2 / 4.5', target: 'IT·금융 데이터 분석', strengths: 'ADsP · Python 분석 프로젝트 · 엑셀', question: '전문대 출신으로 데이터 직무 포트폴리오를 준비하는 방법' }, preview: '데이터 분석 프로젝트를 포트폴리오로 정리하고 싶어요.', time: '11.24', unread: 0, favorite: true, messages: [
      { id: 1, from: 'them', text: '전문대 산업경영공학과 재학생입니다. 데이터 분석 프로젝트를 포트폴리오로 정리할 때 어떤 점을 강조하면 좋을까요?', time: '11.24' },
      { id: 2, from: 'me', text: '분석 목적, 데이터 전처리, 사용한 도구, 분석 결과와 실제 제안까지 흐름이 보이도록 정리하면 좋아요.', time: '11.24' }
    ]},
    { id: 4, name: '정다은', role: '취업준비생 | 보험사 상품개발·계리', studentProfile: { name: '정다은', school: '수도권 대학 수학과', grade: '4학년', gpa: '3.9 / 4.5', target: '보험사 상품개발·계리', strengths: '통계 프로젝트 · 보험 관련 자격 공부', question: '계리·상품개발 직무에 필요한 전공 역량과 자격증' }, preview: '계리 직무 준비에 필요한 역량이 궁금합니다.', time: '11.22', unread: 0, favorite: false, messages: [
      { id: 1, from: 'them', text: '보험사 상품개발·계리 직무를 준비 중입니다. 전공 외에 어떤 역량을 더 갖추면 좋을까요?', time: '11.22' },
      { id: 2, from: 'me', text: '통계 기반 문제 해결력과 보험 상품 구조에 대한 이해를 함께 쌓고, 프로젝트로 보여주는 것을 추천해요.', time: '11.22' }
    ]}
  ]);
  useEffect(() => {
    if (chatView === 'room') chatMessagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
  }, [chatView, selectedChatId, chatRooms, mentorChatRooms]);
  const [communityCategory, setCommunityCategory] = useState('전체');
  const [communityActivity, setCommunityActivity] = useState('게시글');
  const [communitySort, setCommunitySort] = useState('최신글');
  const [communitySearch, setCommunitySearch] = useState('');
  const [selectedCommunityPostId, setSelectedCommunityPostId] = useState(null);
  const [communityCommentDraft, setCommunityCommentDraft] = useState('');
  const [communityComments, setCommunityComments] = useState({
    1: [
      { id: 11, author: '취업준비중', role: '경영학과', text: '저는 기업 분석이랑 직무 경험 질문 위주로 준비했어요!', date: '2시간 전', mine: false, likes: 2 },
      { id: 12, author: '오늘도성장', role: '직장인', text: '지원하는 회사의 최근 사업과 인재상을 꼭 확인해 보세요.', date: '1시간 전', mine: false, likes: 4 },
      { id: 13, author: '취뽀하자', role: '생산 신입', text: '답변 감사합니다! 참고해서 준비해 볼게요.', date: '방금 전', mine: true, likes: 0 }
    ],
    2: [
      { id: 21, author: '커리어메이트', role: '취업 준비생', text: '정말 축하드려요! 어떤 부분을 가장 중점적으로 준비하셨나요?', date: '4일 전', mine: false, likes: 3 },
      { id: 22, author: 'Career와 Naw', role: '취업 준비생', text: '직무 분석과 경험 정리를 가장 많이 했어요.', date: '3일 전', mine: true, likes: 1 }
    ],
    3: [
      { id: 31, author: '금융취준생', role: '경영학과', text: '금융권은 경제·경영 기초와 NCS를 같이 준비하면 좋아요.', date: '3시간 전', mine: false, likes: 5 }
    ],
    4: [
      { id: 41, author: '첫출근러', role: '신입사원', text: '출근 동선이랑 복장, 필요한 서류를 미리 확인해 두세요!', date: '어제', mine: false, likes: 2 }
    ],
    103: [
      { id: 1031, author: '이서연', role: '취업준비생 · 산업경영공학과', text: '저도 비슷한 활동을 찾아보고 있어요. 실제로 참여해 본 분들의 후기도 궁금합니다!', date: '방금 전', mine: true, likes: 0 }
    ]
  });
  const [showPostEditor, setShowPostEditor] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('취업 Q&A');
  const [communityPosts, setCommunityPosts] = useState([
    { id: 101, audience: '취준생', category: '취업 Q&A', title: '서비스 기획 포트폴리오, 첫 프로젝트는 어떻게 시작하셨나요?', author: '이서연', role: '취업준비생 · 산업경영공학과', date: '20분 전', views: 46, comments: 8, likes: 12, content: '서비스 기획 직무를 준비하고 있는데 아직 실무 경험이 없어서 포트폴리오를 어떻게 시작해야 할지 고민입니다. 기존 서비스를 분석해 개선안을 만드는 방식도 괜찮을까요? 준비하셨던 분들의 조언 부탁드려요!', mine: true, liked: false, saved: false, commented: false },
    { id: 102, audience: '취준생', category: '스펙·자격증', title: 'SQLD와 ADsP 중 어떤 자격증을 먼저 준비하는 게 좋을까요?', author: '데이터취준생', role: '통계학과 · 졸업예정', date: '1시간 전', views: 82, comments: 14, likes: 9, content: '데이터 분석 직무를 목표로 하고 있습니다. SQL은 기초 문법을 공부한 상태인데 두 자격증의 난이도와 실무 활용도를 비교해 주실 수 있을까요?', mine: false, liked: true, saved: false, commented: false },
    { id: 103, audience: '취준생', category: '대외활동', title: '기획 직무에 도움이 되는 대외활동이나 공모전 추천해 주세요!', author: '차근차근취업', role: '경영학과 · 2학년', date: '2시간 전', views: 67, comments: 7, likes: 7, content: '기획·마케팅 분야에 관심이 생겨 관련 경험을 쌓고 싶어요. 단순 서포터즈보다 직접 기획하고 결과물을 만들어 볼 수 있는 활동을 찾고 있습니다.', mine: false, liked: false, saved: false, commented: true },
    { id: 104, audience: '취준생', category: '취업 Q&A', title: '첫 인턴 지원인데 자기소개서 경험 문항이 막막해요', author: '인턴도전중', role: '대학교 4학년', date: '3시간 전', views: 103, comments: 11, likes: 15, content: '직무 관련 인턴 경험은 없고 팀 프로젝트와 교내 활동만 있습니다. 이런 경험도 직무 역량으로 연결해서 작성할 수 있을까요? 실제 작성 팁이 궁금합니다.', mine: false, liked: false, saved: true, commented: false },
    { id: 105, audience: '취준생', category: '합격 후기', title: '중견기업 서류 합격했어요! 준비 과정 공유합니다', author: '오늘은합격', role: '취준생 · 경영학과', date: '어제', views: 214, comments: 19, likes: 31, content: '직무 경험을 중심으로 프로젝트에서 맡은 역할과 수치로 설명할 수 있는 결과를 정리했어요. 기업별 사업보고서와 채용 공고를 읽고 지원동기를 구체화한 것도 도움이 됐습니다. 궁금한 점은 댓글로 남겨 주세요!', mine: false, liked: true, saved: false, commented: false },
    { id: 106, audience: '취준생', category: '일상', title: '취업 준비하면서 하루 공부 루틴 어떻게 관리하세요?', author: '꾸준히한걸음', role: '취준생', date: '어제', views: 91, comments: 17, likes: 10, content: '자격증 공부와 포트폴리오, 채용 공고 확인을 병행하다 보니 하루가 금방 지나가네요. 다들 주간 계획표나 스터디를 활용하시나요?', mine: false, liked: false, saved: true, commented: false },
    { id: 1, audience: '현직자', category: '합격 팁', title: '네이버 서비스 기획 직무 면접에서 중요하게 본 점', author: '이서연', role: '현직자 · 네이버 서비스기획팀', date: '3일 전', views: 128, comments: 12, likes: 7, content: '서비스 기획 면접에서는 예쁜 화면보다 어떤 사용자 문제를 발견했고, 어떤 데이터를 근거로 해결안을 선택했는지 설명하는 것이 중요했습니다. 문제 정의 → 가설 → 지표 → 개선안 → 기대 효과 순서로 프로젝트를 정리해 보세요.', mine: false, liked: false, saved: false, commented: false },
    { id: 2, audience: '현직자', category: '합격 팁', title: '데이터 분석 프로젝트를 포트폴리오로 만드는 방법', author: '박서연', role: '현직자 · IT 플랫폼 데이터팀', date: '5일 전', views: 300, comments: 20, likes: 18, content: '분석 도구를 나열하기보다 분석 목적, 데이터 수집·전처리, 핵심 지표, 발견한 인사이트, 실행 가능한 제안까지 연결해 보여주세요.', mine: false, liked: false, saved: true, commented: true },
    { id: 3, audience: '현직자', category: '합격 팁', title: '기획 포트폴리오에 꼭 담아야 할 5가지', author: '최유나', role: '현직자 · 플랫폼 서비스기획', date: '4시간 전', views: 135, comments: 9, likes: 5, content: '프로젝트 배경, 타깃 사용자, 문제 정의, 본인의 기여도, 결과와 회고를 구체적으로 적어야 합니다. 팀 프로젝트라면 본인이 직접 결정하고 실행한 부분을 분리해서 설명하세요.', mine: true, liked: false, saved: false, commented: true },
    { id: 4, audience: '현직자', category: '직장생활', title: '서비스 기획자가 개발·디자인 조직과 협업하는 방법', author: '정다은', role: '현직자 · IT 서비스 운영', date: '어제', views: 180, comments: 16, likes: 11, content: '기획 의도와 사용자 문제, 우선순위를 먼저 공유하고 요구사항을 명확하게 문서화하면 협업 과정의 오해를 줄일 수 있습니다.', mine: false, liked: true, saved: false, commented: false }
  ]);
  const [noticeCategory, setNoticeCategory] = useState('전체');
  const [inquiryType, setInquiryType] = useState('');
  const [inquiryTitle, setInquiryTitle] = useState('');
  const [inquiryContent, setInquiryContent] = useState('');
  const [inquiryFile, setInquiryFile] = useState(null);
  const [inquiries, setInquiries] = useState([
    { id: 1, title: '로그인 오류 문의', date: '2026. 11. 10', status: '답변 대기', type: '이용/가입' },
    { id: 2, title: '이용 권한 관련 문의', date: '2026. 11. 08', status: '답변 대기', type: '이용/가입' },
    { id: 3, title: '결제 오류 문의', date: '2026. 11. 05', status: '답변 대기', type: '결제/환불' }
  ]);
  const [inquiryFilter, setInquiryFilter] = useState('전체');
  const [openFaq, setOpenFaq] = useState(-1);
  const [faqCategory, setFaqCategory] = useState('전체');
  const [reportType, setReportType] = useState('');
  const [reportTarget, setReportTarget] = useState('');
  const [reportContent, setReportContent] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { from: 'support', text: '고객센터 상담원이에요! 무엇을 도와드릴까요?', time: '10:24' }
  ]);
  const [form, setForm] = useState({
    id: '', name: '', phone: '', birth: '', email: '', password: '',
    passwordConfirm: '', university: '인덕대학교', major: '산업경영공학과',
    grade: '2학년', gpa: '누적 평균 4.01 / 4.5 (3학기 기준) · 직전 학기 4.36 / 4.5',
    graduation: '2028년 2월 졸업 예정',
    certificates: '보유 자격증: 추가 확인 후 등록 · 취득 목표: 정보처리산업기사',
    skills: 'Excel(수업·실습) · Minitab(품질관리 분석 실습) · Python(빅데이터 분석 학습) · 데이터 분석 기초',
    activities: '한국교통안전공단 AI 청년자문단 팀장: AI 기반 교통안전 서비스 개선 아이디어 제안 및 팀 활동 주도\n다운복지관 대외활동 부회장·총무(1년): 프로그램 기획·운영 및 봉사활동 조율\n교내 일자리센터 근로학생: 취업지원 프로그램 운영 보조, 행사 및 행정 업무 지원\n지역문제해결 메이커톤: 지역 문제 발굴 및 해결 아이디어 기획·팀 프로젝트 참여\n교내 지역사회협력 서포터즈: 지역사회 연계 프로그램 및 홍보 활동\n그룹바이 AI 서포터즈: AI 서비스 관련 콘텐츠·홍보 활동\n빅이슈 코리아 빅터팬 9기: 사회적 이슈 관련 콘텐츠 기획 및 홍보 활동',
    volunteering: '다운복지관 연계 봉사활동 및 지역사회 프로그램 참여 · 교내외 지역사회 협력 활동',
    desiredJob: '서비스 기획 · IT/플랫폼 기획 · 데이터 분석',
    desiredCompany: '서울 소재 중견기업 중심 · IT·플랫폼·AI 산업',
    motivation: '산업경영공학을 전공하며 데이터와 프로세스를 바탕으로 문제를 분석하고 개선하는 과정에 관심을 갖게 되었습니다. 교내외 프로젝트와 서포터즈, 일자리센터 근로 경험을 통해 다양한 사람들과 협업하고 필요한 정보를 정리해 실행으로 연결하는 역량을 길렀습니다. 앞으로는 사용자 관점과 데이터 분석을 함께 활용하는 IT 서비스 기획자로 성장하고자 합니다.',
    goal: '단기적으로는 IT·플랫폼 기업의 서비스 기획 또는 데이터 분석 관련 인턴·신입 직무에 도전해 실무 경험을 쌓고 싶습니다. 장기적으로는 데이터와 AI를 활용해 사용자 문제를 해결하는 서비스 기획 전문가로 성장하고, 실무 경험과 함께 학사 학위 취득도 이어가고자 합니다.',
    strength: '팀장 및 부회장·총무 경험을 통해 일정 조율과 역할 분담, 협업 커뮤니케이션을 경험했습니다. 문제를 구조화하고 필요한 정보를 정리하는 편이며, 부족한 데이터 분석·개발 역량은 수업과 실습, 프로젝트를 통해 꾸준히 보완하고 있습니다.',
    salary: '', currentCompany: '',
    previousCompany: '', experience: '', mentoring: '예'
  });

const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  // 현재 프로젝트는 데모 화면이며 실제 인증 서버와 연결되어 있지 않습니다.
  // 아래 처리는 현재 화면의 데모 회원 정보를 초기화하고 로그인 화면으로 이동합니다.
  const handleDemoAccountDeletion = () => {
    setShowDeleteAccountModal(false);
    setShowLogoutModal(false);
    setForm(prev => ({
      ...prev,
      id: '', name: '', phone: '', birth: '', email: '', password: '', passwordConfirm: ''
    }));
    setUserType('');
    setPlan('Free');
    setMentorVerificationStatus('미제출');
    setVerificationFiles({ employment: null, graduation: null, transcript: null });
    setActiveTab('홈');
    setScreen('login');
    alert('데모 회원 탈퇴가 처리되었습니다. 로그인 화면으로 이동합니다.');
  };

  const updateVerificationFile = (key, file) => setVerificationFiles(prev => ({...prev, [key]: file || null}));
  const prepareMentorDemoProfile = () => setForm(prev => ({
    ...prev,
    name: prev.name || '이서연', university: prev.university || '인덕대학교',
    major: prev.major || '산업경영공학과', grade: prev.grade || '졸업', gpa: prev.gpa || '4.1 / 4.5',
    certificates: prev.certificates || 'SQLD, 컴퓨터활용능력 1급, 정보처리기사',
    activities: prev.activities || 'AI 서비스 기획 프로젝트, 데이터 분석 공모전, 대학생 서포터즈',
    volunteering: prev.volunteering || '지역사회 교육 봉사활동',
    desiredJob: prev.desiredJob || '서비스 기획 / 데이터 분석', desiredCompany: prev.desiredCompany || 'IT·플랫폼 기업',
    motivation: prev.motivation || '데이터를 바탕으로 사용자 문제를 발견하고 더 나은 서비스를 만드는 일에 관심이 있습니다.',
    goal: prev.goal || '사용자 중심의 서비스를 기획하고 데이터 기반 의사결정을 이끄는 기획자로 성장하고 싶습니다.',
    strength: prev.strength || '협업과 문제 해결 능력이 강점이며, 프로젝트 회고와 꾸준한 학습으로 부족한 점을 보완하고 있습니다.',
    salary: prev.salary || '301~350만원', currentCompany: prev.currentCompany || '네이버 · 서비스기획팀',
    previousCompany: prev.previousCompany || '네이버 · 서비스기획 직무 합격',
    experience: prev.experience || '네이버 서비스 기획팀에서 사용자 데이터 분석과 서비스 개선을 담당하고 있습니다. 사용자 유입 경로, 주요 기능별 이용률, 전환율 및 이탈 구간을 분석해 사용자 행동을 파악하고, 분석 결과를 바탕으로 서비스 개선 과제와 우선순위를 도출합니다.\n\n신규 기능과 기존 기능 개선 프로젝트에서는 사용자 요구사항과 시장 동향을 조사하고, 서비스 정책·화면 흐름·기능별 요구사항을 정의합니다. 기획안을 개발·디자인·운영 조직과 조율해 실제 서비스에 반영하고, 배포 후에는 핵심 지표와 사용자 피드백을 확인해 개선 효과를 점검합니다.\n\n멘토링에서는 서비스 기획 직무의 실제 업무 프로세스, 사용자 문제 정의, KPI 설계, 데이터 분석 결과 해석, 기획서와 요구사항 정의서 작성, 포트폴리오 구성 및 IT 플랫폼 기업 면접 준비를 구체적으로 도와드릴 수 있습니다.',
    mentoring: prev.mentoring || '예'
  }));
  const jobs = [
    { id: 1, company: '(주) 삼성전자', title: '마케팅 신입 채용', location: '서울', type: '신입', deadline: 'D-3' },
    { id: 2, company: '(주) SK 하이닉스', title: '반도체 신입 채용', location: '경기', type: '신입', deadline: 'D-20' },
    { id: 3, company: '(주) 삼양식품', title: '영업 관리 인턴', location: '서울', type: '인턴', deadline: 'D-10' },
    { id: 4, company: '네이버(주)', title: '서비스 기획 체험형 인턴', location: '경기', type: '인턴', deadline: 'D-7' },
    { id: 5, company: '(주) 카카오', title: '데이터 분석 신입사원 채용', location: '경기', type: '신입', deadline: 'D-14' },
    { id: 6, company: '한국주택금융공사', title: '2027년 체험형 청년인턴', location: '부산', type: '인턴', deadline: 'D-18' },
    { id: 7, company: '(주) 토스', title: 'Product Operations 인턴', location: '서울', type: '인턴', deadline: 'D-5' },
    { id: 8, company: 'CJ올리브영(주)', title: '온라인 서비스 운영 신입', location: '서울', type: '신입', deadline: 'D-12' },
    { id: 9, company: 'KB국민은행', title: '디지털·데이터 부문 신입 채용', location: '서울', type: '신입', deadline: 'D-21' },
    { id: 10, company: '(주) 우아한형제들', title: '사업기획 인턴', location: '서울', type: '인턴', deadline: 'D-9' },
    { id: 11, company: '한국관광공사', title: '일반직 신입 채용', location: '강원', type: '신입', deadline: 'D-16' },
    { id: 12, company: '(주) LG CNS', title: 'DX 서비스 기획 신입', location: '서울', type: '신입', deadline: 'D-11' }
  ];
  const experiencedJobs = jobs.map((job,i)=>({
    ...job, type:'경력직',
    title:['서비스 기획 경력 채용','데이터 분석 경력직','프로덕트 매니저 경력 채용','플랫폼 서비스 기획 경력직','사업 전략·기획 경력직','IT 프로젝트 매니저 경력직','Product Operations 경력직','서비스 운영 기획 경력직','디지털 전략 경력직','커머스 기획 경력직','데이터 기반 사업기획 경력직','DX 서비스 기획 경력직'][i] || job.title,
    deadline:['D-5','D-8','D-12','D-9','D-14','D-6','D-11','D-4','D-18','D-7','D-10','D-15'][i],
    career:['3년 이상','2년 이상','5년 이상','3년 이상','4년 이상','3년 이상','2년 이상','3년 이상','5년 이상','3년 이상','4년 이상','3년 이상'][i],
    salary:['협의','4,500~6,000만원','5,500~7,500만원','협의','5,000~7,000만원','4,500~6,500만원','4,000~5,800만원','4,200~6,000만원','6,000~8,000만원','4,500~6,500만원','5,000~7,000만원','4,500~6,500만원'][i],
    description:`${job.company}에서 서비스 전략 수립과 제품 개선을 주도할 경력직 인재를 모집합니다. 사용자 문제를 정의하고 데이터 기반 개선안을 도출하며, 유관 부서와 협업해 서비스 성과를 높이는 역할입니다.`,
    responsibilities:['서비스 이용 데이터 및 시장 동향 분석','사용자 요구사항 정의 및 개선 과제 발굴','기능 정책·화면 흐름·요구사항 문서화','개발·디자인·운영 조직과 프로젝트 협업'],
    qualifications:['관련 직무 경력 및 프로젝트 수행 경험','데이터 기반 문제 해결 및 문서화 역량','유관 부서와 원활한 커뮤니케이션 능력'],
    preferred:['IT 플랫폼 또는 커머스 서비스 경험','SQL·Excel 등 데이터 분석 도구 활용 경험','서비스 출시 및 개선 프로젝트 경험']
  }));
  const jobsForMode = userType === '합격생 / 현직자' ? experiencedJobs : jobs;
  const filteredJobs = jobsForMode.filter(job => `${job.company} ${job.title} ${job.location}`.toLowerCase().includes(search.toLowerCase()));
  // 2026.12.13 확인한 실제 채용공고 스냅샷. 공고 마감/변경 여부는 지원 페이지에서 재확인.
  const featuredJobs = userType === '합격생 / 현직자'
    ? [
        { id: 9911, company: '위시스트', title: '[스니핏] 서비스 기획자', location: '서울 관악구', type: '신입-경력 3년', deadline: '상시채용', career: '신입~3년', salary: '공고 확인', description: 'SNS 마케터를 위한 레퍼런스 탐색·수집·활용 서비스의 제품 기획 포지션입니다. 고객 니즈와 데이터를 바탕으로 제품 개선을 진행합니다.', responsibilities: ['고객 의견과 사용자 행동 데이터 분석','서비스 개선 가설 및 실험 기획','요구사항·정책·User Flow 설계','디자인·개발 조직과 협업'], qualifications: ['문제를 구조화하고 근거를 바탕으로 판단할 수 있는 분','데이터를 해석하고 인사이트를 도출할 수 있는 분'], preferred: ['제품팀 협업 및 서비스 출시 경험'], applicationUrl: 'https://www.wanted.co.kr/wd/385611' },
        { id: 9912, company: '세이브더칠드런', title: '[서비스기획팀] IT 서비스 기획 담당', location: '서울', type: '경력직·계약직', deadline: 'D-10', career: '3년 이상', salary: '공고 확인', description: '기관 홈페이지와 온라인 채널의 IT 서비스 기획 및 개선 프로젝트를 담당합니다.', responsibilities: ['IT 서비스 구축·개선 프로젝트 관리','요구사항 정의 및 서비스 기획·설계','외부 파트너사 협업 및 관리','Google Analytics 기반 데이터 분석'], qualifications: ['IT 서비스 운영·개선·구축 프로젝트 경험','서비스 기획·설계 및 PM/PL 경험'], preferred: ['생성형 AI 및 Figma·Slack 활용'], applicationUrl: 'https://zighang.com/recruitment/80c14a65-ea91-420c-b4db-1c89fa6ea80e' }
      ]
    : [
        { id: 9901, company: '크림하우스㈜', title: '[2026 하반기] App/Web 서비스 기획자 신입 채용', location: '서울 영등포구', type: '신입·정규직', deadline: '12/31 마감', career: '신입', salary: '회사 내규', description: 'App/Web 서비스 기획자를 모집합니다. 초대졸 이상 지원 가능하며 포트폴리오 제출이 필요합니다.', responsibilities: ['App/Web 서비스 기획 업무'], qualifications: ['신입 지원 가능','초대졸 이상'], preferred: ['엑셀 및 문서작성 역량'], applicationUrl: 'https://www.jobkorea.co.kr/Recruit/GI_Read/50318900' },
        { id: 9902, company: 'NAVER', title: 'NAVER Global Internship, Summer 2027', location: '공고에서 근무지 확인', type: '신입·인턴', deadline: '2027.01.18 마감', career: '신입', salary: '공고 확인', description: '네이버 공식 채용 페이지에 게시된 2027년 여름 글로벌 인턴십 공고입니다. 모집 직무와 지원 조건은 공식 공고에서 확인해 주세요.', responsibilities: ['모집 직무별 상이'], qualifications: ['세부 지원 자격은 공식 공고 확인'], preferred: [], applicationUrl: 'https://recruit.navercorp.com/rcrt/list.do?lang=ko' },
        { id: 9903, company: '케이디엘㈜', title: '[2026년] 웹기획 신입사원 채용', location: '서울 영등포구', type: '신입·계약직', deadline: '12/14 마감', career: '신입', salary: '공고 확인', description: '서울 근무 웹기획 신입 채용공고입니다. 계약 형태와 상세 조건은 지원 페이지에서 확인해 주세요.', responsibilities: ['웹기획 관련 업무'], qualifications: ['신입 지원 가능','학력무관'], preferred: [], applicationUrl: 'https://www.jobplanet.co.kr/job/search?posting_ids%5B%5D=1901823' }
      ];
  const toggleSave = id => setSavedJobs(prev =>
    prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
  );
  
  const goBack = fallback => <button className="back-button" onClick={() => setScreen(fallback)}><ArrowLeft size={20} /> 뒤로</button>;

  const SupportShell = ({ title, children, breadcrumb = 'My Page > 고객센터', backScreen = 'support' }) => (
    <div className="app support-app">
      <header className="top-header">
        <button className="brand" onClick={() => { setScreen('home'); setActiveTab('홈'); }}>
          <span className="brand-symbol small-symbol">↗</span>
          <span>CareerNav<small>커리어 길잡이</small></span>
        </button>
        <button className="notification" onClick={() => alert('새로운 알림이 없습니다.')}><Bell size={21}/></button>
      </header>
      <nav className="category-nav">
        {['필수 스펙','합격자 데이터','AI','비용관리','채용공고'].map(x =>
          <button key={x} onClick={() => { setScreen('home'); setActiveTab(x); }}>{x}</button>
        )}
      </nav>
      <main className="main-content support-content">
        <div className="support-title-row">
          <button className="support-back" onClick={() => setScreen(backScreen)} aria-label="이전 화면으로 돌아가기"><ArrowLeft size={21}/></button>
          <div><div className="support-breadcrumb">{breadcrumb}</div><h1>{title}</h1></div>
        </div>
        {children}
      </main>
      <nav className="bottom-nav">
        {[
          { name: '홈', icon: Home }, { name: '채팅', icon: MessageCircle },
          { name: '커뮤니티', icon: Users }, { name: '이력서', icon: FileText },
          { name: 'MY', icon: UserRound }
        ].map(({name, icon: Icon}) =>
          <button className={name === 'MY' ? 'active' : ''} key={name} onClick={() => {
            setScreen('home'); setActiveTab(name);
          }}><Icon size={20}/><span>{name}</span></button>
        )}
      </nav>
    </div>
  );

  const JobCard = ({ job }) => (
    <article className="job-card">
      <div className="company-logo"><Building2 size={23} /></div>
      <button className="job-info job-info-button" onClick={() => {
        setSelectedJob(job);
        setRecentViewedJobs(prev => [{ ...job, viewedAt: '방금 전' }, ...prev.filter(item => item.id !== job.id)]);
        setScreen('job-detail');
      }}>
        <span className="company-name">{job.company}</span>
        <h3>{job.title}</h3>
        <div className="job-meta"><span><MapPin size={12} /> {job.location}</span><span>{job.type}</span><b>{job.deadline}</b></div>
      </button>
      <button className={`bookmark ${savedJobs.includes(job.id) ? 'saved' : ''}`} onClick={() => toggleSave(job.id)} aria-label="관심 공고 저장">
        <Bookmark size={20} fill={savedJobs.includes(job.id) ? 'currentColor' : 'none'} />
      </button>
    </article>
  );


  if (screen === 'splash') return (
    <div className="splash-screen" onClick={() => setScreen('login')}>
      <div className="brand-symbol large">↗</div>
      <h1>CareerNav</h1><p>커리어의 시작, 커리어 길잡이</p>
      <button onClick={() => setScreen('login')}>시작하기 <ArrowRight size={17} /></button>
      <small>화면을 눌러 시작하세요</small>
    </div>
  );

  if (screen === 'login') return (
    <AuthShell>
      <h1>로그인</h1><p className="muted">CareerNav에 오신 것을 환영합니다.</p>
      <Field label="아이디" value={form.id} onChange={v => update('id', v)} placeholder="아이디를 입력하세요" />
      <Field label="비밀번호" value={form.password} onChange={v => update('password', v)} placeholder="비밀번호를 입력하세요" type="password" />
      <label className="remember"><input type="checkbox" /> 아이디 저장</label>
      <button className="primary-button" onClick={() => { setUserType('취업준비생'); setActiveTab('홈'); setScreen('home'); }}>취준생 로그인</button>
      <button className="experienced-login-button" onClick={() => { setUserType('합격생 / 현직자'); prepareMentorDemoProfile(); setActiveTab('홈'); setScreen('home'); }}>현직자 로그인 <BriefcaseBusiness size={16} /></button>
      <button className="admin-demo-button" onClick={() => { setUserType('관리자'); setActiveTab('관리자'); setAdminSection('대시보드'); setScreen('home'); }}>관리자 로그인 <ShieldCheck size={16} /></button>
      <p className="admin-demo-caption">관리자 전용 화면으로 로그인합니다.</p>
      <div className="social-title">소셜 로그인</div>
      <div className="social-row"><button onClick={() => setScreen('home')}>카카오</button><button onClick={() => setScreen('home')}>Google</button><button onClick={() => setScreen('home')}>Naver</button><button onClick={() => setScreen('home')}>Apple</button></div>
      <div className="auth-links">
        <button onClick={() => { setUserType(''); setScreen('signup'); }}>회원가입</button>
        <button onClick={() => alert('아이디 찾기는 다음 단계에서 연결합니다.')}>아이디 찾기</button>
        <button onClick={() => alert('비밀번호 찾기는 다음 단계에서 연결합니다.')}>비밀번호 찾기</button>
      </div>
      {userType === '합격생 / 현직자' && mentorVerificationStatus !== '미제출' && <button className="verification-login-link" onClick={() => setScreen('verification-pending')}>현직자 인증 심사 현황 확인</button>}
    </AuthShell>
  );

  if (screen === 'signup') return (
    <AuthShell>
      <div className="screen-heading">{goBack('login')}<h1>회원가입</h1><p className="muted">계정 정보를 입력해 주세요.</p></div>
      <Field label="아이디" value={form.id} onChange={v => update('id', v)} placeholder="아이디 입력" required />
      <Field label="이름" value={form.name} onChange={v => update('name', v)} placeholder="이름 입력" required />
      <Field label="전화번호" value={form.phone} onChange={v => update('phone', v)} placeholder="010-0000-0000" required />
      <Field label="생년월일" value={form.birth} onChange={v => update('birth', v)} placeholder="YYYYMMDD" required />
      <Field label="이메일" value={form.email} onChange={v => update('email', v)} placeholder="email@example.com" type="email" required />
      <Field label="비밀번호 (영문·숫자·특수문자 포함)" value={form.password} onChange={v => update('password', v)} type="password" required />
      <Field label="비밀번호 확인" value={form.passwordConfirm} onChange={v => update('passwordConfirm', v)} type="password" required />
      <label className="check-line"><input type="checkbox" required /> 개인정보 수집 및 이용 동의 (필수)</label>
      <label className="check-line"><input type="checkbox" /> 마케팅 수신 동의 (선택)</label>
      <button className="primary-button" onClick={() => {
        if (!form.id || !form.name || !form.phone || !form.birth || !form.email || !form.password || !form.passwordConfirm) return alert('아이디, 이름, 전화번호, 생년월일, 이메일, 비밀번호를 모두 입력해 주세요.');
        if (form.password !== form.passwordConfirm) return alert('비밀번호가 일치하지 않습니다.');
        setUserType('');
        setMentorVerificationStatus('미제출');
        setVerificationFiles({employment:null,graduation:null,transcript:null});
        setScreen('role');
      }}>회원가입 완료하고 다음 단계로</button>
    </AuthShell>
  );

  if (screen === 'role') return (
    <AuthShell>
      {goBack('signup')}<span className="eyebrow">회원가입 완료 · 추가 정보 입력</span><h1>어떤 서비스가 필요하신가요?</h1><p className="muted">계정 생성이 완료되었습니다. 맞춤형 서비스를 제공하기 위해 회원 유형을 선택하고 설문을 작성해 주세요.</p>
      <button className={`role-card ${userType === '취업준비생' ? 'selected' : ''}`} onClick={() => setUserType('취업준비생')}><GraduationCap size={36}/><b>취준생</b><small>맞춤 커리어 로드맵 및 스펙 진단</small></button>
      <button className={`role-card ${userType === '합격생 / 현직자' ? 'selected' : ''}`} onClick={() => { setUserType('합격생 / 현직자'); prepareMentorDemoProfile(); }}><BriefcaseBusiness size={36}/><b>합격생 / 현직자</b><small>합격 수기 공유 및 선배 멘토링</small></button>
      <button className="primary-button" disabled={!userType} onClick={() => { if (userType === '합격생 / 현직자') prepareMentorDemoProfile(); setScreen(userType === '취업준비생' ? 'student-survey' : 'mentor-survey'); }}>설문조사 시작하기</button>
    </AuthShell>
  );

  if (screen === 'student-survey' || screen === 'resume-edit') return (
    <AuthShell>
      <div className="survey-screen">
        <div className="survey-topline">{goBack(screen === 'resume-edit' ? 'home' : 'role')}<span>{screen === 'resume-edit' ? '내 이력서 수정' : '취준생 설문조사'}</span><small>{screen === 'resume-edit' ? '내 정보' : '1 / 2'}</small></div>
        <div className="survey-progress"><span style={{width:'50%'}}/></div>
        <h1>{screen === 'resume-edit' ? '내 이력서 수정' : '취준생 설문조사'}</h1>
        <p className="muted">{screen === 'resume-edit' ? '회원가입 때 작성한 내 이력서 정보만 수정할 수 있어요.' : '맞춤형 커리어 진단을 위해 아래 정보를 입력해 주세요.'}</p>
        {screen !== 'resume-edit' && <label className="field"><span>이력서 첨부 <small>(선택)</small></span><input type="file" accept=".pdf,.doc,.docx"/></label>}
        <Field label="대학교 / 학교" value={form.university} onChange={v => update('university', v)} placeholder="학교명을 입력해 주세요." required />
        <Field label="학과" value={form.major} onChange={v => update('major', v)} placeholder="학과명을 입력해 주세요." required />
        <Field label="학년" value={form.grade} onChange={v => update('grade', v)} placeholder="예: 2학년" required />
        <Field label="학점 (누적 / 직전 학기)" value={form.gpa} onChange={v => update('gpa', v)} placeholder="예: 누적 4.0 / 4.5 · 직전 학기 4.2 / 4.5" required />
        <Field label="졸업 예정" value={form.graduation} onChange={v => update('graduation', v)} placeholder="예: 2028년 2월 졸업 예정" />
        <Field label="보유 자격증 및 취득 목표" value={form.certificates} onChange={v => update('certificates', v)} placeholder="취득한 자격증과 준비 중인 자격증" />
        <Field label="보유 역량 및 활용 도구" value={form.skills} onChange={v => update('skills', v)} placeholder="활용 가능한 프로그램과 역량" />
        <Field label="대외활동" value={form.activities} onChange={v => update('activities', v)} placeholder="대외활동 및 프로젝트 경험" />
        <Field label="봉사활동" value={form.volunteering} onChange={v => update('volunteering', v)} placeholder="봉사활동 경험 (없으면 없음)" />
        <Field label="희망 직무" value={form.desiredJob} onChange={v => update('desiredJob', v)} placeholder="희망 직무 또는 아직 모르겠음" required />
        <Field label="희망 기업" value={form.desiredCompany} onChange={v => update('desiredCompany', v)} placeholder="희망 기업 또는 아직 모르겠음" required />
        <Field label="자기소개 및 지원동기" value={form.motivation} onChange={v => update('motivation', v)} placeholder="나를 소개하고 지원동기를 작성해 주세요." />
        <Field label="직무를 통해 이루고 싶은 비전" value={form.goal} onChange={v => update('goal', v)} placeholder="직무를 통해 이루고 싶은 목표" />
        <Field label="본인의 강점 및 약점 극복 방법" value={form.strength} onChange={v => update('strength', v)} placeholder="강점과 약점, 극복 방법을 작성해 주세요." />
        {userType === '합격생 / 현직자' && <>
          <Field label="현재 재직 중인 기업 및 부서" value={form.currentCompany} onChange={v => update('currentCompany', v)} placeholder="기업명 / 부서명" required />
          <Field label="합격 기업 및 직무" value={form.previousCompany} onChange={v => update('previousCompany', v)} placeholder="합격 기업 / 직무" />
          <Field label="연봉 (세후)" value={form.salary} onChange={v => update('salary', v)} placeholder="연봉 구간" />
          <Field label="주요 경력 및 실무 경험" value={form.experience} onChange={v => update('experience', v)} placeholder="담당 업무와 주요 성과" />
        </>}
        <button className="primary-button" onClick={() => setScreen(screen === 'resume-edit' ? 'home' : 'plan')}>{screen === 'resume-edit' ? '이력서 수정 완료' : '설문 완료하고 다음으로'}</button>
        {screen !== 'resume-edit' && <button className="text-button" onClick={() => setScreen('plan')}>나중에 작성하기</button>}
      </div>
    </AuthShell>
  );

  if (screen === 'mentor-survey') return (
    <AuthShell>
      <div className="survey-screen">
        <div className="survey-topline">{goBack('role')}<span>합격생 / 현직자 설문</span><small>1 / 2</small></div>
        <div className="survey-progress"><span style={{width:'50%'}}/></div>
        <h1>합격생 / 현직자 스펙 데이터</h1>
        <p className="muted">합격 경험과 경력 정보를 입력해 주세요.</p>
        <Field label="대학교" value={form.university} onChange={v => update('university', v)} placeholder="대학교명을 입력해 주세요." required />
        <Field label="학과" value={form.major} onChange={v => update('major', v)} placeholder="학과명을 입력해 주세요." required />
        <Field label="학점" value={form.gpa} onChange={v => update('gpa', v)} placeholder="예: 4.2 / 4.5" required />
        <label className="field"><span>연봉 (세후) *</span><select value={form.salary} onChange={e => update('salary', e.target.value)} required><option value="">연봉 구간을 선택해 주세요.</option><option>200만원 이하</option><option>201~250만원</option><option>251~300만원</option><option>301~350만원</option><option>351만원 이상</option></select></label>
        <Field label="현재 근무 기업과 부서" value={form.currentCompany} onChange={v => update('currentCompany', v)} placeholder="현재 근무 중이 아니면 해당 없음" required />
        <Field label="합격한 기업과 부서" value={form.previousCompany} onChange={v => update('previousCompany', v)} placeholder="합격한 기업 및 부서 (이직 희망 시 이전 기업)" required />
        <Field label="보유 자격증" value={form.certificates} onChange={v => update('certificates', v)} placeholder="보유 자격증을 입력해 주세요." />
        <Field label="취업 점수 및 취업 후 소감" value={form.experience} onChange={v => update('experience', v)} placeholder="취업 준비 과정과 합격 후기를 작성해 주세요." />
        <Field label="대외활동" value={form.activities} onChange={v => update('activities', v)} placeholder="대외활동 및 프로젝트 경험" />
        <Field label="봉사활동" value={form.volunteering} onChange={v => update('volunteering', v)} placeholder="봉사활동 경험 (없으면 없음)" />
        <label className="field"><span>멘토링에 참여하시겠습니까? *</span><select value={form.mentoring} onChange={e => update('mentoring', e.target.value)}><option>예</option><option>아니요</option></select></label>
        <div className="verification-upload-section">
          <h2>현직자 인증 서류 제출</h2>
          <p>현직자 모드는 정확한 합격·재직 정보 확인을 위해 아래 서류 3종을 모두 제출해야 합니다.</p>
          <label className="field verification-file-field"><span>재직증명서 <b className="required">* 필수</b></span><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e=>updateVerificationFile('employment',e.target.files?.[0])} required/><small>{verificationFiles.employment?.name || 'PDF 또는 이미지 파일을 첨부해 주세요.'}</small></label>
          <label className="field verification-file-field"><span>졸업증명서 <b className="required">* 필수</b></span><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e=>updateVerificationFile('graduation',e.target.files?.[0])} required/><small>{verificationFiles.graduation?.name || 'PDF 또는 이미지 파일을 첨부해 주세요.'}</small></label>
          <label className="field verification-file-field"><span>성적증명서 <b className="required">* 필수</b></span><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e=>updateVerificationFile('transcript',e.target.files?.[0])} required/><small>{verificationFiles.transcript?.name || 'PDF 또는 이미지 파일을 첨부해 주세요.'}</small></label>
          <p className="verification-required-note">※ 재직증명서, 졸업증명서, 성적증명서 제출 및 관리자 승인 완료 후 현직자 서비스를 이용할 수 있습니다.</p>
        </div>
        <button className="primary-button" onClick={() => {
          if (!form.university || !form.major || !form.gpa || !form.salary || !form.currentCompany || !form.previousCompany) return alert('학교, 학과, 학점, 연봉, 현재 근무 기업 및 합격 기업 정보를 입력해 주세요.');
          if (!verificationFiles.employment || !verificationFiles.graduation || !verificationFiles.transcript) return alert('재직증명서, 졸업증명서, 성적증명서 3종을 모두 첨부해 주세요.');
          const docs = `재직증명서(${verificationFiles.employment.name}) · 졸업증명서(${verificationFiles.graduation.name}) · 성적증명서(${verificationFiles.transcript.name})`;
          setAdminReviewList(prev=>[{id:Date.now(),name:form.name || '신규 현직자',type:'합격생 / 현직자',docs,status:'검토 대기',files:{employment:verificationFiles.employment.name,graduation:verificationFiles.graduation.name,transcript:verificationFiles.transcript.name}},...prev]);
          setMentorVerificationStatus('검토 대기');
          setScreen('verification-pending');
        }}>인증 서류 제출 및 승인 요청</button>
      </div>
    </AuthShell>
  );

  if (screen === 'verification-pending') return (
    <AuthShell>
      <div className="verification-pending-screen">
        <div className="verification-pending-icon"><ShieldCheck size={34}/></div>
        <h1>현직자 인증 심사 중입니다</h1>
        <p>제출한 재직증명서, 졸업증명서, 성적증명서를 관리자가 확인하고 있습니다.</p>
        <div className="verification-status-card"><span>현재 승인 상태</span><b>{mentorVerificationStatus}</b></div>
        <p className="verification-required-note">승인 완료 후 현직자 서비스 이용 및 커뮤니티·멘토링 활동이 가능합니다. 승인 전에는 서비스를 이용할 수 없습니다.</p>
        {mentorVerificationStatus === '승인' ? <button className="primary-button" onClick={()=>setScreen('plan')}>승인 완료 · 다음 단계로</button> : <button className="outline-button full" onClick={()=>{const matched=adminReviewList.find(x=>x.name===form.name);if(matched?.status==='승인'){setMentorVerificationStatus('승인');alert('현직자 인증이 승인되었습니다. 다음 단계로 이동할 수 있습니다.');}else alert('아직 심사 중입니다. 관리자 승인 후 다시 확인해 주세요.');}}>승인 상태 확인</button>}
        <button className="text-button" onClick={()=>setScreen('login')}>로그인 화면으로</button>
      </div>
    </AuthShell>
  );

  if (screen === 'plan') return (
    <AuthShell>
      {goBack(userType === '취업준비생' ? 'student-survey' : 'mentor-survey')}<h1>구독료</h1><p className="muted">필요한 서비스를 선택해 주세요.</p>
      {[
        ['Free', '기본 커리어 서비스', '0원'],
        ['Chat', '채팅 업그레이드', '25,000원'],
        ['Plus', 'AI 검색 + AI 면접', '29,000원'],
        ['Pro', 'AI 기능 + 자세한 보고서 + 채팅', '49,000원']
      ].map(([name, desc, price]) => (
        <button key={name} className={`plan-card ${plan === name ? 'selected' : ''}`} onClick={() => setPlan(name)}>
          <span><b>CareerNav {name}</b><small>{desc}</small></span><strong>{price} / 월</strong>
        </button>
      ))}
      <p className="muted tiny">매월 자동 청구되며 언제든지 취소할 수 있습니다.</p>
      <button className="outline-button full" onClick={() => { setPlan('Free'); setScreen('home'); }}>Free 버전 사용하기</button>
      <button className="primary-button" onClick={() => setScreen('payment')}>{plan === 'Free' ? 'Free로 시작하기' : '결제하기'}</button>
    </AuthShell>
  );

  if (screen === 'payment') return (
    <AuthShell>
      {goBack('plan')}<h1>구독료 결제 방식</h1>
      <div className="payment-grid">
        {['간편 결제', '신용 / 체크 카드', '휴대폰 결제', '가상계좌'].map(item => (
          <button className={payment === item ? 'selected' : ''} onClick={() => setPayment(item)} key={item}>{item}</button>
        ))}
      </div>
      <p className="muted">선택한 결제 방식: {payment}</p>
      <label className="check-line"><input type="checkbox" /> 결제 내용을 확인했으며 결제에 동의합니다.</label>
      <button className="primary-button" onClick={() => setScreen(userType === '합격생 / 현직자' ? 'reward' : 'home')}>결제 완료 (시연용)</button>
      <p className="tiny muted">실제 결제는 PG사 연동이 필요합니다.</p>
    </AuthShell>
  );

  if (screen === 'reward') return (
    <AuthShell>
      {goBack('payment')}<h1>리워드 받을 방식 선택</h1>
      <div className="plan-card"><b>모바일 기프티콘</b><small>등록한 휴대폰 번호로 발송됩니다.</small></div>
      <Field label="휴대폰 번호" value={form.phone} onChange={v => update('phone', v)} placeholder="010-0000-0000" required />
      <Field label="배송 주소 (선택)" value={form.experience} onChange={v => update('experience', v)} placeholder="주소를 입력하세요" />
      <button className="primary-button" onClick={() => setScreen('home')}>확인</button>
    </AuthShell>
  );

  if (screen === 'settings') return (
    <AuthShell>
      <div className="screen-heading">{goBack('login')}<h1>설정</h1><p className="muted">CareerNav 이용 환경을 관리하세요.</p></div>
      <button className="feature-row" onClick={() => setScreen('easy-login')}>간편 로그인 연동 관리<ChevronRight /></button>
      <button className="feature-row" onClick={() => setScreen('notification-settings')}>알림 설정<ChevronRight /></button><p className="tiny muted settings-hint">맞춤 채용공고 · 멘토링 및 채팅 · 커뮤니티 활동 · 마케팅 및 혜택 수신 동의</p>
    </AuthShell>
  );

  if (screen === 'notification-settings') return (
    <AuthShell>
      <div className="screen-heading">{goBack('settings')}<h1>알림 설정</h1><p className="muted">받고 싶은 알림을 선택할 수 있어요.</p></div>
      <div className="notification-settings-card">
        <div className="notification-settings-group">
          <div className="notification-settings-heading"><b>서비스 알림</b><span>CareerNav 이용에 필요한 소식을 알려드려요.</span></div>
          {[
            {key:'jobAlerts', title:'맞춤 채용공고 알림', desc:'관심 직무와 조건에 맞는 새로운 채용공고'},
            {key:'mentoringChat', title:'멘토링 및 채팅 알림', desc:'멘토링 신청·수락·일정 변경 및 새 메시지'},
            {key:'community', title:'커뮤니티 활동 및 댓글 알림', desc:'내 게시글의 댓글, 답글 및 커뮤니티 소식'}
          ].map(item => (
            <div className="notification-setting-row" key={item.key}>
              <div className="notification-setting-copy"><b>{item.title}</b><span>{item.desc}</span></div>
              <button type="button" role="switch" aria-checked={notificationSettings[item.key]} className={`notification-switch ${notificationSettings[item.key] ? 'is-on' : ''}`} onClick={() => setNotificationSettings(prev => ({...prev, [item.key]:!prev[item.key]}))}><span /></button>
            </div>
          ))}
        </div>
        <div className="notification-settings-group marketing-group">
          <div className="notification-settings-heading"><b>혜택 및 마케팅 알림</b><span>이벤트와 프로모션 소식을 받아보세요.</span></div>
          <div className="notification-setting-row">
            <div className="notification-setting-copy"><b>마케팅 및 혜택 수신 동의</b><span>이벤트, 할인, 서비스 혜택 및 신규 기능 안내</span></div>
            <button type="button" role="switch" aria-checked={notificationSettings.marketing} className={`notification-switch ${notificationSettings.marketing ? 'is-on' : ''}`} onClick={() => setNotificationSettings(prev => ({...prev, marketing:!prev.marketing}))}><span /></button>
          </div>
          <p className="notification-marketing-note">마케팅 알림은 선택 항목이며, 동의 여부는 서비스 이용에 영향을 주지 않습니다.</p>
        </div>
      </div>
      <button className="primary-button notification-save-button" onClick={() => setScreen('settings')}>설정 완료</button>
    </AuthShell>
  );

  if (screen === 'easy-login') return (
    <AuthShell>
      <div className="screen-heading">{goBack('settings')}<h1>간편 로그인 연동 관리</h1><p className="muted">연동할 로그인 서비스를 관리할 수 있습니다.</p></div>
      <div className="plan-card"><b>현재 로그인 계정</b><small>{form.email || form.id || '로그인 계정 정보가 등록되지 않았습니다.'}</small></div>
      {[{key:'kakao',name:'카카오',desc:'카카오 계정으로 간편하게 로그인'},{key:'google',name:'Google',desc:'Google 계정으로 간편하게 로그인'},{key:'naver',name:'네이버',desc:'네이버 계정으로 간편하게 로그인'},{key:'apple',name:'Apple',desc:'Apple 계정으로 간편하게 로그인'}].map(provider => (
        <div className="feature-row" key={provider.key} style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
          <span><b>{provider.name}</b><small style={{display:'block',opacity:.7,marginTop:4}}>{provider.desc}</small></span>
          <button className={linkedLoginProviders[provider.key] ? 'outline-button' : 'primary-button'} style={{minWidth:88,padding:'9px 12px'}} onClick={() => setLinkedLoginProviders(prev => ({...prev,[provider.key]:!prev[provider.key]}))}>{linkedLoginProviders[provider.key] ? '연동 해제' : '연동하기'}</button>
        </div>
      ))}
    </AuthShell>
  );

  if (screen === 'resume-view') return (
    <AuthShell>
      <div className="screen-heading">{goBack('home')}<h1>나의 이력서</h1><p className="muted">회원가입 때 작성한 이력서입니다.</p></div>
      <div className="resume-full-view">
        <section><h3>학력 및 학점</h3><p><b>학교</b><span>{form.university || '-'}</span></p><p><b>학과</b><span>{form.major || '-'}</span></p><p><b>학년</b><span>{form.grade || '-'}</span></p><p><b>졸업 예정</b><span>{form.graduation || '-'}</span></p><p><b>학점</b><span>{form.gpa || '-'}</span></p></section>
        <section><h3>자격증 및 역량</h3><p><b>자격증</b><span>{form.certificates || '-'}</span></p><p><b>보유 역량·도구</b><span>{form.skills || '-'}</span></p></section>
        <section><h3>대외활동 및 프로젝트</h3><p><b>활동 내역</b><span className="resume-multiline">{form.activities || '-'}</span></p><p><b>봉사활동</b><span className="resume-multiline">{form.volunteering || '-'}</span></p></section>
        <section><h3>희망 진로 및 자기소개</h3><p><b>희망 직무</b><span>{form.desiredJob || '-'}</span></p><p><b>희망 기업</b><span>{form.desiredCompany || '-'}</span></p><p><b>지원 동기 및 자기소개</b><span className="resume-multiline">{form.motivation || '-'}</span></p><p><b>커리어 목표</b><span className="resume-multiline">{form.goal || '-'}</span></p><p><b>강점 및 보완점</b><span className="resume-multiline">{form.strength || '-'}</span></p></section>
        {userType === '합격생 / 현직자' && <section><h3>재직 및 실무 경력</h3><p><b>재직 기업 및 부서</b><span>{form.currentCompany || '-'}</span></p><p><b>합격 기업 및 직무</b><span>{form.previousCompany || '-'}</span></p><p><b>연봉 (세후)</b><span>{form.salary || '-'}</span></p><p><b>주요 경력 및 실무 경험</b><span>{form.experience || '-'}</span></p></section>}
      </div>
      <button className="primary-button" onClick={() => setScreen('resume-edit')}>이력서 수정</button>
    </AuthShell>
  );

  if (screen === 'member-info') return (
    <AuthShell>
      <div className="screen-heading">{goBack(memberInfoReturn)}<h1>회원정보관리</h1><p className="muted">내 회원정보를 확인하고 수정할 수 있습니다.</p></div>
      <Field label="아이디" value={form.id} onChange={v => update('id', v)} placeholder="아이디" />
      <Field label="이름" value={form.name} onChange={v => update('name', v)} placeholder="이름" />
      <Field label="휴대폰 번호" value={form.phone} onChange={v => update('phone', v)} placeholder="010-0000-0000" />
      <Field label="이메일" value={form.email} onChange={v => update('email', v)} placeholder="email@example.com" type="email" />
      <Field label="생년월일" value={form.birth} onChange={v => update('birth', v)} placeholder="YYYYMMDD" />
      <button className="primary-button" onClick={() => alert('입력한 정보가 화면에 반영되었습니다. 실제 계정 저장은 Supabase 연동 후 가능합니다.')}>회원정보 저장</button>
      <button className="outline-button full" onClick={() => alert('비밀번호 변경 기능은 Supabase Auth 연동 후 연결할 수 있습니다.')}>비밀번호 변경</button>
      <p className="tiny muted">현재는 화면 시연용이며, 실제 계정 정보 저장 및 비밀번호 변경은 아직 연결되지 않았습니다.</p>
    </AuthShell>
  );


  if (screen === 'application-status') {
    const applications = [
      { id: 1, company: '(주) 금융IT', title: '기업금융IT 직무', date: '2026. 11. 01', status: '서류 합격', detail: '면접 대기', action: 'AI 면접 보러가기' },
      { id: 2, company: '(주) 경영회계', title: '경영·회계 사무', date: '2026. 10. 20', status: '서류 검토 중', detail: '진행 중' },
      { id: 3, company: '(주) 품질생산', title: '품질 / 생산 관리', date: '2026. 10. 15', status: '서류 검토 중', detail: '진행 중' },
      { id: 4, company: '(주) 마케팅', title: '기업 마케팅 직무', date: '2026. 09. 15', status: '불합격', detail: '완료' }
    ];
    const visibleApplications = applications.filter(item =>
      applicationFilter === '전체' ||
      (applicationFilter === '진행 중' ? item.detail === '진행 중' || item.detail === '면접 대기' : item.detail === '완료')
    );
    return (
      <SupportShell title="지원 현황" breadcrumb="My Page > 지원 현황" backScreen="home">
        <div className="application-filter-row">
          {['전체', '진행 중', '완료'].map((item, index) => (
            <button key={item} className={applicationFilter === item ? 'selected' : ''} onClick={() => setApplicationFilter(item)}>
              {item} ({[4, 3, 1][index]})
            </button>
          ))}
        </div>
        <div className="application-list">
          {visibleApplications.map(item => (
            <article className="application-card" key={item.id}>
              <div className="application-card-top">
                <div><b>{item.company}</b><h3>{item.title}</h3><small>지원일: {item.date}</small></div>
                <span className={`application-status ${item.detail === '완료' ? 'done' : 'progress'}`}>{item.status}</span>
              </div>
              {item.action && <button className="application-action" onClick={() => alert('AI 면접 화면은 다음 단계에서 연결할 예정입니다.')}>{item.action} <ArrowRight size={15}/></button>}
            </article>
          ))}
        </div>
      </SupportShell>
    );
  }

  if (screen === 'recent-jobs') return (
    <SupportShell title="최근 본 공고" breadcrumb="My Page > 최근 본 공고" backScreen="home">
      <div className="recent-jobs-heading"><b>최근 확인한 채용공고</b><span>{recentViewedJobs.length}건</span></div>
      {recentViewedJobs.length ? recentViewedJobs.map(job => (
        <article className="recent-job-card" key={job.id}>
          <div className="recent-job-top"><span>{job.company}</span><small>{job.viewedAt}</small></div>
          <h3>{job.title}</h3>
          <div className="job-meta"><span><MapPin size={12}/> {job.location}</span><span>{job.type}</span><b>{job.deadline}</b></div>
          <button className="recent-job-open" onClick={() => {setSelectedJob(job);setScreen('job-detail');}}>공고 자세히 보기 <ChevronRight size={16}/></button>
        </article>
      )) : <div className="empty-card">최근 본 공고가 없습니다.</div>}
    </SupportShell>
  );

  if (screen === 'job-detail') {
    const currentJob = selectedJob || recentViewedJobs[0];
    const isApplied = currentJob && appliedJobs.includes(currentJob.id);
    return (
      <SupportShell title="채용공고 상세" breadcrumb="채용공고 > 상세" backScreen="home">
        {currentJob ? <article className="recent-job-card job-detail-full">
          <span className="company-name">{currentJob.company}</span><h2>{currentJob.title}</h2>
          <div className="job-meta"><span><MapPin size={12}/> {currentJob.location}</span><span>{currentJob.type}</span><b>{currentJob.deadline}</b></div>
          <div className="job-detail-facts"><span>경력 요건 <b>{currentJob.career || '신입 지원 가능'}</b></span><span>예상 연봉 <b>{currentJob.salary || '회사 내규에 따름'}</b></span><span>고용 형태 <b>정규직</b></span></div>
          <h3>포지션 소개</h3><p>{currentJob.description || `${currentJob.company}에서 ${currentJob.title} 직무를 담당할 인재를 모집합니다. 관련 업무 경험과 직무 역량을 바탕으로 서비스 및 사업 성과 개선에 기여할 분을 찾습니다.`}</p>
          <h3>주요 업무</h3><ul>{(currentJob.responsibilities || ['담당 서비스 및 프로젝트 운영','데이터 분석과 개선 과제 도출','유관 부서 협업 및 성과 관리']).map((x,i)=><li key={i}>{x}</li>)}</ul>
          <h3>자격 요건</h3><ul>{(currentJob.qualifications || ['관련 분야 업무 경험','문제 해결 및 커뮤니케이션 역량']).map((x,i)=><li key={i}>{x}</li>)}</ul>
          <h3>우대 사항</h3><ul>{(currentJob.preferred || ['관련 프로젝트 수행 경험','데이터 분석 도구 활용 경험']).map((x,i)=><li key={i}>{x}</li>)}</ul>
        </article> : <div className="empty-card">공고 정보를 찾을 수 없습니다.</div>}
      </SupportShell>
    );
  }

  if (screen === 'subscription-status') return (
    <SupportShell title="구독현황" breadcrumb="My Page > 구독현황" backScreen="home">
      <section className="subscription-status-view">
        <h2>현재 나의 구독 현황</h2>
        <div className="subscription-plan-list">
          {[
            { name: 'Chat', price: '25,000원', description: '커리어냅 Chat은 채팅 기능을 사용할 수 있습니다.' },
            { name: 'Plus', price: '29,000원', description: '커리어냅 Plus는 AI 검색과 AI 면접을 사용할 수 있습니다.' },
            { name: 'Pro', price: '49,000원', description: '커리어냅 Pro는 채팅 기능과 AI 검색, AI 면접을 모두 사용할 수 있습니다.' },
            { name: 'Free', price: '0원', description: '커리어냅 Free는 채팅 기능, AI 검색, AI 면접 기능을 제외하고 이용이 가능합니다.' }
          ].map(item => (
            <article className={`subscription-plan-card ${plan === item.name ? 'current' : ''}`} key={item.name}>
              <div className="subscription-plan-name"><span>CareerNav</span><strong>{item.name}</strong></div>
              <p>{item.description}</p>
              <b className="subscription-price">{item.price}</b>
              {plan === item.name && <span className="current-plan-label"><CheckCircle2 size={14}/> 현재 이용 중</span>}
            </article>
          ))}
        </div>
        <div className="subscription-actions">
          <button className="subscription-change-button" onClick={() => setScreen('plan')}>구독 변경하기</button>
          <button className="subscription-payment-button" onClick={() => setScreen('payment')}>결제 방식 변경</button>
        </div>
        <p className="subscription-note">현재 구독: CareerNav {plan} · 결제 방식: {payment}</p>
      </section>
    </SupportShell>
  );


  const supportMenu = [
    { label: '공지사항', icon: Megaphone, screen: 'support-notices' },
    { label: '1:1 문의하기', icon: MessageCircle, screen: 'support-inquiry' },
    { label: '문의내역', icon: ListChecks, screen: 'support-history' },
    { label: '자주 묻는 질문', icon: CircleHelp, screen: 'support-faq' },
    { label: '신고하기', icon: TriangleAlert, screen: 'support-report' },
    { label: '실시간 채팅 상담', icon: Headphones, screen: 'support-chat' },
    { label: '서비스 이용약관', icon: ShieldCheck, screen: 'support-terms' },
    { label: '개인정보 처리방침', icon: UserRound, screen: 'support-privacy' }
  ];

  const faqs = [
    { category: '이용/가입', q: '회원가입은 어떻게 하나요?', a: '회원가입 화면에서 아이디, 이름, 연락처와 이메일 등 필수 정보를 입력한 뒤 가입을 진행해 주세요.' },
    { category: '이용/가입', q: '비밀번호를 잊어버렸어요.', a: '로그인 화면의 비밀번호 찾기를 이용해 주세요. 실제 비밀번호 재설정은 계정 인증 기능 연결 후 제공됩니다.' },
    { category: '결제/환불', q: '결제 수단은 어떤 게 있나요?', a: '카드, 간편결제, 휴대폰 결제 및 가상계좌 등 화면에 표시된 결제 수단을 선택할 수 있습니다.' },
    { category: '결제/환불', q: '환불은 어떻게 하나요?', a: '결제 내역과 환불 사유를 확인한 뒤 1:1 문의하기로 접수해 주세요.' },
    { category: '기타', q: '계정 비활성화는 어떻게 하나요?', a: '회원정보관리 또는 고객센터 문의를 통해 계정 관련 도움을 받을 수 있습니다.' }
  ];

  if (screen === 'support') return (
    <SupportShell title="고객센터">
      <div className="support-menu-list">
        {supportMenu.map(({label, icon: Icon, screen: target}) => (
          <button className="support-menu-item" key={label} onClick={() => setScreen(target)}>
            <span>{label}</span><ChevronRight className="support-menu-arrow" size={20}/>
          </button>
        ))}
      </div>
    </SupportShell>
  );

  if (screen === 'support-notices') return (
    <SupportShell title="공지사항">
      <div className="support-tabs">
        {['전체','서비스 안내','업데이트'].map(x => <button key={x} className={noticeCategory === x ? 'selected' : ''} onClick={() => setNoticeCategory(x)}>{x}</button>)}
      </div>
      <div className="support-list">
        {[
          ['[안내] 서비스 점검 안내','2026. 11. 10','전체'],
          ['[안내] 개인정보 처리방침 변경','2026. 11. 07','서비스 안내'],
          ['[이벤트] 11월 이벤트 안내','2026. 11. 03','전체'],
          ['[업데이트] v2.3.0 업데이트','2026. 10. 28','업데이트']
        ].filter(item => noticeCategory === '전체' || item[2] === noticeCategory).map((item, i) => (
          <button className="support-notice-row" key={i} onClick={() => alert(`${item[0]}\\n\\n공지사항 상세 내용은 서비스 운영 시 등록됩니다.`)}>
            <span><b>{item[0]}</b><small>{item[1]}</small></span><ChevronRight size={19}/>
          </button>
        ))}
      </div>
    </SupportShell>
  );

  if (screen === 'support-inquiry') return (
    <SupportShell title="1:1 문의하기">
      <div className="support-form">
        <label className="field"><span>문의 유형 <b className="required">*</b></span>
          <select value={inquiryType} onChange={e => setInquiryType(e.target.value)}>
            <option value="">선택해 주세요.</option><option>이용/가입</option><option>결제/환불</option><option>기타</option>
          </select>
        </label>
        <Field label="제목" value={inquiryTitle} onChange={setInquiryTitle} placeholder="문의 제목을 입력해 주세요." required/>
        <label className="field"><span>문의 내용 <b className="required">*</b></span>
          <textarea rows="6" value={inquiryContent} onChange={e => setInquiryContent(e.target.value)} placeholder="문의하실 내용을 입력해 주세요."/>
        </label>
        <label className="support-file"><Paperclip size={18}/><span>파일 첨부 (최대 10MB)</span><input type="file" onChange={e => {
          const file = e.target.files?.[0];
          if (file && file.size > 10 * 1024 * 1024) { alert('파일은 최대 10MB까지 첨부할 수 있습니다.'); e.target.value = ''; setInquiryFile(null); }
          else setInquiryFile(file || null);
        }}/></label>
        {inquiryFile && <p className="support-file-name">{inquiryFile.name}</p>}
        <button className="primary-button" onClick={() => {
          if (!inquiryType || !inquiryTitle.trim() || !inquiryContent.trim()) return alert('필수 항목을 입력해 주세요.');
          setInquiries(prev => [{ id: Date.now(), title: inquiryTitle, date: new Date().toLocaleDateString('ko-KR'), status: '답변 대기', type: inquiryType }, ...prev]);
          setInquiryTitle(''); setInquiryContent(''); setInquiryType(''); setInquiryFile(null);
          alert('문의가 접수되었습니다. 문의내역에서 확인할 수 있습니다.');
          setScreen('support-history');
        }}>문의 등록</button>
      </div>
    </SupportShell>
  );

  if (screen === 'support-history') {
    const filteredInquiries = inquiries.filter(item => inquiryFilter === '전체' || item.status === inquiryFilter);
    return (
      <SupportShell title="문의내역">
        <div className="support-tabs">
          {['전체','답변 대기','답변 완료'].map(x => <button key={x} className={inquiryFilter === x ? 'selected' : ''} onClick={() => setInquiryFilter(x)}>{x}</button>)}
        </div>
        <div className="support-list">
          {filteredInquiries.map(item => (
            <article className="support-history-card" key={item.id}>
              <div><b>{item.title}</b><small>{item.date}</small></div>
              <span className={`status-pill ${item.status === '답변 완료' ? 'done' : ''}`}>{item.status}</span>
              <ChevronRight size={18}/>
            </article>
          ))}
          {!filteredInquiries.length && <div className="support-empty">문의내역이 없습니다.</div>}
        </div>
      </SupportShell>
    );
  }

  if (screen === 'support-faq') return (
    <SupportShell title="자주 묻는 질문 (FAQ)">
      <div className="support-tabs faq-tabs">
        {['전체','이용/가입','결제/환불','기타'].map(x => <button key={x} className={faqCategory === x ? 'selected' : ''} onClick={() => {setFaqCategory(x);setOpenFaq(-1);}}>{x}</button>)}
      </div>
      <div className="faq-list">
        {faqs.filter(item => faqCategory === '전체' || item.category === faqCategory).map((item) => {
          const index = faqs.indexOf(item);
          return <button className={`faq-item ${openFaq === index ? 'open' : ''}`} key={item.q} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
            <span><b>Q.</b> {item.q}</span><ChevronDown size={19}/>
            {openFaq === index && <p>{item.a}</p>}
          </button>;
        })}
      </div>
    </SupportShell>
  );

  if (screen === 'events') return (
    <SupportShell title="이벤트" backScreen="home">
      <div className="support-tabs">
        <button className="selected">진행 중</button><button onClick={() => alert('종료된 이벤트가 없습니다.')}>종료된 이벤트</button>
      </div>
      {userType === '합격생 / 현직자' ? <>
        <section className="sketch-reward-event">
          <div className="sketch-reward-heading"><span className="eyebrow">MENTORING REWARD</span><h2>멘토링 리워드</h2></div>
          <div className="sketch-reward-meta"><div><small>기간</small><b>2026. 01. 01 ~ 2026. 12. 31</b></div><div><small>대상</small><b>현직자 / 합격자 멘토링</b></div></div>
          <div className="sketch-reward-prizes"><b>추첨 경품</b><ul><li><strong>1명</strong> 아이폰 18 프로</li><li><strong>3명</strong> 에어팟 프로 맥스</li><li><strong>10명</strong> 에어팟</li><li><strong>300명</strong> 스타벅스 기프티콘</li></ul></div>
          <button className="primary-button" onClick={() => alert('멘토링 리워드 참여는 멘토링 활동 확인 후 진행됩니다.')}>참여하러 가기 <ChevronRight size={16}/></button>
          <p className="sketch-reward-note">당첨자 발표: 마이페이지 및 개별 공지<br/>데이터 리워드에 참여한 분은 멘토링 리워드에 중복 참여할 수 없습니다.</p>
        </section>
        <section className="sketch-reward-event">
          <div className="sketch-reward-heading"><span className="eyebrow">DATA REWARD</span><h2>데이터 리워드</h2></div>
          <div className="sketch-reward-meta"><div><small>기간</small><b>2026. 01. 01 ~ 2026. 12. 31</b></div><div><small>대상</small><b>합격자 데이터 등록 참여 회원</b></div></div>
          <div className="sketch-reward-prizes"><b>추첨 경품</b><ul><li><strong>1명</strong> 에어팟 프로 맥스</li><li><strong>3명</strong> 에어팟</li><li><strong>100명</strong> 스타벅스 기프티콘</li><li><strong>300명</strong> 편의점 기프티콘</li></ul></div>
          <button className="primary-button" onClick={() => alert('데이터 리워드 참여는 합격자 데이터 등록 및 확인 후 진행됩니다.')}>참여하러 가기 <ChevronRight size={16}/></button>
          <p className="sketch-reward-note">당첨자 발표: 마이페이지 및 개별 공지<br/>멘토링 리워드에 참여한 분은 데이터 리워드에 중복 참여할 수 없습니다.</p>
        </section>
      </> : <>
        <section className="sketch-reward-event">
          <div className="sketch-reward-heading"><span className="eyebrow">CAREER PREPARATION CHALLENGE</span><h2>취업 준비 챌린지</h2></div>
          <div className="sketch-reward-meta"><div><small>기간</small><b>상시 참여</b></div><div><small>대상</small><b>취업준비생 회원</b></div></div>
          <div className="sketch-reward-prizes"><b>참여 미션</b><ul><li>이력서 작성 및 등록</li><li>자기소개서 작성</li><li>포트폴리오 완성 및 등록</li></ul></div>
          <button className="primary-button" onClick={() => { setActiveTab('이력서'); setScreen('home'); }}>챌린지 시작하기 <ChevronRight size={16}/></button>
          <p className="sketch-reward-note">미션 달성 시 포인트가 지급되는 시연용 이벤트입니다.</p>
        </section>
        <section className="sketch-reward-event">
          <div className="sketch-reward-heading"><span className="eyebrow">AI MOCK INTERVIEW</span><h2>AI 모의면접 이벤트</h2></div>
          <div className="sketch-reward-meta"><div><small>기간</small><b>상시 참여</b></div><div><small>대상</small><b>취업준비생 회원</b></div></div>
          <div className="sketch-reward-prizes"><b>참여 방법</b><ul><li>CareerNav AI 모의면접 참여</li><li>면접 결과 및 피드백 확인</li><li>참여 완료 회원 중 추첨을 통해 기프티콘 지급</li></ul></div>
          <button className="primary-button" onClick={() => { setActiveTab('AI'); setScreen('home'); }}>모의면접 참여하기 <ChevronRight size={16}/></button>
          <p className="sketch-reward-note">경품 및 추첨은 시연용 안내이며 실제 지급 기능은 별도 연동이 필요합니다.</p>
        </section>
      </>}
      <p className="sketch-reward-disclaimer">※ 이벤트 참여 및 리워드 지급은 현재 시연용으로 구성되어 있습니다.</p>
    </SupportShell>
  );

  if (screen === 'support-report') return (
    <SupportShell title="신고하기">
      <div className="support-form">
        <label className="field"><span>신고 유형 <b className="required">*</b></span><select value={reportType} onChange={e => setReportType(e.target.value)}><option value="">선택해 주세요.</option><option>게시글 신고</option><option>댓글 신고</option><option>사용자 신고</option><option>기타</option></select></label>
        <label className="field"><span>신고 대상 <b className="required">*</b></span><select value={reportTarget} onChange={e => setReportTarget(e.target.value)}><option value="">선택해 주세요.</option><option>커뮤니티 게시글</option><option>댓글</option><option>회원</option><option>기타</option></select></label>
        <label className="field"><span>신고 내용 <b className="required">*</b></span><textarea rows="6" value={reportContent} onChange={e => setReportContent(e.target.value)} placeholder="신고하실 내용을 입력해 주세요."/></label>
        <button className="primary-button" onClick={() => {
          if (!reportType || !reportTarget || !reportContent.trim()) return alert('필수 항목을 입력해 주세요.');
          alert('신고가 접수되었습니다. (시연용)');
          setReportType(''); setReportTarget(''); setReportContent('');
        }}>신고하기</button>
      </div>
    </SupportShell>
  );

  if (screen === 'support-chat') return (
    <SupportShell title="실시간 채팅 상담">
      <div className="support-chat-window">
        {chatMessages.map((message, i) => <div className={`chat-line ${message.from === 'me' ? 'mine' : ''}`} key={i}>
          {message.from === 'support' && <div className="chat-avatar"><Headphones size={19}/></div>}
          <div><div className="chat-bubble">{message.text}</div><small>{message.time}</small></div>
        </div>)}
      </div>
      <form className="support-chat-compose" onSubmit={e => {
        e.preventDefault();
        if (!chatInput.trim()) return;
        setChatMessages(prev => [...prev, { from: 'me', text: chatInput.trim(), time: new Date().toLocaleTimeString('ko-KR', {hour:'2-digit',minute:'2-digit'}) }]);
        setChatInput('');
      }}>
        <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="메시지를 입력해 주세요."/>
        <button type="submit" aria-label="메시지 보내기"><Send size={20}/></button>
      </form>
      <p className="tiny muted">현재 채팅은 화면 시연용이며 상담원과 연결되지는 않습니다.</p>
    </SupportShell>
  );

  if (screen === 'support-terms') return (
    <SupportShell title="서비스 이용약관">
      <article className="legal-copy">
        <h3>제1조 (목적)</h3><p>본 약관은 CareerNav가 제공하는 커리어 로드맵 및 멘토링 플랫폼 서비스 이용에 관한 회사와 회원 간의 권리와 의무를 규정함을 목적으로 합니다.</p>
        <h3>제2조 (정의)</h3><p>① 서비스란 회사가 제공하는 커리어 정보, 채용정보 및 멘토링 관련 기능을 의미합니다.</p><p>② 회원이란 본 약관에 동의하고 가입한 이용자를 의미합니다.</p>
        <h3>제3조 (이용계약의 성립)</h3><p>이용계약은 가입 신청자가 약관에 동의한 후 회원가입을 신청하고 회사가 이를 승낙함으로써 성립됩니다.</p>
      </article>
      <p className="tiny muted">※ 프로젝트 시연용 약관 예시입니다. 실제 서비스 운영 전 법률 검토가 필요합니다.</p>
    </SupportShell>
  );

  if (screen === 'support-privacy') return (
    <SupportShell title="개인정보 처리방침">
      <article className="legal-copy">
        <h3>제1조 (개인정보의 수집 및 이용목적)</h3><p>회사는 회원가입 관리, 맞춤형 커리어 로드맵 제공 및 멘토링 매칭을 목적으로 개인정보를 처리합니다.</p>
        <h3>제2조 (수집하는 개인정보 항목)</h3><p>① 필수항목: 이름, 이메일, 휴대폰 번호, 연락처, 학력 및 학교·전공 정보</p><p>② 선택항목: 희망 직무, 자격증, 어학 성적, 이력서 정보</p>
        <h3>제3조 (개인정보의 보유 및 이용기간)</h3><p>수집된 개인정보는 원칙적으로 회원 탈퇴 시 지체 없이 파기하며, 관계 법령에 따른 보존 기간 동안만 보관합니다.</p>
      </article>
      <p className="tiny muted">※ 프로젝트 시연용 개인정보 처리방침 예시입니다. 실제 수집 항목과 처리 방식에 맞춰 수정해야 합니다.</p>
    </SupportShell>
  );

  const tabs = userType === '관리자'
    ? [{ name: '관리자', icon: ShieldCheck }]
    : [
        { name: '홈', icon: Home }, { name: '채팅', icon: MessageCircle },
        { name: '커뮤니티', icon: Users }, { name: '이력서', icon: FileText },
        ...(userType === '합격생 / 현직자' ? [{ name: '멘토 관리', icon: BriefcaseBusiness }] : []),
        { name: 'MY', icon: UserRound }
      ];
  const renderMain = () => {
    if (activeTab === '관리자' && userType !== '관리자') return <div className="empty-card"><ShieldCheck/><b>관리자 전용 메뉴입니다.</b><p>관리자 권한이 있는 계정만 이용할 수 있습니다.</p></div>;
    if (activeTab === '채용공고') return (
      <>
        <div className="page-heading"><span className="eyebrow">FIND YOUR JOB</span><h1>{userType === '합격생 / 현직자' ? '경력직 추천공고' : '채용공고'}</h1><p>{userType === '합격생 / 현직자' ? '현재 경력과 직무 경험을 살릴 수 있는 포지션을 확인하세요.' : '조건에 맞는 채용 기회를 찾아보세요.'}</p></div>
        <div className="search-box"><Search size={18}/><input placeholder="기업명, 직무, 지역 검색" value={search} onChange={e => setSearch(e.target.value)}/></div>
        <div className="filter-chips">{(userType === '합격생 / 현직자' ? ['전체','서비스 기획','데이터 분석','사업 기획'] : ['전체','서울','신입','인턴']).map(x => <button key={x} onClick={() => setSearch(x === '전체' ? '' : x)}>{x}</button>)}</div>
        <section className="sponsored-job-unit">
          <div className="sponsored-job-label"><span>추천</span><small>실제 기업 채용공고 · 2026.12.13 확인</small></div>
          {featuredJobs.filter(job => !search || `${job.company} ${job.title} ${job.location}`.toLowerCase().includes(search.toLowerCase())).map(job => (
            <div className="featured-job-entry" key={job.id}>
              <JobCard job={job}/>
            </div>
          ))}
          <p className="sponsored-job-caption">채용 조건과 접수 상태는 기업·채용 플랫폼에 따라 변경될 수 있습니다.</p>
        </section>
        <SectionTitle title={`${userType === '합격생 / 현직자' ? '경력직 추천공고' : '채용공고'} ${filteredJobs.length}건`}/>
        {filteredJobs.map((job, index) => <React.Fragment key={job.id}><JobCard job={job}/>{index === 2 && <PromoAd variant="mentor" onNavigate={setActiveTab}/>}{index === 5 && <PromoAd variant={userType === '합격생 / 현직자' ? 'device' : 'language'} onNavigate={setActiveTab}/>}{index === 7 && <PromoAd variant="resume" onNavigate={setActiveTab}/>}</React.Fragment>)}
      </>
    );
    if (activeTab === '필수 스펙') {
      const specData = {
        '사업관리': [
          { role: '경영기획', required: ['경영학·산업공학 등 관련 전공 지식', '엑셀 및 데이터 정리 능력'], preferred: ['경영·기획 관련 인턴 경험', '컴퓨터활용능력 1급', '프로젝트 기획 경험'] },
          { role: '인사·총무', required: ['인사·노무 기초 지식', '문서 작성 및 커뮤니케이션 능력'], preferred: ['ERP 인사정보관리사', '전산회계 자격증', '인사·총무 실무 경험'] },
          { role: '사업운영', required: ['사업 운영 프로세스 이해', '문서 및 일정 관리 능력'], preferred: ['프로젝트 운영 경험', '데이터 분석 및 보고서 작성 경험'] }
        ],
        '경영·회계사무': [
          { role: '회계·재무', required: ['회계원리 및 재무제표 이해', '엑셀 활용 능력'], preferred: ['전산회계 1급', '전산세무 2급', '재경관리사'] },
          { role: '세무', required: ['세법 및 세무회계 기초 지식', '증빙·자료 관리 능력'], preferred: ['전산세무 1·2급', '세무사 시험 준비 경험'] },
          { role: '사무행정', required: ['문서 작성 및 OA 활용 능력', '자료 관리 능력'], preferred: ['컴퓨터활용능력 1급', '워드프로세서', '공공기관 행정 경험'] }
        ],
        '금융·보험': [
          { role: '금융공기업·일반행정', required: ['NCS 및 전공 기초(경영·경제·법)', '문서 작성 및 자료 분석 능력'], preferred: ['한국사능력검정시험', '컴퓨터활용능력 1급', '인턴·대외활동 경험'] },
          { role: '투자·자산운용', required: ['금융시장 및 투자상품 이해', '재무제표·경제지표 분석 능력'], preferred: ['투자자산운용사', 'CFA', 'CFP', 'FRM'] },
          { role: '보험·금융영업', required: ['보험·금융상품 이해', '고객 상담 및 의사소통 능력'], preferred: ['생명보험·손해보험·제3보험 설계사 자격', '변액보험판매관리사'] }
        ],
        '교육': [
          { role: '교육기획·운영', required: ['교육과정 및 학습자 이해', '운영·일정 관리 능력'], preferred: ['평생교육사', '교육 프로그램 운영 경험'] },
          { role: '강사·교수설계', required: ['담당 분야 전문지식', '강의 및 콘텐츠 구성 능력'], preferred: ['교원자격증(해당 직무)', '강의·튜터링 경험'] }
        ],
        '법률': [
          { role: '법률사무', required: ['민법·형법 등 법률 기초 지식', '문서 검토 및 작성 능력'], preferred: ['법률사무 관련 교육', '법률사무소 실무 경험'] },
          { role: '컴플라이언스', required: ['법령·내부 규정 이해', '리스크 점검 및 보고 능력'], preferred: ['준법·내부통제 관련 경험', '금융·법률 관련 자격'] }
        ],
        '보건의료': [
          { role: '간호', required: ['간호사 면허(해당 직무 필수)', '임상 지식'], preferred: ['임상 경력', 'BLS 등 관련 교육 이수'] },
          { role: '보건행정', required: ['보건의료 제도 및 행정 이해', '문서·자료 관리 능력'], preferred: ['보건의료정보관리사', '병원 행정 경험'] }
        ],
        '영업·판매': [
          { role: '영업관리', required: ['고객·매출 데이터 관리 능력', '협상 및 커뮤니케이션 능력'], preferred: ['엑셀·CRM 활용', '영업 인턴 경험'] },
          { role: '마케팅·판매기획', required: ['시장 및 고객 분석 능력', '콘텐츠 기획 능력'], preferred: ['GA4·검색광고 관련 교육', '마케팅 프로젝트 포트폴리오'] }
        ],
        '건설': [
          { role: '건축·시공', required: ['건축·시공 관련 전공지식', '도면 및 공정 이해'], preferred: ['건축기사', '건설안전기사', '현장 실습 경험'] },
          { role: '안전관리', required: ['산업안전 및 안전관리 기준 이해'], preferred: ['산업안전기사', '건설안전기사'] }
        ],
        '기계': [
          { role: '기계설계', required: ['기계요소·재료역학 기초', 'CAD 도면 해독 능력'], preferred: ['일반기계기사', '전산응용기계제도기능사', 'CAD 포트폴리오'] },
          { role: '생산·품질관리', required: ['생산공정 및 품질관리 기초', '데이터 분석 능력'], preferred: ['품질경영기사', '산업안전기사', '6시그마 교육'] }
        ],
        '전기·전자': [
          { role: '전기설비', required: ['전기회로 및 전력설비 기초', '안전 기준 이해'], preferred: ['전기기사', '전기산업기사'] },
          { role: '전자·반도체', required: ['전자회로 및 반도체 공정 기초', '데이터 분석 능력'], preferred: ['전자기사', '반도체 관련 교육·프로젝트'] }
        ],
        '정보통신': [
          { role: '소프트웨어 개발', required: ['프로그래밍 및 자료구조 기초', 'Git 등 협업 도구 활용'], preferred: ['정보처리기사·산업기사', '개발 프로젝트 포트폴리오'] },
          { role: '데이터 분석', required: ['통계 및 데이터 전처리 기초', 'SQL·Python 활용 능력'], preferred: ['SQLD', 'ADsP', '빅데이터분석기사', '분석 프로젝트'] },
          { role: '정보보안·네트워크', required: ['네트워크 및 운영체제 기초', '보안 개념 이해'], preferred: ['정보보안기사', '네트워크관리사'] }
        ],
        '화학·바이오': [
          { role: '화학·공정', required: ['화학 및 공정 기초 지식', '실험·안전 기준 이해'], preferred: ['화공기사', '위험물산업기사'] },
          { role: '바이오·품질', required: ['생명과학 및 실험 기초', '품질 문서 관리 능력'], preferred: ['바이오화학제품제조기사', 'GMP 교육'] }
        ],
        '문화·예술': [
          { role: '디자인', required: ['디자인 툴 활용 능력', '작업물 포트폴리오'], preferred: ['그래픽기술자격(GTQ)', 'UX/UI 프로젝트'] },
          { role: '콘텐츠·영상', required: ['콘텐츠 기획 및 편집 능력', '포트폴리오'], preferred: ['영상 편집 툴 활용', 'SNS 채널 운영 경험'] }
        ],
        '식품가공': [
          { role: '식품품질관리', required: ['식품위생 및 품질관리 기초', '위생·안전 기준 이해'], preferred: ['식품기사', '위생사'] },
          { role: '식품생산관리', required: ['식품 제조공정 이해', '생산 및 재고 관리 능력'], preferred: ['식품산업기사', '품질경영 관련 자격'] }
        ]
      };
      const fields = Object.keys(specData);
      const currentRoles = selectedSpecField ? specData[selectedSpecField] || [] : [];
      const currentRole = currentRoles.find(item => item.role === selectedSpecRole);
      return <section className="spec-page">
        <div className="page-heading"><h1>직무별 필수 스펙</h1><p>관심 분야를 선택하면 세부 직무와 준비해야 할 스펙을 확인할 수 있어요.</p></div>
        <div className="spec-step-heading"><b>1. 관심 분야 선택</b><span>분야를 눌러주세요</span></div>
        <div className="spec-field-grid">
          {fields.map(field => <button key={field} className={selectedSpecField === field ? 'selected' : ''} onClick={() => { setSelectedSpecField(field); setSelectedSpecRole(''); }}>
            <span>{field}</span><ChevronRight size={16}/>
          </button>)}
        </div>
        {selectedSpecField && <>
          <div className="spec-step-heading spec-sub-heading"><b>2. 세부 직무 선택</b><span>{selectedSpecField}</span></div>
          <div className="spec-role-list">
            {currentRoles.map(item => <button key={item.role} className={selectedSpecRole === item.role ? 'selected' : ''} onClick={() => setSelectedSpecRole(item.role)}>
              {item.role}<ChevronRight size={16}/>
            </button>)}
          </div>
        </>}
        {currentRole && <div className="spec-detail-card">
          <div className="spec-detail-title"><div><span>{selectedSpecField}</span><h2>{currentRole.role}</h2></div><span className="spec-info-label">직무 준비 정보</span></div>
          <div className="spec-detail-section"><h3><CheckCircle2 size={17}/> 필수 준비 사항</h3><ul>{currentRole.required.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div className="spec-detail-section preferred"><h3><Target size={17}/> 우대·추천 스펙</h3><ul>{currentRole.preferred.map(item => <li key={item}>{item}</li>)}</ul></div>
          <p className="spec-disclaimer">※ 직무별 일반적인 준비 항목 예시이며, 실제 필수·우대 조건은 기업별 채용공고를 확인해 주세요.</p>
        </div>}
      </section>;
    }
    if (activeTab === '합격자 데이터') {
      const successfulProfiles = [
        { id: 1, category: '공기업', name: '정윤우', company: '금융공기업', job: '일반행정', match: 99, university: 'I대학교', major: '경영학과', gpa: '4.2 / 4.5', certificates: ['컴퓨터활용능력 1급','한국사능력검정 1급','신용분석사','빅데이터분석기사'], activities: ['금융감독원 대학생 금융교육 서포터즈'], career: '한국자산관리공사 체험형 인턴 16개월 (행정 지원)', story: '대학생 때부터 금융·행정 분야의 경험을 쌓고, 공공기관 인턴 경험과 자격증 준비를 병행해 금융공기업 일반행정 직무에 합격했습니다.' },
        { id: 2, category: '금융권', name: '이지원', company: '증권사', job: '리서치 IB', match: 95, university: 'S대학교', major: '경제학과', gpa: '4.1 / 4.5', certificates: ['투자자산운용사','SQLD'], activities: ['투자대회 수상','기업분석 포트폴리오'], career: '금융 리서치 프로젝트 및 기업분석 경험', story: '투자대회 수상 경험과 기업분석 포트폴리오를 바탕으로 대형 증권사 리서치 직무에 합격했습니다.' },
        { id: 3, category: 'IT·데이터', name: '박서준', company: '인터넷은행', job: '데이터 리스크', match: 81, university: 'K대학교', major: '통계학과', gpa: '3.9 / 4.5', certificates: ['SQLD','ADsP','빅데이터분석기사'], activities: ['금융 데이터 분석 프로젝트'], career: '파이썬 기반 데이터 분석 프로젝트', story: '파이썬 프로젝트와 데이터 분석 포트폴리오를 통해 비전공자 한계를 극복하고 핀테크 기업에 합격했습니다.' },
        { id: 4, category: '금융권', name: '최유진', company: '보험사', job: '상품개발·계리', match: 84, university: 'Y대학교', major: '수학과', gpa: '4.0 / 4.5', certificates: ['보험계리사 1차 합격'], activities: ['통계 및 보험 관련 프로젝트'], career: '보험 상품 분석 프로젝트', story: '계리사 1차 합격과 통계 역량을 바탕으로 보험사 본사에 입사했습니다.' },
        { id: 5, category: '금융권', name: '김민수', company: '시중은행', job: '기업금융', match: 74, university: 'H대학교', major: '경영학과', gpa: '3.8 / 4.5', certificates: ['은행FP','신용분석사'], activities: ['금융권 취업 스터디'], career: '은행 관련 직무 프로젝트', story: '무스펙·노인턴에서 시작해 금융 자격증과 직무 준비를 꾸준히 하여 시중은행 기업금융 직무에 합격했습니다.' }
      ];
      const selectedProfile = successfulProfiles.find(profile => profile.id === selectedSuccessId);
      if (selectedProfile) return <section className="success-data-page">
        <div className="success-detail-header"><button onClick={() => setSelectedSuccessId(null)}><ArrowLeft size={19}/> 합격자 데이터</button></div>
        <div className="success-detail-card">
          <div className="success-profile-top"><div className="success-profile-avatar"><UserRound size={30}/></div><div><span>{selectedProfile.company} | {selectedProfile.job}</span><h1>{selectedProfile.name}</h1><small>내 프로필과 {selectedProfile.match}% 일치</small></div></div>
          <div className="success-detail-section"><h3>학력</h3><div className="success-info-row"><span>대학교</span><b>{selectedProfile.university}</b></div><div className="success-info-row"><span>전공</span><b>{selectedProfile.major}</b></div><div className="success-info-row"><span>학점</span><b>{selectedProfile.gpa}</b></div></div>
          <div className="success-detail-section"><h3>자격증</h3><div className="success-chip-list">{selectedProfile.certificates.map(item => <span key={item}>{item}</span>)}</div></div>
          <div className="success-detail-section"><h3>대외활동</h3><ul>{selectedProfile.activities.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div className="success-detail-section"><h3>경력</h3><p>{selectedProfile.career}</p></div>
          <div className="success-detail-section"><h3>합격 수기</h3><p>{selectedProfile.story}</p></div>
          <button className="primary-button" onClick={() => alert('멘토링 채팅은 실제 회원 연결 후 이용할 수 있습니다.')}>멘토링 신청하기</button>
        </div>
      </section>;
      return <section className="success-data-page">
        <div className="page-heading"><h1>합격자 데이터</h1><p>합격생의 스펙과 합격 경험을 확인해 보세요.</p></div>
        <div className="success-filter-tabs" role="group" aria-label="합격자 분야 선택" style={{position:"relative",zIndex:5,pointerEvents:"auto"}}>{['전체','금융권','IT·데이터','공기업'].map(category => <button type="button" key={category} className={successCategory === category ? 'active' : ''} aria-pressed={successCategory === category} onClick={() => { setSelectedSuccessId(null); setSuccessCategory(category); }}>{category}</button>)}</div>
        <div className="success-list-count">{successCategory === '전체' ? '전체' : successCategory} 합격자 <b>{successfulProfiles.filter(profile => successCategory === '전체' || profile.category === successCategory).length}명</b></div>
        <div className="success-profile-list">
          {successfulProfiles.filter(profile => successCategory === '전체' || profile.category === successCategory).map(profile => <button type="button" className="success-profile-card" key={profile.id} onClick={() => setSelectedSuccessId(profile.id)}>
            <div className="success-card-top"><span>{profile.company} | {profile.job}</span><span className="success-match">{profile.match}% 일치</span></div>
            <div className="success-card-main"><div className="success-profile-avatar"><UserRound size={23}/></div><div><b>{profile.name}</b><small>{profile.university} · {profile.major} · 학점 {profile.gpa}</small></div><ChevronRight size={19}/></div>
            <div className="success-card-tags">{profile.certificates.slice(0,3).map(item => <span key={item}>{item}</span>)}</div>
            <p>{profile.story}</p>
          </button>)}
        </div>
      </section>;
    }
    if (activeTab === 'AI') {
      const aiTools = ['AI 검색','기업분석','AI 면접'];
      const companySamples = [
        { name: '삼성전자', industry: '반도체·전자·모바일', summary: 'DS(반도체)와 DX(완제품·모바일 등) 사업을 중심으로 메모리, 시스템반도체, 스마트폰, 디스플레이, 가전 사업을 전개합니다.', metrics: ['2025년 연결 매출 333.6조 원', '2025년 연결 영업이익 43.6조 원', '2025년 4분기 매출 93.8조 원·영업이익 20.1조 원'], strategy: ['HBM 등 고부가 메모리와 AI 반도체 경쟁력 강화', '갤럭시의 에이전틱 AI 경험 확대', '프리미엄 제품과 AI 기반 고객 경험으로 수익성 개선'], opportunity: ['AI 데이터센터 확대로 고성능 메모리 수요 확대', '온디바이스 AI와 모바일 AI 서비스 확장', '반도체·소프트웨어 융합 직무 기회'], risks: ['메모리 가격 및 반도체 업황 변동성', '글로벌 경쟁과 대규모 설비투자 부담', '제품군별 수익성 격차'], jobs: ['반도체 공정·설비', '반도체 소자·설계', '소프트웨어·AI', '상품기획·마케팅'], skills: ['반도체·전자·컴퓨터 등 직무 전공지식', '데이터 분석과 문제 원인 추적', '협업·품질·공정 개선 역량'], prep: ['지원 사업부(DS/DX)와 제품을 먼저 특정하기', '반도체·AI 관련 산업 이슈를 기술·시장 관점으로 요약하기', '프로젝트에서 문제-분석-개선-성과를 수치로 정리하기'], source: '삼성전자 2025년 4분기 및 연간 실적 발표(2026.01.29)' },
        { name: '네이버', industry: '인터넷·플랫폼·커머스·핀테크', summary: '검색·광고, 커머스, 핀테크, 콘텐츠, 엔터프라이즈 사업을 운영하며 자체 서비스 데이터와 AI를 결합하는 플랫폼 전략을 추진합니다.', metrics: ['2025년 연간 매출 12조 350억 원', '2025년 연간 영업이익 2조 2,081억 원', '2025년 커머스 연간 매출 전년 대비 26.2% 성장'], strategy: ['검색·광고와 커머스 핵심 경쟁력 강화', 'AI 브리핑·쇼핑 AI 에이전트 등 서비스 전반에 AI 적용', '콘텐츠·AI 인프라·N배송에 전략적 투자'], opportunity: ['검색에서 구매·예약·결제로 이어지는 AI 에이전트 경험', '커머스 개인화와 판매자 도구 고도화', '클라우드·AI 인프라 및 글로벌 사업 확장'], risks: ['국내외 플랫폼 경쟁 심화', 'AI 서비스 투자 대비 수익화 과제', '개인정보·추천 알고리즘 신뢰 확보'], jobs: ['서비스·사업 기획', '데이터 분석·AI', '커머스·광고 기획', '소프트웨어 개발'], skills: ['사용자 문제 정의와 지표 설계', 'SQL·Python 기반 데이터 분석', '실험(A/B 테스트)과 서비스 개선 경험'], prep: ['네이버 검색·쇼핑·지도 중 하나를 선택해 사용자 여정 분석하기', '전환율·재방문율·검색 성공률 등 핵심 KPI 제안하기', 'AI 기능을 기존 서비스에 붙일 때 효용과 위험을 함께 설명하기'], source: 'NAVER 2025년 4분기 및 연간 실적 발표(2026.02.06)' },
        { name: '카카오', industry: '메신저·플랫폼·핀테크·콘텐츠', summary: '카카오톡 기반 플랫폼과 모빌리티·페이·커머스·콘텐츠 사업을 운영하며 AI를 핵심 성장 축으로 키우는 전략을 공개했습니다.', metrics: ['2025년 연결 매출 8조 991억 원', '2025년 연결 영업이익 7,320억 원', '2025년 영업이익 전년 대비 48% 증가'], strategy: ['카카오톡과 AI를 핵심 성장 동력으로 강화', '카카오톡 내 AI 에이전트와 외부 파트너 생태계 확대', '핵심 사업 중심으로 운영 효율과 수익성 개선'], opportunity: ['메신저 맥락을 활용한 개인화 AI 에이전트', '페이·모빌리티·커머스 간 서비스 연결', 'AI 기반 사용자 경험 및 파트너 서비스 기획'], risks: ['플랫폼 규제와 개인정보·신뢰 이슈', 'AI 서비스 차별화와 수익화 검증', '콘텐츠·플랫폼 사업 간 성장성 차이'], jobs: ['서비스 기획·프로덕트 매니저', 'AI 서비스·데이터', '광고·커머스 사업', '모빌리티·페이 서비스'], skills: ['사용자 행동과 서비스 지표 분석', '제품 요구사항 정의와 우선순위 설정', '개발·디자인·사업 조직과 협업하는 능력'], prep: ['카카오톡의 특정 사용 상황을 정해 불편과 개선안을 정의하기', 'AI 에이전트의 사용성·정확도·개인정보 보호 지표 제안하기', '기획안에 타깃 사용자·문제·해결책·KPI·리스크를 포함하기'], source: '카카오 2025년 연간 실적 발표(2026.02.12)' },
        { name: 'SK하이닉스', industry: '반도체·AI 메모리', summary: 'DRAM·NAND와 HBM 등 메모리 반도체를 공급하며 AI 서버와 데이터센터의 메모리 수요에 대응하는 기업입니다.', metrics: ['2025년 매출 97조 1,467억 원', '2025년 영업이익 47조 2,063억 원', '2025년 HBM 매출 전년 대비 2배 이상 성장'], strategy: ['HBM 등 AI 메모리와 고부가 제품 비중 확대', '서버용 DRAM 및 기업용 SSD 경쟁력 강화', 'AI 추론·분산형 아키텍처 확산에 대응한 메모리 솔루션 확대'], opportunity: ['AI 데이터센터용 HBM·서버 메모리 수요', '차세대 메모리 제품과 패키징 기술', '고객사 성능 요구를 반영하는 솔루션·기술영업'], risks: ['메모리 가격과 공급 사이클 변동', '글로벌 경쟁사의 기술 추격과 고객 집중도', '대규모 설비투자 및 기술 개발 리스크'], jobs: ['메모리 소자·설계', '공정·양산기술', '장비·품질·수율 분석', '데이터·소프트웨어'], skills: ['반도체 소자·공정·재료 기초', '수율·불량 데이터 분석 능력', '문제 원인 분석과 실험 설계'], prep: ['HBM과 일반 DRAM의 차이 및 AI 서버에서의 역할 설명하기', '공정·품질 데이터를 분석해 개선한 프로젝트 정리하기', '수율·불량·생산성 중 하나를 선택해 개선 가설과 검증 지표 제안하기'], source: 'SK하이닉스 2025년 경영실적 발표(2026.01.28)' },
        { name: '현대자동차', industry: '자동차·모빌리티·전동화', summary: '완성차 제조와 글로벌 판매를 기반으로 전기차·하이브리드·소프트웨어 중심 차량 및 지역별 생산 체계 전환을 추진합니다.', metrics: ['2025년 글로벌 판매 413만 8,389대', '2025년 매출 186.3조 원', '2025년 영업이익 11.47조 원, 영업이익률 6.2%'], strategy: ['전동화 리더십과 하이브리드 등 유연한 파워트레인 전략', '지역별 생산 현지화와 공급망 대응', '품질·안전·원가 경쟁력 및 글로벌 운영 효율 강화'], opportunity: ['전기차·하이브리드 전환과 차량 소프트웨어', '스마트팩토리·생산 데이터 분석', '글로벌 공급망·품질·원가 혁신'], risks: ['관세와 글로벌 무역 불확실성', '전동화 전환 속도와 지역별 수요 차이', '가격 경쟁 및 생산 원가 압박'], jobs: ['생산·공정관리', '품질·구매·SCM', '차량 소프트웨어·데이터', '상품·해외사업 기획'], skills: ['생산·품질·공급망 프로세스 이해', '데이터 기반 원가·품질 분석', '글로벌 협업과 문제 해결 능력'], prep: ['전기차·하이브리드·내연기관의 시장별 전략 비교하기', '생산·품질·공급망 개선 경험을 수치로 정리하기', '관세·현지화 등 외부 변수가 지원 직무에 미치는 영향 분석하기'], source: '현대자동차 2025년 연간 및 4분기 실적 발표(2026.01.29)' },
        { name: 'LG전자', industry: '가전·전장·B2B·플랫폼', summary: '생활가전과 TV뿐 아니라 차량용 솔루션, HVAC, webOS 플랫폼 등 B2B와 서비스형 사업을 확대하고 있습니다.', metrics: ['2025년 연결 매출 89.2조 원(잠정)', '가전·차량용 솔루션 사업이 연간 매출 최고치 기록', 'webOS 글로벌 설치 기반 약 2억 6천만 대'], strategy: ['B2B·webOS·제품 기반 서비스·D2C 등 질적 성장 사업 확대', '차량용 솔루션과 HVAC 경쟁력 강화', 'AI 전환으로 운영 생산성과 실행 속도 개선'], opportunity: ['전장·차량용 소프트웨어와 부품', 'AI 데이터센터 냉각·HVAC', 'webOS 및 구독형 서비스 플랫폼'], risks: ['디스플레이 사업의 수익성 부담', '글로벌 가전 수요와 환율·관세 영향', 'B2B·플랫폼 신사업의 수익화 속도'], jobs: ['상품기획·마케팅', '전장·소프트웨어', '생산·품질·SCM', 'B2B 사업개발'], skills: ['제품·고객 경험과 시장 분석', 'B2B 고객 요구사항 정의', '품질·원가·납기 지표 관리'], prep: ['가전·전장·HVAC·webOS 중 지원 사업을 특정하기', 'B2B 사업의 고객과 구매 의사결정 구조 분석하기', '제품·서비스 개선 아이디어를 고객 가치와 수익성 지표로 제시하기'], source: 'LG전자 2025년 잠정 실적 및 2026년 CEO 전략 발표(2026.01)' },
        { name: '한국자산관리공사', industry: '공공·금융·자산관리', summary: '국유재산 관리, 기업·가계 재기 지원, 공공자산 가치 제고 등 공공성과 금융 전문성을 결합한 사업을 수행하는 공공기관입니다.', metrics: ['공공기관 특성상 단순 매출 비교보다 사업 성과·정책 기여·재무 건전성 지표를 함께 확인해야 합니다.'], strategy: ['국유재산의 효율적 관리와 활용 가치 제고', '취약계층·기업의 재기 지원과 금융 안전망 역할', '공공자산 데이터와 디지털 업무 혁신'], opportunity: ['공공데이터·디지털 전환 및 업무 자동화', '자산·채권·기업 구조조정 관련 분석', '정책 목적과 이용자 편의를 함께 고려하는 서비스 개선'], risks: ['정책·금리·부동산 경기 변화에 따른 업무 변동', '공공성과 효율성 간 균형', '민감한 금융·개인정보의 안전한 처리'], jobs: ['일반행정·사업관리', '금융·자산관리', '데이터·IT'], skills: ['공공기관 NCS 및 직무 기초', '문서 작성·자료 분석·보고 능력', '금융·법률·부동산 관련 기초 이해'], prep: ['기관의 주요 사업과 정책 목적을 사업별로 정리하기', '공공성과 효율성을 함께 개선한 경험을 STAR로 준비하기', 'NCS와 지원 직무의 법·금융·데이터 기초를 병행하기'], source: '기관 사업 소개 및 공시자료 확인 필요' }
      ];
      const companyInterviewExamples = {
        '삼성전자': [
          { q: '삼성전자의 DS와 DX 사업 중 지원 분야를 선택한 이유는 무엇인가요?', a: '저는 기술이 실제 고객의 문제를 해결하는 과정에 관심이 있어 지원했습니다. 특히 지원 분야가 담당하는 제품과 고객을 살펴보며, 기술 경쟁력뿐 아니라 품질과 사용 경험이 함께 중요하다고 생각했습니다. 학교 프로젝트에서 데이터를 분석해 문제 원인을 찾고 개선안을 제안한 경험을 바탕으로, 입사 후에는 현장의 데이터를 꼼꼼히 확인하고 유관 부서와 협업해 제품과 공정의 완성도를 높이고 싶습니다.', keywords: ['지원 사업부·제품 이해', '직무 관련 경험', '품질·협업·문제 해결'] },
          { q: 'AI 반도체 시장에서 삼성전자가 강화해야 할 경쟁력은 무엇이라고 생각하나요?', a: 'AI 반도체 시장에서는 성능뿐 아니라 전력 효율, 수율, 패키징, 고객사의 시스템과의 호환성이 함께 중요하다고 생각합니다. 따라서 고대역폭 메모리와 차세대 메모리 기술을 강화하는 동시에 고객 요구를 빠르게 반영하고 안정적인 양산 품질을 확보해야 합니다. 저는 데이터를 근거로 문제를 정의하고 개선 효과를 검증하는 방식으로 기여하고 싶습니다.', keywords: ['HBM·메모리', '수율·품질', '고객 요구·데이터 기반 개선'] }
        ],
        '네이버': [
          { q: '네이버 서비스 중 개선하고 싶은 서비스를 하나 고르고 이유를 설명해 주세요.', a: '네이버 쇼핑을 선택하겠습니다. 사용자가 원하는 상품을 빠르게 찾고 신뢰할 수 있는 정보를 바탕으로 구매하도록 돕는 것이 중요하다고 생각합니다. 검색어와 클릭, 구매 전환 데이터를 구분해 탐색 과정에서 이탈이 큰 구간을 찾고, 상품 정보의 정확도와 추천 이유 안내를 개선하겠습니다. 개선 전후에는 검색 성공률, 상세 페이지 진입률, 구매 전환율을 함께 확인하겠습니다.', keywords: ['사용자 문제 정의', '검색·추천 데이터', '전환율·검색 성공률'] },
          { q: 'AI를 네이버 플랫폼에 적용할 때 가장 중요하게 고려할 점은 무엇인가요?', a: '사용자에게 실제로 도움이 되는지와 결과를 신뢰할 수 있는지를 함께 고려해야 합니다. 검색이나 쇼핑에서 AI가 답을 제시하더라도 근거가 불명확하거나 최신 정보가 아니면 오히려 불편을 줄 수 있습니다. 따라서 정확도와 응답 속도뿐 아니라 출처 확인, 개인정보 보호, 사용자의 수정·선택권을 설계하고 반복적으로 검증해야 한다고 생각합니다.', keywords: ['사용자 효용', '정확성·신뢰성', '개인정보 보호·검증'] }
        ],
        '카카오': [
          { q: '카카오톡에 추가하면 좋을 AI 기능을 제안해 주세요.', a: '대화에서 발생한 일정과 할 일을 사용자가 동의한 범위 안에서 정리해 주는 AI 일정 도우미를 제안합니다. 단순히 내용을 요약하는 데서 끝나지 않고 날짜·장소·담당자를 추출해 사용자가 확인한 뒤 캘린더나 할 일에 등록하도록 하겠습니다. 성과는 기능 사용 후 일정 등록 완료율, 재사용률, 잘못 추출된 정보의 수정률로 측정하겠습니다. 대화 내용은 민감할 수 있으므로 명시적 동의와 삭제 기능을 기본으로 두겠습니다.', keywords: ['AI 에이전트', '대화 맥락 활용', '명시적 동의·개인정보'] },
          { q: '플랫폼 기업이 사용자 신뢰를 얻기 위해 무엇을 해야 한다고 생각하나요?', a: '편리한 기능을 제공하는 것만큼 데이터가 어떻게 사용되는지 투명하게 알리는 것이 중요합니다. 이용자가 추천이나 자동화 결과의 이유를 이해하고 원하지 않을 때 쉽게 끌 수 있어야 합니다. 서비스 기획 단계에서 개인정보 최소 수집, 명확한 동의, 오류 신고와 수정 절차를 함께 설계하겠습니다.', keywords: ['투명성', '개인정보 최소 수집', '사용자 통제권'] }
        ],
        'SK하이닉스': [
          { q: 'AI 시대에 HBM이 중요한 이유를 설명해 주세요.', a: 'AI 가속기는 대량의 데이터를 빠르게 처리해야 하므로 연산 성능뿐 아니라 메모리에서 데이터를 공급하는 속도와 효율도 중요합니다. HBM은 여러 DRAM 다이를 적층해 높은 대역폭을 제공하는 메모리로, AI 학습과 추론 시스템의 데이터 병목을 줄이는 데 기여합니다. 다만 성능 외에도 발열, 전력, 수율과 패키징 신뢰성이 중요하므로 이 요소들을 함께 고려해야 한다고 생각합니다.', keywords: ['고대역폭 메모리', 'AI 데이터 처리', '발열·전력·수율'] },
          { q: '생산 공정의 수율이 하락한다면 어떻게 대응하겠습니까?', a: '먼저 수율 정의와 측정 기간, 제품·공정 조건이 동일한지 확인해 데이터의 신뢰성을 점검하겠습니다. 이후 공정 단계와 장비, 원자재, 작업 조건별로 불량 분포를 나누어 이상이 시작된 구간을 찾겠습니다. 원인 후보를 좁힌 뒤 현장 담당자와 검증 실험을 진행하고, 개선 전후 수율과 불량 유형을 비교해 효과를 확인하겠습니다.', keywords: ['데이터 검증', '공정별 원인 분석', '개선 실험·수율'] }
        ],
        '현대자동차': [
          { q: '전기차 수요 변화에 자동차 기업은 어떻게 대응해야 한다고 생각하나요?', a: '지역별 충전 인프라와 소비자 선호, 정책, 가격 민감도가 다르기 때문에 하나의 방식만 고집하기보다 시장별 수요를 분석해야 한다고 생각합니다. 전기차와 하이브리드 등 다양한 파워트레인 선택지를 운영하면서 배터리 원가, 품질, 공급망 안정성을 함께 관리해야 합니다. 판매 데이터와 고객 의견을 지속적으로 확인해 지역별 제품과 생산 계획을 조정하는 것이 중요합니다.', keywords: ['지역별 수요', '전동화·하이브리드', '원가·품질·공급망'] },
          { q: '생산관리 직무에서 가장 중요하다고 생각하는 지표는 무엇인가요?', a: '하나의 지표만 보기보다 생산성, 불량률, 납기 준수율, 설비 가동률을 함께 보겠습니다. 생산량을 높이더라도 불량이나 안전 문제가 커지면 전체 성과가 좋아졌다고 보기 어렵기 때문입니다. 지표 간 관계를 확인하고 병목 공정을 찾아 개선안을 실행한 뒤, 품질과 납기까지 함께 개선됐는지 검증하겠습니다.', keywords: ['생산성', '불량률·납기', '안전·종합 지표'] }
        ],
        'LG전자': [
          { q: 'LG전자의 B2B 사업 확대가 중요한 이유는 무엇이라고 생각하나요?', a: 'B2B 사업은 고객사의 업무 환경과 장기 운영 요구에 맞춘 솔루션을 제공해 제품 판매를 넘어 지속적인 파트너십을 만들 수 있다는 점에서 중요하다고 생각합니다. 차량용 솔루션이나 HVAC처럼 고객별 요구가 다른 분야에서는 기술력뿐 아니라 유지보수, 품질, 공급 안정성도 경쟁력이 됩니다. 고객의 문제와 도입 효과를 수치로 정의해 제품·서비스 개선으로 연결하고 싶습니다.', keywords: ['B2B 고객 가치', '차량용 솔루션·HVAC', '장기 파트너십·품질'] },
          { q: '제품 기획에서 고객 경험과 수익성이 충돌한다면 어떻게 하겠습니까?', a: '먼저 고객 불편의 심각도와 발생 빈도, 개선에 필요한 비용을 나누어 보겠습니다. 모든 요구를 한 번에 반영하기보다 고객 만족과 사업 성과에 영향이 큰 문제부터 우선순위를 정하겠습니다. 작은 범위에서 시범 적용하고 만족도, 사용률, 비용 대비 효과를 확인한 뒤 확대 여부를 결정하겠습니다.', keywords: ['고객 불편', '우선순위·비용 효과', '시범 적용·성과 측정'] }
        ],
        '한국자산관리공사': [
          { q: '공공성과 효율성이 충돌하는 상황에서 어떤 기준으로 판단하겠습니까?', a: '공공기관의 업무는 국민에게 미치는 영향과 법령·정책 목적을 우선 확인해야 한다고 생각합니다. 그 범위 안에서 처리 절차와 비용, 소요 시간을 분석해 효율성을 높일 방법을 찾겠습니다. 예를 들어 반복 업무를 표준화하거나 디지털화하더라도 정보 접근성이 낮은 이용자를 위한 대체 절차를 마련해 공공성과 편의성을 함께 확보하겠습니다.', keywords: ['정책 목적·법령 준수', '국민 편익', '절차 개선·디지털화'] },
          { q: '한국자산관리공사의 사업 중 관심 있는 분야와 기여 방안을 말해 주세요.', a: '국유재산의 관리와 활용 분야에 관심이 있습니다. 공공자산은 보유 자체보다 국민에게 필요한 방식으로 효율적으로 활용되는 것이 중요하다고 생각합니다. 자산 현황과 이용 수요 데이터를 정리해 활용 가능성이 높은 자산을 파악하고, 관련 부서와 협업해 이용 편의와 관리 효율을 함께 높이는 데 기여하고 싶습니다.', keywords: ['국유재산 관리', '공공자산 활용', '데이터 기반 업무 개선'] }
        ]
      };
      const chosenCompany = companySamples.find(item => item.name === selectedCompany);
      const runAiSearch = () => {
        if (!aiSearchQuery.trim()) return;
        setAiSearchSubmitted(aiSearchQuery.trim());
      };
      const runCompanySearch = () => {
        const found = companySamples.find(item => item.name.includes(companyQuery.trim()) || companyQuery.trim().includes(item.name));
        if (found) setSelectedCompany(found.name);
        else setSelectedCompany('');
      };
      return <section className="ai-hub-page">
        <div className="page-heading"><h1>AI 커리어</h1><p>나에게 필요한 취업 정보를 AI로 탐색해 보세요.</p></div>
        <div className="ai-tool-tabs">
          {aiTools.map(tool => <button key={tool} className={selectedAiTool === tool ? 'active' : ''} onClick={() => setSelectedAiTool(selectedAiTool === tool ? '' : tool)}>
            <Sparkles size={16}/>{tool}<ChevronRight size={15}/>
          </button>)}
        </div>
        {!selectedAiTool && <div className="ai-tool-intro">
          <div className="ai-intro-icon"><Sparkles size={25}/></div>
          <h2>어떤 도움이 필요하신가요?</h2>
          <p>AI 검색으로 취업 정보를 찾고, 기업분석으로 지원 전략을 세워보세요.</p>
          <div className="ai-quick-actions">
            <button onClick={() => setSelectedAiTool('AI 검색')}><Search size={19}/><b>AI 검색</b><small>직무·자격증·취업 정보 찾기</small></button>
            <button onClick={() => setSelectedAiTool('기업분석')}><Building2 size={19}/><b>기업분석</b><small>기업 정보와 준비 전략 확인</small></button>
          </div>
        </div>}
        {selectedAiTool === 'AI 검색' && <div className="ai-workspace">
          <div className="ai-workspace-heading"><button onClick={() => {setSelectedAiTool('');setAiSearchSubmitted('');}}><ArrowLeft size={17}/> AI 커리어</button><h2>AI 검색</h2><p>궁금한 취업 정보를 입력해 보세요.</p></div>
          <div className="ai-query-box"><Search size={18}/><input value={aiSearchQuery} onChange={e => setAiSearchQuery(e.target.value)} onKeyDown={e => {if(e.key==='Enter') runAiSearch();}} placeholder="예: 데이터 분석 직무에 필요한 자격증"/><button onClick={runAiSearch} disabled={!aiSearchQuery.trim()}>검색</button></div>
          <div className="ai-suggestion-label">추천 검색어</div>
          <div className="ai-suggestion-chips">{['산업경영공학과 취업 분야','데이터 분석 자격증','금융권 인턴 준비','서비스 기획 포트폴리오'].map(item => <button key={item} onClick={() => {setAiSearchQuery(item);setAiSearchSubmitted(item);}}>{item}</button>)}</div>
          {aiSearchSubmitted && <div className="ai-answer-card">
            <div className="ai-answer-title"><Sparkles size={17}/> 검색 결과 <span>질문: {aiSearchSubmitted}</span></div>
            <p>입력한 주제와 관련해 다음 내용을 우선 확인해 보세요.</p>
            <ul>
              <li>관심 직무의 주요 업무와 요구 역량을 채용공고에서 비교해 보세요.</li>
              <li>관련 프로젝트·대외활동 경험을 정리하고 결과를 구체적인 수치로 표현해 보세요.</li>
              <li>직무에 따라 SQLD, ADsP, 컴퓨터활용능력 등 관련 자격을 검토할 수 있어요.</li>
            </ul>
            <small>※ 현재는 화면 시연용 예시 답변이며 외부 AI 검색 서비스와 연결된 결과가 아닙니다.</small>
          </div>}
        </div>}
        {selectedAiTool === '기업분석' && <div className="ai-workspace">
          <div className="ai-workspace-heading"><button onClick={() => {setSelectedAiTool('');setSelectedCompany('');}}><ArrowLeft size={17}/> AI 커리어</button><h2>기업분석</h2><p>기업명을 선택하면 기업 정보와 직무 준비 항목을 확인할 수 있어요.</p></div>
          <div className="ai-query-box"><Search size={18}/><input value={companyQuery} onChange={e => setCompanyQuery(e.target.value)} onKeyDown={e => {if(e.key==='Enter') runCompanySearch();}} placeholder="기업명을 입력해 주세요."/><button onClick={runCompanySearch} disabled={!companyQuery.trim()}>분석</button></div>
          <div className="ai-suggestion-label">분석 가능한 예시 기업</div>
          <div className="company-choice-grid">{companySamples.map(company => <button key={company.name} className={selectedCompany===company.name?'active':''} onClick={() => {setSelectedCompany(company.name);setCompanyQuery(company.name);}}><Building2 size={17}/><span>{company.name}</span><ChevronRight size={15}/></button>)}</div>
          {chosenCompany && <div className="company-analysis-card">
            <div className="company-analysis-top"><span>{chosenCompany.industry}</span><h3>{chosenCompany.name}</h3><p>{chosenCompany.summary}</p></div>
            <div className="company-analysis-section"><h4>핵심 사업·실적</h4><ul>{chosenCompany.metrics.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="company-analysis-section"><h4>최근 사업 방향</h4><ul>{chosenCompany.strategy.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="company-analysis-section"><h4>성장 기회</h4><ul>{chosenCompany.opportunity.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="company-analysis-section"><h4>주요 리스크·과제</h4><ul>{chosenCompany.risks.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="company-analysis-section"><h4>관심 직무 선택</h4><select value={companyJobFocus} onChange={e => setCompanyJobFocus(e.target.value)}><option value="">희망 직무를 선택해 주세요.</option>{chosenCompany.jobs.map(item => <option key={item}>{item}</option>)}</select></div>
            <div className="company-analysis-section"><h4>직무별 요구 역량</h4><ul>{chosenCompany.skills.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="company-analysis-section"><h4>CareerNav 취업 방향 제안</h4><ol>{chosenCompany.prep.map(item => <li key={item}>{item}</li>)}</ol>{companyJobFocus && <div className="company-personal-plan"><b>{companyJobFocus} 준비 액션</b><p>① 해당 직무의 최근 채용공고 3건을 비교해 공통 요구 역량을 추출하세요.</p><p>② 관련 프로젝트 1개를 선정해 본인 역할·사용 도구·성과를 포트폴리오로 정리하세요.</p><p>③ 이 기업의 사업 방향과 연결되는 개선 아이디어를 1페이지로 작성하세요.</p></div>}</div>
            <div className="company-analysis-section company-interview-section"><h4>{chosenCompany.name} 면접 예상 질문·모범답안</h4><p className="company-interview-guide">기업의 사업 방향을 반영한 연습용 예시 답변입니다. 본인의 실제 경험과 지원 직무에 맞게 수정해 사용하세요.</p>{(companyInterviewExamples[chosenCompany.name] || []).map((item,index) => {const answerKey = `${chosenCompany.name}-${index}`; const isOpen = openCompanyAnswer === answerKey; return <article className="company-interview-item" key={answerKey}><div className="company-interview-question"><b>Q{index+1}. {item.q}</b><button type="button" onClick={() => setOpenCompanyAnswer(isOpen ? null : answerKey)}>{isOpen ? '모범답안 접기' : '모범답안 보기'} <ChevronRight size={14}/></button></div>{isOpen && <div className="company-interview-answer"><b>모범답안 예시</b><p>{item.a}</p><b>핵심 키워드</b><div className="ai-suggestion-chips">{item.keywords.map(word => <span key={word}>{word}</span>)}</div><small>답변 팁: 본인의 프로젝트·대외활동·근로 경험에서 실제 사례와 결과를 넣으면 더 설득력 있어요.</small></div>}</article>;})}</div>
            <small>자료 기준: {chosenCompany.source}. 재무 수치는 회사가 공시한 2025년 실적 기준이며, 사업 방향은 회사 발표를 요약한 것입니다. 직무별 요구 역량과 준비 제안은 CareerNav의 해석이며 실제 채용공고와 다를 수 있습니다.</small>
          </div>}
        </div>}
        {selectedAiTool === 'AI 면접' && <div className="ai-workspace">
          <div className="ai-workspace-heading"><button onClick={() => {setSelectedAiTool('');setInterviewFeedback(null);if(cameraStreamRef.current){cameraStreamRef.current.getTracks().forEach(track=>track.stop());cameraStreamRef.current=null;setCameraOn(false);}}}><ArrowLeft size={17}/> AI 커리어</button><h2>AI 모의면접</h2><p>스케치 화면을 반영한 화상 모의면접과 기업별 면접 기출 분석을 이용해 보세요.</p></div>
          <div className="interview-view-tabs">{['화상 모의면접','기업별 기출 분석'].map(view => <button type="button" key={view} className={interviewView===view?'active':''} onClick={() => setInterviewView(view)}>{view}</button>)}</div>
          {interviewView === '화상 모의면접' && <section className="interview-video-section">
            <div className="interview-video-toolbar"><div><b>AI 화상 면접실</b><small>카메라와 마이크 권한을 허용하면 실제 영상이 표시됩니다.</small></div><span className={cameraOn?'camera-status on':'camera-status'}>{cameraOn?'● 연결됨':'○ 대기 중'}</span></div>
            <div className="interview-video-grid">
              <div className="interview-video-panel ai-interviewer-panel"><div className="video-panel-label">AI 면접관</div><div className="ai-interviewer-avatar"><div className="avatar-face"><i></i><i></i><b></b></div><span>AI INTERVIEWER</span></div><div className="video-caption">안녕하세요. 면접을 시작하겠습니다.</div></div>
              <div className="interview-video-panel candidate-panel"><div className="video-panel-label">면접 지원자</div><video ref={candidateVideoRef} autoPlay playsInline muted className={cameraOn?'candidate-video visible':'candidate-video'} />{!cameraOn && <div className="camera-placeholder"><UserRound size={38}/><span>카메라를 켜면 모습이 표시됩니다.</span></div>}<div className="video-caption">내 화면</div></div>
            </div>
            <div className="interview-video-controls"><button type="button" className={cameraOn?'outline-button':'primary-button'} onClick={toggleInterviewCamera}>{cameraOn?'카메라·마이크 끄기':'카메라·마이크 켜기'}</button><span>면접 연습은 아래 질문 카드에서 이어서 진행할 수 있어요.</span></div>
            {cameraError && <p className="camera-error" role="alert">{cameraError}</p>}
          </section>}
          {interviewView === '기업별 기출 분석' && <section className="company-question-bank">
            <div className="company-question-heading"><b>기업별 AI 면접 기출 분석</b><p>기업을 선택해 면접 질문 유형과 답변 준비 포인트를 확인하세요.</p></div>
            <label htmlFor="interview-company-select">기업 선택</label>
            <select id="interview-company-select" value={interviewCompany} onChange={e=>setInterviewCompany(e.target.value)}><option>삼성전자</option><option>SK하이닉스</option><option>현대자동차</option><option>네이버</option><option>카카오</option><option>국민은행</option></select>
            <div className="company-question-summary"><b>{interviewCompany}</b><span>기업·직무 분석 기반 연습 질문</span></div>
            {( {
              '삼성전자': [
                {type:'직무 역량',q:'지원 직무와 관련해 가장 깊이 있게 수행한 프로젝트를 설명해 주세요.',tip:'본인의 역할, 사용한 기술·도구, 문제 해결 과정과 결과를 구체적으로 정리하세요.',keywords:['직무 이해','문제 해결','성과']},
                {type:'상황 대처',q:'제한된 시간 안에 예상하지 못한 품질 문제가 발생하면 어떻게 대응하겠습니까?',tip:'문제 범위 파악 → 원인 분석 → 우선 조치 → 재발 방지 순서로 답변하세요.',keywords:['품질','분석','재발 방지']},
                {type:'인성·경험',q:'팀원과 의견이 달랐던 상황에서 어떻게 합의점을 찾았나요?',tip:'상대 의견을 확인한 뒤 데이터와 공동 목표를 기준으로 조율한 사례를 준비하세요.',keywords:['협업','소통','조율']}
              ],
              'SK하이닉스': [
                {type:'직무 역량',q:'반도체 산업의 변화가 지원 직무에 미치는 영향을 설명해 주세요.',tip:'산업 변화와 직무의 연결점을 짚고 본인이 기여할 수 있는 부분을 덧붙이세요.',keywords:['산업 이해','직무 전문성','기여']},
                {type:'문제 해결',q:'공정 또는 업무 데이터에서 이상 징후를 발견하면 어떤 순서로 확인하겠습니까?',tip:'데이터 검증, 원인 후보 도출, 현장 확인, 개선 효과 측정으로 구조화하세요.',keywords:['데이터 분석','공정 개선','검증']},
                {type:'인성·경험',q:'실패를 경험한 뒤 개선한 사례를 말해 주세요.',tip:'실패 자체보다 원인을 어떻게 받아들이고 행동을 바꿨는지 설명하세요.',keywords:['실패 경험','학습','개선']}
              ],
              '현대자동차': [
                {type:'직무 역량',q:'모빌리티 산업의 변화 속에서 지원 직무가 준비해야 할 역량은 무엇이라고 생각하나요?',tip:'산업 트렌드를 나열하기보다 지원 직무와 연결해 설명하세요.',keywords:['모빌리티','미래 역량','직무 이해']},
                {type:'상황 대처',q:'고객 요구와 개발·생산 일정이 충돌할 때 어떻게 조율하겠습니까?',tip:'고객 영향, 안전·품질, 일정 리스크를 기준으로 우선순위를 제시하세요.',keywords:['고객 관점','우선순위','협업']},
                {type:'인성·경험',q:'새로운 환경이나 도구를 빠르게 익혀 성과를 낸 경험이 있나요?',tip:'학습 방법과 실제 적용 결과를 함께 말해 주세요.',keywords:['학습 민첩성','적응','성과']}
              ],
              '네이버': [
                {type:'직무 역량',q:'사용자 경험을 개선하기 위해 데이터를 활용한다면 어떤 지표를 보겠습니까?',tip:'사용자 여정에 맞는 핵심 지표를 고르고 지표 선택 이유를 설명하세요.',keywords:['사용자 중심','데이터','제품 개선']},
                {type:'문제 해결',q:'서비스 지표가 갑자기 하락했을 때 원인을 어떻게 분석하겠습니까?',tip:'측정 오류 여부부터 확인하고 구간·사용자군별로 원인을 좁혀 가세요.',keywords:['가설 수립','지표 분석','실험']},
                {type:'인성·경험',q:'불확실한 상황에서 스스로 목표를 정하고 실행한 경험을 말해 주세요.',tip:'목표 설정 기준과 실행 중 수정한 내용을 포함하세요.',keywords:['주도성','실행력','학습']}
              ],
              '카카오': [
                {type:'직무 역량',q:'사용자 관점에서 기존 서비스를 개선한다면 어떤 문제부터 해결하겠습니까?',tip:'문제의 빈도와 영향도를 기준으로 우선순위를 설명하세요.',keywords:['사용자 경험','문제 정의','우선순위']},
                {type:'상황 대처',q:'빠른 출시와 완성도 높은 품질 사이에서 어떻게 판단하겠습니까?',tip:'핵심 기능, 사용자 영향, 위험 수준을 기준으로 판단 근거를 제시하세요.',keywords:['제품 판단','품질','실행']},
                {type:'인성·경험',q:'다양한 배경의 팀원과 협업해 결과를 만든 경험을 말해 주세요.',tip:'역할 분담과 커뮤니케이션 방식을 구체적으로 설명하세요.',keywords:['협업','소통','성과']}
              ],
              '국민은행': [
                {type:'직무 역량',q:'디지털 금융 환경에서 은행 서비스가 강화해야 할 경쟁력은 무엇이라고 생각하나요?',tip:'고객 신뢰, 편의성, 보안 중 핵심 관점을 정해 근거를 제시하세요.',keywords:['디지털 금융','고객 신뢰','보안']},
                {type:'상황 대처',q:'고객 편의와 금융 규정 준수가 충돌하는 상황에서 어떻게 대응하겠습니까?',tip:'규정과 소비자 보호를 우선하면서 대안을 찾는 과정을 설명하세요.',keywords:['준법','소비자 보호','대안']},
                {type:'인성·경험',q:'고객의 불편을 듣고 문제를 해결한 경험을 말해 주세요.',tip:'고객의 요구를 정확히 파악하고 해결 결과를 설명하세요.',keywords:['고객 중심','경청','문제 해결']}
              ]
            }[interviewCompany] || []).map((item,index)=><article className="company-question-item" key={`${interviewCompany}-${index}`}><div className="company-question-item-top"><span>{item.type}</span><b>Q{index+1}</b></div><h4>{item.q}</h4><p><b>답변 준비 포인트</b> {item.tip}</p><div className="ai-suggestion-chips">{item.keywords.map(word=><span key={word}>{word}</span>)}</div></article>)}
            <small className="company-question-disclaimer">※ 위 문항은 공개된 실제 기출문제라고 단정할 수 없는 기업·직무 분석 기반 연습용 예상 질문입니다. 공식 기출 자료가 확인되면 출처와 기준일을 별도로 표시해야 합니다.</small>
          </section>}
          <div className="interview-setup-card">
            <label>지원 직무</label>
            <select value={interviewRole} onChange={e => {setInterviewRole(e.target.value);setInterviewQuestionIndex(0);setInterviewFeedback(null);}}>
              {['서비스 기획','데이터 분석','마케팅','경영·일반 사무','금융·공기업','소프트웨어 개발','반도체·생산관리','영업·사업개발'].map(role => <option key={role}>{role}</option>)}
            </select>
            <label>면접 유형</label>
            <div className="interview-mode-grid">{['실전 모의면접','직무 역량','인성·경험','압박·꼬리질문'].map(mode => <button key={mode} className={interviewMode===mode?'active':''} onClick={() => {setInterviewMode(mode);setInterviewQuestionIndex(0);setInterviewFeedback(null);}}>{mode}</button>)}</div>
            <button className="primary-button" onClick={() => {setInterviewQuestionIndex(0);setInterviewAnswers([]);setInterviewAnswer('');setInterviewFeedback(null);}}>면접 연습 시작</button>
          </div>
          {(() => {
            const questionBank = {
              '서비스 기획': ['사용자 불편을 발견하고 서비스 개선으로 연결했던 경험을 설명해 주세요.','서비스의 핵심 지표를 하나 선택하고, 지표가 하락했을 때 원인을 어떻게 분석하겠습니까?','출시 일정과 사용자 요구가 충돌할 때 우선순위를 어떻게 정하겠습니까?','기획한 기능의 성과를 어떤 KPI로 측정하겠습니까?'],
              '데이터 분석': ['분석 결과가 현업의 예상과 다르게 나왔을 때 어떻게 검증하겠습니까?','결측치와 이상치가 많은 데이터를 어떻게 처리하겠습니까?','분석 결과를 비전문가에게 설득력 있게 전달한 경험을 말해 주세요.','분석 결과가 실제 의사결정에 기여했는지 어떻게 확인하겠습니까?'],
              '마케팅': ['타깃 고객을 정의하고 캠페인 전략을 세운 경험을 설명해 주세요.','광고 성과가 하락했을 때 어떤 지표부터 확인하겠습니까?','예산이 제한된 상황에서 채널별 마케팅 비용을 어떻게 배분하겠습니까?','브랜드 인지도와 실제 구매 전환을 함께 높이려면 어떻게 하겠습니까?'],
              '경영·일반 사무': ['반복적인 업무를 개선하거나 효율화한 경험을 설명해 주세요.','여러 부서의 요청이 동시에 들어오면 어떤 기준으로 처리하겠습니까?','자료의 오류를 발견했을 때 어떻게 대응하고 재발을 막겠습니까?','정확성과 처리 속도가 충돌할 때 어떻게 균형을 잡겠습니까?'],
              '금융·공기업': ['공공성과 수익성이 충돌하는 상황에서 어떤 기준으로 판단하겠습니까?','금융·경제 환경의 변화가 지원 기관의 사업에 미치는 영향을 설명해 주세요.','규정과 절차를 지키면서 민원인의 문제를 해결한 경험을 말해 주세요.','지원 기관의 주요 사업 중 개선이 필요하다고 생각하는 부분은 무엇입니까?'],
              '소프트웨어 개발': ['본인이 해결한 기술적 문제와 선택한 해결 방법을 설명해 주세요.','장애가 발생했을 때 원인을 좁히고 복구하는 절차를 설명해 주세요.','코드 품질과 개발 일정이 충돌할 때 어떻게 판단하겠습니까?','협업 중 기술적 의견 차이를 해결한 경험을 말해 주세요.'],
              '반도체·생산관리': ['공정 수율이 갑자기 하락하면 어떤 데이터부터 확인하겠습니까?','품질 문제의 근본 원인을 찾기 위해 어떤 방법을 사용하겠습니까?','생산성과 안전이 충돌하는 상황에서 어떻게 대응하겠습니까?','공정 개선의 효과를 어떤 지표로 검증하겠습니까?'],
              '영업·사업개발': ['고객의 요구와 회사의 수익성이 다를 때 어떻게 협상하겠습니까?','매출 목표를 달성하지 못했을 때 원인을 어떻게 분석하겠습니까?','신규 시장 진입 가능성을 평가할 때 어떤 데이터를 보겠습니까?','장기 고객 관계를 유지하기 위해 어떤 활동을 하겠습니까?']
            };
            const roleQuestions = questionBank[interviewRole] || questionBank['서비스 기획'];
            const modeQuestions = {
              '직무 역량': [
                `${interviewRole} 직무에서 가장 중요하다고 생각하는 역량 한 가지를 고르고, 이를 증명할 경험을 말해 주세요.`,
                '업무 성과를 측정할 핵심 지표를 정하고 그 이유를 설명해 주세요.',
                '제한된 시간과 데이터만 주어진다면 어떤 순서로 문제를 해결하겠습니까?',
                '입사 후 3개월 안에 해당 직무에서 만들고 싶은 성과는 무엇입니까?'
              ],
              '인성·경험': [
                '팀원과 의견이 달랐던 경험과 갈등을 해결한 과정을 말해 주세요.',
                '실패하거나 기대만큼 성과를 내지 못했던 경험에서 무엇을 배웠습니까?',
                '본인의 강점이 조직이나 팀에 기여했던 사례를 설명해 주세요.',
                '스트레스가 큰 상황에서 업무 우선순위를 정하고 관리하는 방법은 무엇입니까?'
              ],
              '압박·꼬리질문': [
                '그 경험에서 본인이 직접 기여한 부분이 정확히 무엇인가요?',
                '그 방법 말고 다른 대안은 검토하지 않았나요? 선택하지 않은 이유는 무엇인가요?',
                '성과가 본인의 행동 때문이라는 것을 어떤 근거로 설명할 수 있나요?',
                '같은 문제가 다시 발생한다면 이번에는 무엇을 다르게 하겠습니까?'
              ]
            };
            const questions = interviewMode === '실전 모의면접' ? roleQuestions : modeQuestions[interviewMode];
            const question = questions[interviewQuestionIndex % questions.length];
            const evaluateAnswer = () => {
              const answer = interviewAnswer.trim();
              if (answer.length < 20) { setInterviewFeedback({score:0, title:'답변을 조금 더 구체화해 보세요.', points:['상황과 본인의 역할을 먼저 설명해 주세요.','어떤 행동을 했는지 구체적인 사례를 추가해 주세요.','결과나 배운 점을 한 문장으로 마무리해 보세요.']}); return; }
              const hasSituation = /(상황|당시|문제|목표|배경)/.test(answer);
              const hasAction = /(분석|실행|개선|진행|해결|기획|설계|협업|수행)/.test(answer);
              const hasResult = /(결과|성과|달성|증가|감소|개선|%|건|명|원)/.test(answer);
              const hasRole = /(제가|저는|담당|주도|직접)/.test(answer);
              const score = 55 + [hasSituation,hasAction,hasResult,hasRole].filter(Boolean).length * 10 + (answer.length > 180 ? 5 : 0);
              const points = [];
              if (!hasSituation) points.push('답변 첫 부분에 당시 상황과 해결해야 했던 문제를 짧게 설명해 주세요.');
              if (!hasRole) points.push('팀 성과와 구분해 본인이 맡은 역할과 기여를 분명히 해 주세요.');
              if (!hasAction) points.push('어떤 기준과 방법으로 행동했는지 구체적인 과정을 추가해 주세요.');
              if (!hasResult) points.push('성과를 수치·기간·전후 비교로 제시하고 배운 점을 덧붙여 주세요.');
              if (answer.length < 180) points.push('핵심 경험을 1~2문장 더 보충하면 답변의 설득력이 높아집니다.');
              if (!points.length) points.push('상황-역할-행동-결과가 잘 드러납니다. 마지막에 지원 직무에서 어떻게 활용할지 연결해 보세요.');
              setInterviewFeedback({score, title: score >= 85 ? '구조가 잘 잡힌 답변이에요.' : '좋은 출발이에요. 아래 항목을 보완해 보세요.', points});
            };
            return <div className="interview-practice-card">
              <div className="interview-question-meta"><span>{interviewRole}</span><span>{interviewMode}</span><b>질문 {interviewQuestionIndex+1} / {questions.length}</b></div>
              <h3>{question}</h3>
              <textarea rows="7" value={interviewAnswer} onChange={e => {setInterviewAnswer(e.target.value);setInterviewFeedback(null);}} placeholder="답변을 작성해 주세요. 상황-과제-행동-결과(STAR)를 활용하면 좋아요."/>
              <div className="interview-action-row">
                <button className="outline-button" onClick={() => {setInterviewAnswer('');setInterviewFeedback(null);}}>다시 작성</button>
                <button className="primary-button" disabled={!interviewAnswer.trim()} onClick={evaluateAnswer}>답변 피드백 받기</button>
              </div>
              {interviewFeedback && <div className="interview-feedback">
                <div className="interview-score"><span>답변 구조 점검</span><b>{interviewFeedback.score === 0 ? '보완 필요' : `${interviewFeedback.score}점`}</b></div>
                <h4>{interviewFeedback.title}</h4>
                <ul>{interviewFeedback.points.map(point => <li key={point}>{point}</li>)}</ul>
                <small>※ 현재 평가는 답변의 구조와 키워드를 기준으로 한 시연용 규칙 기반 피드백이며, 실제 AI 평가나 합격 가능성 예측이 아닙니다.</small>
              </div>}
              <div className="interview-next-row">
                <button onClick={() => {setInterviewQuestionIndex((interviewQuestionIndex+questions.length-1)%questions.length);setInterviewAnswer('');setInterviewFeedback(null);}}>이전 질문</button>
                <button onClick={() => {setInterviewAnswers(prev => [...prev,{question,answer:interviewAnswer}]);setInterviewQuestionIndex((interviewQuestionIndex+1)%questions.length);setInterviewAnswer('');setInterviewFeedback(null);}}>다음 질문 <ChevronRight size={15}/></button>
              </div>
            </div>;
          })()}
        </div>}
      </section>;
    }
    if (activeTab === '멘토 관리') return <section className="mentor-management-page">
      <div className="page-heading"><span className="eyebrow">MENTOR CENTER</span><h1>멘토 관리</h1><p>멘토링 신청과 일정, 프로필을 관리하세요.</p></div>
      <div className="mentor-manage-tabs">{['신청 관리','일정 관리','프로필 관리','멘토링 이력'].map(x=><button key={x} className={mentorManageTab===x?'active':''} onClick={()=>setMentorManageTab(x)}>{x}</button>)}</div>
      {mentorManageTab==='신청 관리' && <><div className="stats-grid"><div><small>전체 신청</small><b>{mentorRequestList.length}건</b></div><div><small>대기 중</small><b>{mentorRequestList.filter(x=>x.status==='신청 대기').length}건</b></div></div>{mentorRequestList.map(item=><article className="mentor-request-card" key={item.id}><div><b>{item.name} 님</b><span className="mentor-request-status">{item.status}</span></div><p>{item.purpose}</p><small>{item.date} · {item.time} · {item.method}</small><button className="outline-button full mentee-profile-toggle" onClick={()=>setMentorSelectedMentee(mentorSelectedMentee===item.id?null:item.id)}>{mentorSelectedMentee===item.id?'멘티 프로필 닫기':'멘티 프로필 보기'} <ChevronDown size={15}/></button>{mentorSelectedMentee===item.id && <div className="mentee-profile-panel"><div className="mentee-profile-title"><b>{item.profile?.name || item.name}님의 멘티 프로필</b><span>신청 시 제출한 정보</span></div><div className="mentee-profile-section"><h4>학력 및 희망 진로</h4><dl><div><dt>학교 / 전공</dt><dd>{item.profile?.school || '정보 미입력'}</dd></div><div><dt>학년 / 졸업 상태</dt><dd>{item.profile?.grade || '정보 미입력'}</dd></div><div><dt>학점</dt><dd>{item.profile?.gpa || '정보 미입력'}</dd></div><div><dt>희망 직무</dt><dd>{item.profile?.target || '정보 미입력'}</dd></div><div><dt>희망 기업</dt><dd>{item.profile?.desiredCompany || '정보 미입력'}</dd></div><div><dt>현재 준비 단계</dt><dd>{item.profile?.prepStage || '정보 미입력'}</dd></div></dl></div><div className="mentee-profile-section"><h4>직무 역량 및 경험</h4><dl><div><dt>자격증</dt><dd>{item.profile?.certificates || '정보 미입력'}</dd></div><div><dt>활용 가능 도구</dt><dd>{item.profile?.skills || '정보 미입력'}</dd></div><div><dt>대외활동</dt><dd>{item.profile?.activities || '정보 미입력'}</dd></div><div><dt>인턴·실무 경험</dt><dd>{item.profile?.experience || '정보 미입력'}</dd></div><div className="mentee-profile-wide"><dt>프로젝트 경험</dt><dd>{item.profile?.projects || '정보 미입력'}</dd></div><div className="mentee-profile-wide"><dt>포트폴리오</dt><dd>{item.profile?.portfolio || '정보 미입력'}</dd></div></dl></div><div className="mentee-profile-section mentee-profile-message"><h4>멘티 소개 및 상담 요청</h4><p>{item.profile?.intro || '소개 내용이 없습니다.'}</p><p><b>멘토에게 받고 싶은 피드백</b><br/>{item.profile?.preferredFeedback || item.purpose}</p></div></div>}{item.status==='신청 대기'&&<div className="mentor-request-actions"><button onClick={()=>setMentorRequestList(prev=>prev.map(x=>x.id===item.id?{...x,status:'수락'}:x))}>수락</button><button onClick={()=>setMentorRequestList(prev=>prev.map(x=>x.id===item.id?{...x,status:'거절'}:x))}>거절</button></div>}</article>)}</>}
      {mentorManageTab==='일정 관리' && <><div className="mentor-calendar-head"><div><span className="eyebrow">{new Date(`${mentorCalendarMonth}-01T00:00:00`).toLocaleString('en-US',{month:'long'}).toUpperCase()} {mentorCalendarMonth.slice(0,4)}</span><h2>{Number(mentorCalendarMonth.slice(0,4))}년 {Number(mentorCalendarMonth.slice(5,7))}월</h2></div><span className="calendar-event-count">등록 일정 {mentorSchedule.length}개</span></div><div className="mentor-calendar"><div className="mentor-calendar-weekdays">{'일 월 화 수 목 금 토'.split(' ').map(d=><b key={d}>{d}</b>)}</div><div className="mentor-calendar-days">{Array.from({length:42},(_,i)=>{const firstDay=new Date(`${mentorCalendarMonth}-01T00:00:00`);const day=i-firstDay.getDay()+1;const lastDay=new Date(firstDay.getFullYear(),firstDay.getMonth()+1,0).getDate();const date=day>=1&&day<=lastDay?`${mentorCalendarMonth}-${String(day).padStart(2,'0')}`:'';const event=mentorSchedule.find(x=>x.day===date);return <div key={i} className={`mentor-calendar-day ${event?'has-event':''} ${!date?'is-empty':''}`}><span>{date?day:''}</span>{event&&<small title={event.title}>{event.time}</small>}</div>})}</div></div><div className="mentor-calendar-events"><h3>등록된 멘토링 일정</h3>{mentorSchedule.map((slot,index)=><article className="mentor-calendar-event" key={`${slot.day}-${index}`}><div><b>{slot.day} · {slot.title}</b><small>{slot.time}</small></div><span className={slot.available?'available':'unavailable'}>{slot.available?'예약 가능':'예약 완료'}</span><button type="button" className="outline-button" onClick={()=>{setEditingMentorScheduleId(index);setMentorScheduleDraft({day:slot.day,time:slot.time,title:slot.title});}}>일정 수정</button>{editingMentorScheduleId===index && <div className="mentor-schedule-edit-form"><label>날짜<input type="date" value={mentorScheduleDraft.day} onChange={e=>setMentorScheduleDraft(prev=>({...prev,day:e.target.value}))}/></label><label>시간<input type="text" value={mentorScheduleDraft.time} onChange={e=>setMentorScheduleDraft(prev=>({...prev,time:e.target.value}))} placeholder="예: 오후 7시"/></label><label>멘토링 내용<input type="text" value={mentorScheduleDraft.title} onChange={e=>setMentorScheduleDraft(prev=>({...prev,title:e.target.value}))} placeholder="멘토링 주제"/></label><div className="mentor-schedule-edit-actions"><button type="button" className="primary-button" disabled={!mentorScheduleDraft.day || !mentorScheduleDraft.time.trim() || !mentorScheduleDraft.title.trim()} onClick={()=>{setMentorSchedule(prev=>prev.map((item,i)=>i===index?{...item,...mentorScheduleDraft}:item));setMentorCalendarMonth(mentorScheduleDraft.day.slice(0,7));setEditingMentorScheduleId(null);}}>수정 저장</button><button type="button" className="outline-button" onClick={()=>setEditingMentorScheduleId(null)}>취소</button></div></div>}</article>)}</div></>}
      {mentorManageTab==='프로필 관리' && <div className="mentor-profile-manage"><label>현재 근무 기업 및 부서<input value={form.currentCompany || '네이버 · 서비스기획팀'} onChange={e=>update('currentCompany',e.target.value)} placeholder="기업명 / 부서명"/></label><label>합격 기업과 부서<input value={form.previousCompany || '네이버 · 서비스 기획'} onChange={e=>update('previousCompany',e.target.value)} placeholder="합격 기업 / 부서"/></label><label>주요 경력 및 멘토 소개<textarea rows="12" value={form.experience || `네이버 서비스 기획팀에서 사용자 데이터 분석과 서비스 개선을 담당하고 있습니다. 사용자 유입 경로, 주요 기능별 이용률, 전환율 및 이탈 구간을 분석해 사용자 행동을 파악하고, 분석 결과를 바탕으로 서비스 개선 과제와 우선순위를 도출합니다.\n\n신규 기능과 기존 기능 개선 프로젝트에서는 사용자 요구사항과 시장 동향을 조사하고, 서비스 정책·화면 흐름·기능별 요구사항을 정의합니다. 기획안을 개발·디자인·운영 조직과 조율해 실제 서비스에 반영하고, 배포 후에는 핵심 지표와 사용자 피드백을 확인해 개선 효과를 점검합니다.\n\n멘토링에서는 서비스 기획 직무의 실제 업무 프로세스, 사용자 문제 정의, KPI 설계, 데이터 분석 결과 해석, 기획서와 요구사항 정의서 작성, 포트폴리오 구성 및 IT 플랫폼 기업 면접 준비를 구체적으로 도와드릴 수 있습니다.`} onChange={e=>update('experience',e.target.value)} placeholder="담당 업무, 수행 프로젝트, 멘토링 가능 분야를 구체적으로 작성해 주세요."/></label><div className="mentor-profile-hint">프로필 소개에는 담당 업무, 직접 수행한 프로젝트, 활용 도구, 성과, 멘티에게 제공할 수 있는 도움을 구체적으로 작성해 주세요.</div><button className="primary-button" onClick={()=>alert('멘토 프로필이 시연 화면에 반영되었습니다. 실제 저장은 Supabase 연결이 필요합니다.')}>프로필 저장</button></div>}
      {mentorManageTab==='멘토링 이력' && <div className="mentor-history-list"><div className="stats-grid"><div><small>완료된 멘토링</small><b>{mentorHistory.length}건</b></div><div><small>평균 만족도</small><b>5.0 / 5.0</b></div></div>{mentorHistory.map(item=><article className="mentor-history-card" key={item.id}><div className="mentor-history-top"><b>{item.name} 멘티</b><span>{item.date}</span></div><strong>{item.topic}</strong><small>{item.method} · 만족도 {item.rating}</small><p>{item.memo}</p></article>)}</div>}
      <p className="tiny muted">※ 현재 멘토 관리 화면은 시연용 상태 데이터입니다. 실제 신청 공유·일정 예약·저장은 Supabase 연동이 필요합니다.</p>
    </section>;
    if (activeTab === '관리자') {
      if (userType !== '관리자') return <section className="admin-dashboard-page"><h1>접근 권한이 없습니다.</h1><p>관리자 계정으로 로그인해 주세요.</p></section>;
      const adminMenu = ['대시보드','회원 관리','합격자 DB','직무 스펙 DB','커뮤니티 관리','고객센터·신고','광고·정산'];
      const filteredAdminMembers = adminMembers.filter(m => (adminMemberFilter === '전체' || m.type === adminMemberFilter) && `${m.name} ${m.email}`.toLowerCase().includes(adminMemberSearch.toLowerCase()));
      return <section className="admin-dashboard-page">
        <div className="admin-header"><div><span className="eyebrow">CAREERNAV ADMIN</span><h1>관리자 페이지</h1><p>안녕하세요, 관리자님. 오늘의 서비스 운영 현황입니다.</p></div><span className="admin-secure-label"><ShieldCheck size={15}/> ADMIN ONLY</span></div>
        <div className="admin-menu-tabs">{adminMenu.map(x=><button key={x} className={adminSection===x?'active':''} onClick={()=>setAdminSection(x)}>{x}</button>)}</div>
        {adminSection==='대시보드' && <><div className="admin-section-heading"><h2>운영 현황</h2><small>서비스 운영 현황 · 시연용 회원 데이터</small></div><div className="admin-stats-grid"><article><small>전체 회원</small><b>{adminMembers.length.toLocaleString()}명</b><span>등록 회원</span></article><article><small>취업준비생</small><b>{adminMembers.filter(x=>x.type==='취업준비생').length}명</b><span>회원 유형</span></article><article><small>합격생·현직자</small><b>{adminMembers.filter(x=>x.type==='합격생 / 현직자').length}명</b><span>회원 유형</span></article><article><small>멘토 승인 대기</small><b>{adminReviewList.filter(x=>x.status==='검토 대기').length}건</b><span>증빙서류 검토</span></article></div><div className="admin-panel"><h3>오늘 확인할 업무</h3><div className="admin-task-row"><span>멘토 승인 대기</span><b>{adminReviewList.filter(x=>x.status==='검토 대기').length}건</b><button onClick={()=>setAdminSection('회원 관리')}>확인</button></div><div className="admin-task-row"><span>미답변 고객 문의</span><b>{adminInquiries.filter(x=>x.status==='답변 대기').length}건</b><button onClick={()=>setAdminSection('고객센터·신고')}>확인</button></div><div className="admin-task-row"><span>신고 확인 대기</span><b>{adminReports.filter(x=>x.status==='확인 대기').length}건</b><button onClick={()=>setAdminSection('고객센터·신고')}>확인</button></div></div></>}
        {adminSection==='회원 관리' && <><div className="admin-section-heading"><h2>회원 관리</h2><small>회원 검색 및 유형별 조회</small></div><input className="admin-search" value={adminMemberSearch} onChange={e=>setAdminMemberSearch(e.target.value)} placeholder="이름 또는 이메일 검색"/><div className="admin-filter-tabs">{['전체','취업준비생','합격생 / 현직자'].map(x=><button className={adminMemberFilter===x?'active':''} key={x} onClick={()=>setAdminMemberFilter(x)}>{x}</button>)}</div>{filteredAdminMembers.map(m=><article className="admin-list-card" key={m.id}><div><b>{m.name}</b><small>{m.email}</small><span>{m.type}</span></div><label>상태<select value={m.status} onChange={e=>setAdminMembers(prev=>prev.map(x=>x.id===m.id?{...x,status:e.target.value}:x))}><option>정상</option><option>이용 제한</option></select></label></article>)}<h3 className="admin-subheading">멘토·회원 인증 승인</h3>{adminReviewList.map(item=><article className="admin-list-card" key={item.id}><div><b>{item.name}</b><small>{item.type}</small><span>제출 서류: {item.docs}</span></div><div className="admin-actions"><b>{item.status}</b><button onClick={()=>{setAdminReviewList(prev=>prev.map(x=>x.id===item.id?{...x,status:'승인'}:x));if(item.name===form.name)setMentorVerificationStatus('승인');}}>승인</button><button onClick={()=>setAdminReviewList(prev=>prev.map(x=>x.id===item.id?{...x,status:'보완 요청'}:x))}>보완 요청</button></div></article>)}</>}
        {adminSection==='합격자 DB' && <><div className="admin-section-heading"><h2>합격자 데이터베이스</h2><small>등록 합격자 스펙과 제출 증빙자료를 확인합니다.</small></div><div className="admin-stats-grid"><article><small>등록 합격자</small><b>{adminSuccessProfiles.length}명</b></article><article><small>검토 대기 자료</small><b>{adminReviewList.filter(x=>x.status==='검토 대기').length}건</b></article></div><div className="admin-panel"><h3>등록 합격자 스펙</h3>{adminSuccessProfiles.map(profile=><article className="admin-list-card candidate-profile-row" key={profile.id}><div><b>{profile.name} · {profile.company} {profile.role}</b><small>{profile.school} {profile.major} · 학점 {profile.gpa}</small><span>자격증: {profile.certs}</span></div><button onClick={()=>setOpenedReviewId(openedReviewId===profile.id?null:profile.id)}>스펙 상세 보기</button>{openedReviewId===profile.id&&<div className="candidate-detail-panel"><p><b>대외활동</b><br/>{profile.activities}</p><p><b>인턴·실무 경험</b><br/>{profile.experience}</p><p><b>활용 도구</b><br/>{profile.skills}</p><p><b>합격 및 프로젝트 후기</b><br/>{profile.story}</p></div>}</article>)}</div><div className="admin-panel"><h3>검토 대기 자료</h3>{adminReviewList.filter(x=>x.status==='검토 대기').map(item=><article className="admin-list-card" key={item.id}><div><b>{item.name}</b><small>{item.type} · {item.docs}</small><span>{item.status}</span></div><button onClick={()=>setOpenedReviewId(openedReviewId===`review-${item.id}`?null:`review-${item.id}`)}>제출 자료 보기</button>{openedReviewId===`review-${item.id}`&&<div className="candidate-detail-panel"><p><b>제출자</b> {item.name}</p><p><b>제출 서류</b> {item.docs}</p><p><b>검토 항목</b> 본인 확인, 학력·경력 정보, 합격 또는 재직 사실</p><p><b>자료 미리보기</b> 시연용 증빙자료 정보입니다. 실제 파일 업로드 및 열람은 서버 저장소 연동이 필요합니다.</p><div className="admin-actions"><button onClick={()=>{setAdminReviewList(prev=>prev.map(x=>x.id===item.id?{...x,status:'승인'}:x));if(item.name===form.name)setMentorVerificationStatus('승인');}}>승인</button><button onClick={()=>setAdminReviewList(prev=>prev.map(x=>x.id===item.id?{...x,status:'보완 요청'}:x))}>보완 요청</button></div></div>}</article>)}</div></>}
        {adminSection==='직무 스펙 DB' && <><div className="admin-section-heading"><h2>직무 스펙 데이터 관리</h2><small>직무별 필수·우대 조건 관리</small></div><label className="admin-field">직무 분야<select><option>사업관리</option><option>경영·회계사무</option><option>금융·보험</option><option>IT·데이터</option><option>마케팅·홍보</option></select></label><label className="admin-field">세부 직무<input defaultValue="서비스 기획"/></label><label className="admin-field">필수 자격 및 역량<textarea rows="3" defaultValue="직무 관련 기초 지식, 문서 작성 및 데이터 분석 능력"/></label><label className="admin-field">우대 자격 및 경험<textarea rows="3" defaultValue="관련 자격증, 인턴 경험, 프로젝트 수행 경험"/></label><button className="primary-button" onClick={()=>alert('시연 화면입니다. 실제 DB 저장은 Supabase 연동이 필요합니다.')}>직무 스펙 저장</button></>}
        {adminSection==='커뮤니티 관리' && <><div className="admin-section-heading"><h2>커뮤니티 게시글·댓글 관리</h2><small>비방, 모욕, 혐오 표현 등 운영정책 위반 콘텐츠를 즉시 조치합니다.</small></div><div className="admin-panel"><h3>게시글 관리</h3>{communityPosts.length===0 && <p className="admin-help">관리할 게시글이 없습니다.</p>}{communityPosts.map(post=><article className="admin-list-card" key={post.id}><div><b>{post.title}</b><small>{post.author} · {post.category} · {post.date}</small><span>{post.content}</span></div><div className="admin-actions"><button onClick={()=>{setCommunityPosts(prev=>prev.filter(x=>x.id!==post.id));setCommunityComments(prev=>{const next={...prev};delete next[post.id];return next;});if(selectedCommunityPostId===post.id)setSelectedCommunityPostId(null);}}>게시글 삭제</button><button className="danger-button" onClick={()=>{setAdminMembers(prev=>prev.map(m=>m.name===post.author?{...m,status:'이용 제한'}:m));setCommunityPosts(prev=>prev.filter(x=>x.id!==post.id));}}>작성자 제재</button></div></article>)}</div><div className="admin-panel"><h3>댓글 관리</h3>{Object.entries(communityComments).flatMap(([postId, comments])=>comments.map(comment=>({...comment,postId:Number(postId)}))).length===0 && <p className="admin-help">관리할 댓글이 없습니다.</p>}{Object.entries(communityComments).flatMap(([postId, comments])=>comments.map(comment=>({...comment,postId:Number(postId)}))).map(comment=><article className="admin-list-card" key={`${comment.postId}-${comment.id}`}><div><b>{comment.text}</b><small>{comment.author} · 게시글 #{comment.postId} · {comment.date}</small></div><div className="admin-actions"><button onClick={()=>setCommunityComments(prev=>({...prev,[comment.postId]:(prev[comment.postId]||[]).filter(x=>x.id!==comment.id)}))}>댓글 삭제</button><button className="danger-button" onClick={()=>{setAdminMembers(prev=>prev.map(m=>m.name===comment.author?{...m,status:'이용 제한'}:m));setCommunityComments(prev=>({...prev,[comment.postId]:(prev[comment.postId]||[]).filter(x=>x.id!==comment.id)}));}}>작성자 제재</button></div></article>)}</div><p className="tiny muted">※ 시연용 즉시 조치 기능입니다. 실제 서비스에서는 서버 권한 검증, 신고 이력 저장, 이의제기 절차 및 Supabase RLS가 필요합니다.</p></>}
        {adminSection==='고객센터·신고' && <><div className="admin-section-heading"><h2>고객센터 및 신고 관리</h2><small>문의 답변과 게시물 신고 확인</small></div><h3 className="admin-subheading">고객 문의</h3>{adminInquiries.map(x=><article className="admin-list-card" key={x.id}><div><b>{x.title}</b><small>{x.writer} · {x.date}</small><span>{x.status}</span></div><button onClick={()=>setAdminInquiries(prev=>prev.map(y=>y.id===x.id?{...y,status:'답변 완료'}:y))}>답변 완료</button></article>)}<h3 className="admin-subheading">신고 접수</h3>{adminReports.map(x=><article className="admin-list-card" key={x.id}><div><b>{x.title}</b><small>{x.writer} · {x.date}</small><span>{x.status}</span></div><button onClick={()=>setAdminReports(prev=>prev.map(y=>y.id===x.id?{...y,status:'처리 완료'}:y))}>처리 완료</button></article>)}</>}
        {adminSection==='광고·정산' && <><div className="admin-section-heading"><h2>광고 및 정산 관리</h2><small>배너 운영과 결제 현황</small></div><div className="admin-stats-grid admin-ad-settlement-stats"><article><small>이번 달 결제액</small><b>₩1,250,000</b></article><article><small>정산 예정</small><b>₩860,000</b></article></div><div className="admin-panel"><h3>메인 배너 관리</h3><label className="admin-field">배너 문구<input value={adminAdTitle} onChange={e=>setAdminAdTitle(e.target.value)}/></label><label className="admin-field">캠페인 기간<input value={adminAdPeriod} onChange={e=>setAdminAdPeriod(e.target.value)}/></label><button className="primary-button" onClick={()=>alert('배너 설정은 시연 화면에만 반영됩니다.')}>배너 설정 저장</button></div><div className="admin-panel"><h3>정산 내역</h3><div className="admin-task-row"><span>멘토링 결제</span><b>₩560,000</b></div><div className="admin-task-row"><span>프리미엄 구독</span><b>₩690,000</b></div><button className="outline-button full" onClick={()=>alert('실제 결제·정산 시스템 연결이 필요합니다.')}>정산 처리</button></div></>}
        <p className="tiny muted">※ 관리자 화면은 현재 시연용 데이터입니다. 실제 관리자 계정 인증, 회원정보 열람, 저장 및 결제 처리는 Supabase Auth·RLS와 서버 권한 검증을 연결해야 합니다.</p>
      </section>;
    }
    if (activeTab === '비용관리') {
      const isProfessional = userType === '합격생 / 현직자';
      const displayedCostItems = isProfessional ? professionalCostItems : costItems;
      const visibleCostItems = selectedCostCategory === '전체' ? displayedCostItems : displayedCostItems.filter(item => item.category === selectedCostCategory);
      const beginCostEdit = item => {
        setEditingCostId(item.id);
        setCostDraft({category:item.category,detail:item.detail,date:String(item.date).replaceAll('.','-'),amount:String(item.amount),...(item.group ? {group:item.group} : {})});
        setShowCostForm(true);
      };
      const saveCostEntry = () => {
        if (!costDraft.detail.trim() || Number(costDraft.amount) <= 0) { alert('상세 내용과 금액을 입력해 주세요.'); return; }
        const setter = isProfessional ? setProfessionalCostItems : setCostItems;
        const savedItem = {...costDraft,id:editingCostId ?? Date.now(),amount:Number(costDraft.amount),date:costDraft.date.replaceAll('-','.'),...(isProfessional ? {group:'이직 준비'} : {})};
        setter(prev => editingCostId === null ? [savedItem,...prev] : prev.map(item => item.id === editingCostId ? savedItem : item));
        setEditingCostId(null);
        setCostDraft(isProfessional ? {category:'포트폴리오 제작',detail:'',date:'2026-12-01',amount:'',group:'이직 준비'} : {category:'교재 구입',detail:'',date:'2026-12-01',amount:''});
        setShowCostForm(false);
      };
      const cancelCostEdit = () => { setEditingCostId(null); setShowCostForm(false); };
      const deleteCostEntry = item => {
        if (!window.confirm(`'${item.detail}' 지출 내역을 삭제할까요?`)) return;
        const setter = isProfessional ? setProfessionalCostItems : setCostItems;
        setter(prev => prev.filter(entry => entry.id !== item.id));
        if (editingCostId === item.id) {
          setEditingCostId(null);
          setShowCostForm(false);
          setCostDraft(isProfessional
            ? {category:'포트폴리오 제작',detail:'',date:'2026-12-01',amount:'',group:'이직 준비'}
            : {category:'교재 구입',detail:'',date:'2026-12-01',amount:''});
        }
        if (selectedCostCategory === item.category) setSelectedCostCategory('전체');
      };
      const professionalCategories = ['포트폴리오 제작','이력서·경력기술서 첨삭','직무 자격증 응시료','이직 컨설팅','면접 준비','면접 교통비','직무 교육·강의','전문 서적 구입','커리어 서비스 이용료','기타'];
      const professionalTotal = professionalCostItems.reduce((sum,x)=>sum+x.amount,0);
      const remainingIncome = Number(professionalMonthlyIncome||0)-professionalTotal;
      const chartPalette = ['#8b83d6','#a9a2e5','#c2bdf0','#d8d5f7','#9eb6d9','#b7cbdc','#d7c6e8','#c8d8c7'];
      const categoryTotals = displayedCostItems.reduce((acc,item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount || 0);
        return acc;
      }, {});
      const chartEntries = Object.entries(categoryTotals).sort((a,b) => b[1]-a[1]);
      const chartTotal = chartEntries.reduce((sum,item) => sum + item[1], 0);
      let chartAngle = 0;
      const chartStops = chartEntries.map(([category,amount],index) => {
        const start = chartAngle;
        chartAngle += chartTotal ? amount / chartTotal * 360 : 0;
        return `${chartPalette[index % chartPalette.length]} ${start}deg ${chartAngle}deg`;
      });
      const chartGradient = chartTotal ? `conic-gradient(${chartStops.join(', ')})` : '#ececf2';
      const costPieChart = (
        <section className="cost-pie-panel" style={{position:"relative",zIndex:1,pointerEvents:"auto"}}>
          <div className="cost-pie-heading"><div><h3>지출 항목별 비율</h3><p>등록한 지출 내역을 기준으로 계산했어요.</p></div><span>{chartEntries.length}개 항목</span></div>
          <div className="cost-pie-content">
            <div className="cost-pie-graphic" role="img" aria-label={`지출 항목별 비율, 총 ${chartTotal.toLocaleString()}원`} style={{width:142,height:142,minWidth:142,minHeight:142,flex:'0 0 142px',position:'relative',display:'grid',placeItems:'center',borderRadius:'50%',background:chartGradient,overflow:'visible'}}>
              <div className="cost-pie-hole" style={{position:'absolute',inset:'27px',width:88,height:88,zIndex:1}}><small>총 지출</small><b>{chartTotal.toLocaleString()}원</b></div>
            </div>
            <div className="cost-pie-legend" style={{position:"relative",zIndex:2,pointerEvents:"auto"}}>
              <button type="button" className={`cost-pie-legend-row ${selectedCostCategory === '전체' ? 'active' : ''}`} aria-pressed={selectedCostCategory === '전체'} onClick={() => setSelectedCostCategory('전체')}><i style={{background:'#ececf2'}}/><span>전체 항목</span><b>{chartTotal.toLocaleString()}원</b></button>
              {chartEntries.length ? chartEntries.map(([category,amount],index) => (
                <button type="button" className={`cost-pie-legend-row ${selectedCostCategory === category ? 'active' : ''}`} aria-pressed={selectedCostCategory === category} onClick={() => setSelectedCostCategory(selectedCostCategory === category ? '전체' : category)} key={category}><i style={{background:chartPalette[index % chartPalette.length]}}/><span>{category}</span><b>{chartTotal ? Math.round(amount/chartTotal*100) : 0}%</b></button>
              )) : <p className="tiny muted">지출을 등록하면 항목별 비율이 표시됩니다.</p>}
            </div>
          </div>
        </section>
      );
      return <section className="cost-management-page">
        <div className="page-heading"><h1>{isProfessional ? '경력직 비용관리' : '취업 준비 비용관리'}</h1><p>{isProfessional ? '월 실수령액과 경력직 이직 준비에 필요한 비용을 한눈에 관리하세요.' : '이번 달 어떤 항목에 얼마를 사용했는지 확인하세요.'}</p></div>
        {isProfessional ? <>
          <div className="professional-income-panel"><div><small>월 실수령액</small><b>{Number(professionalMonthlyIncome||0).toLocaleString()}원</b></div><label>월 실수령액 수정<input type="number" min="0" value={professionalMonthlyIncome} onChange={e=>setProfessionalMonthlyIncome(e.target.value)} placeholder="세후 월급 입력"/></label></div>
          <div className="professional-cost-summary"><article><small>월 실수령액</small><b>{Number(professionalMonthlyIncome||0).toLocaleString()}원</b><span>세후 기준</span></article><article><small>이번 달 경력직 비용</small><b>{professionalTotal.toLocaleString()}원</b><span>이직 준비를 위해 사용한 비용</span></article><article><small>비용 차감 후 잔액</small><b className={remainingIncome<0?'negative':''}>{remainingIncome.toLocaleString()}원</b><span>실수령액 - 경력직 비용</span></article></div>
          <div className="admin-panel professional-career-cost-panel"><h3>경력직 이직 준비 비용</h3><p className="tiny muted">일상적인 생활비나 현재 직장의 일반 업무비가 아니라, 더 나은 커리어로 이동하기 위해 실제로 지출한 비용을 기록합니다.</p><div className="professional-career-category-list">{professionalCategories.map(category=><span key={category}>{category}</span>)}</div></div>
          {costPieChart}<div className="cost-breakdown-list">{visibleCostItems.map(item=><article className="cost-item-card" key={item.id}><div><b>{item.category}</b><small>{item.detail}</small><time>{item.date}</time></div><strong>{item.amount.toLocaleString()}원</strong><button type="button" className="cost-edit-button" onClick={()=>beginCostEdit(item)}>수정</button><button type="button" className="cost-delete-button" onClick={()=>deleteCostEntry(item)}>삭제</button></article>)}{!visibleCostItems.length&&<p className="empty-card">{selectedCostCategory === '전체' ? '등록된 경력직 비용이 없습니다.' : `${selectedCostCategory} 항목의 지출 내역이 없습니다.`}</p>}</div>
          <button className="outline-button full" onClick={()=>{setSelectedCostCategory('전체');setEditingCostId(null);setCostDraft({category:'포트폴리오 제작',detail:'',date:'2026-12-01',amount:'',group:'이직 준비'});setShowCostForm(!showCostForm);}}>+ 경력직 비용 추가</button>
          {showCostForm&&<div className="cost-entry-form"><label>비용 항목<select value={costDraft.category} onChange={e=>setCostDraft(prev=>({...prev,category:e.target.value}))}>{professionalCategories.map(x=><option key={x}>{x}</option>)}</select></label><label>상세 내용<input value={costDraft.detail} onChange={e=>setCostDraft(prev=>({...prev,detail:e.target.value}))} placeholder="예: 경력기술서 첨삭, 이직 면접 코칭"/></label><label>날짜<input type="date" value={costDraft.date} onChange={e=>setCostDraft(prev=>({...prev,date:e.target.value}))}/></label><label>금액<input type="number" min="0" value={costDraft.amount} onChange={e=>setCostDraft(prev=>({...prev,amount:e.target.value}))} placeholder="금액"/></label><button className="primary-button" onClick={saveCostEntry}>{editingCostId === null ? '비용 등록' : '수정 저장'}</button><button type="button" className="cost-edit-button" onClick={cancelCostEdit}>취소</button></div>}
        </> : <>
          <div className="stats-grid"><div><small>등록 지출 합계</small><b>{displayedCostItems.reduce((sum,x)=>sum+x.amount,0).toLocaleString()}원</b></div><div><small>지출 항목</small><b>{displayedCostItems.length}개</b></div></div>{costPieChart}<div className="cost-breakdown-list">{visibleCostItems.map(item=><article className="cost-item-card" key={item.id}><div><b>{item.category}</b><small>{item.detail}</small><time>{item.date}</time></div><strong>{item.amount.toLocaleString()}원</strong><button type="button" className="cost-edit-button" onClick={()=>beginCostEdit(item)}>수정</button><button type="button" className="cost-delete-button" onClick={()=>deleteCostEntry(item)}>삭제</button></article>)}</div><button className="outline-button full" onClick={()=>{setSelectedCostCategory('전체');setEditingCostId(null);setCostDraft({category:'교재 구입',detail:'',date:'2026-12-01',amount:''});setShowCostForm(!showCostForm);}}>+ 지출 내역 추가</button>{showCostForm&&<div className="cost-entry-form"><label>지출 항목<select value={costDraft.category} onChange={e=>setCostDraft(prev=>({...prev,category:e.target.value}))}>{['자격증 응시료','교재 구입','온라인 강의','교통비','취업 박람회','기타'].map(x=><option key={x}>{x}</option>)}</select></label><label>상세 내용<input value={costDraft.detail} onChange={e=>setCostDraft(prev=>({...prev,detail:e.target.value}))} placeholder="무엇을 결제했나요?"/></label><label>날짜<input type="date" value={costDraft.date} onChange={e=>setCostDraft(prev=>({...prev,date:e.target.value}))}/></label><label>금액<input type="number" min="0" value={costDraft.amount} onChange={e=>setCostDraft(prev=>({...prev,amount:e.target.value}))} placeholder="금액"/></label><button className="primary-button" onClick={saveCostEntry}>{editingCostId === null ? '지출 등록' : '수정 저장'}</button><button type="button" className="cost-edit-button" onClick={cancelCostEdit}>취소</button></div>}
        </>}
      </section>;
    }
    if (activeTab === 'MY') return <><div className="page-heading my-page-heading"><span className="eyebrow">MY CAREERNAV</span><h1>마이페이지</h1><p>나의 커리어 정보와 활동을 한곳에서 관리하세요.</p></div>
      <section className="my-dashboard-profile"><div className="my-dashboard-avatar"><UserRound size={25}/></div><div className="my-dashboard-identity"><small>{userType === '합격생 / 현직자' ? '현직자 회원' : '취준생 회원'}</small><b>{form.name || (userType === '합격생 / 현직자' ? '이서연' : '회원')} 님</b><span>{form.university || '인덕대학교'}{form.major ? ` · ${form.major}` : ''}</span></div><button onClick={() => { setMemberInfoReturn('home'); setScreen('member-info'); }}>내 정보 수정 <ChevronRight size={15}/></button></section>
      <div className="my-page-section-title"><h2>나의 활동</h2><span>MY ACTIVITY</span></div>
      <div className="my-activity-grid"><button onClick={() => setScreen('application-status')}><span className="my-activity-icon"><FileText size={19}/></span><b>지원 현황</b><small>지원한 공고 확인</small></button><button onClick={() => setScreen('recent-jobs')}><span className="my-activity-icon"><Eye size={19}/></span><b>최근 본 공고</b><small>관심 공고 다시 보기</small></button><button onClick={() => setActiveTab('이력서')}><span className="my-activity-icon"><FileText size={19}/></span><b>내 이력서</b><small>학력·경험 정보 관리</small></button>{userType === '합격생 / 현직자' && <button onClick={() => setActiveTab('멘토 관리')}><span className="my-activity-icon"><Users size={19}/></span><b>멘토 관리</b><small>신청·일정·멘토링 이력</small></button>}</div>
      <div className="my-page-section-title"><h2>이벤트 · 혜택</h2><span>EVENT & REWARD</span></div>
      <div className="my-reward-event-list">
        {userType === '합격생 / 현직자' ? <>
          <button className="my-reward-event-card" onClick={() => setScreen('events')}><div className="my-reward-event-icon"><Gift size={23}/></div><div className="my-reward-event-copy"><small>MENTORING REWARD</small><b>멘토링 리워드</b><span>멘토링 활동 참여 리워드</span></div><ChevronRight size={20}/></button>
          <button className="my-reward-event-card" onClick={() => setScreen('events')}><div className="my-reward-event-icon"><Gift size={23}/></div><div className="my-reward-event-copy"><small>DATA REWARD</small><b>데이터 리워드</b><span>합격자 데이터 등록 참여 리워드</span></div><ChevronRight size={20}/></button>
        </> : <>
          <button className="my-reward-event-card" onClick={() => setScreen('events')}><div className="my-reward-event-icon"><Gift size={23}/></div><div className="my-reward-event-copy"><small>CAREER PREPARATION CHALLENGE</small><b>취업 준비 챌린지</b><span>이력서 · 자기소개서 · 포트폴리오 미션</span></div><ChevronRight size={20}/></button>
          <button className="my-reward-event-card" onClick={() => setScreen('events')}><div className="my-reward-event-icon"><Gift size={23}/></div><div className="my-reward-event-copy"><small>AI MOCK INTERVIEW</small><b>AI 모의면접 이벤트</b><span>AI 면접 참여 및 피드백 확인</span></div><ChevronRight size={20}/></button>
        </>}
      </div>
      <div className="my-page-section-title my-page-account-title"><h2>서비스 관리</h2><span>SERVICE</span></div>
      <button className="feature-row" onClick={() => setScreen('subscription-status')}>구독 현황<ChevronRight/></button>
      <button className="feature-row" onClick={() => setScreen('settings')}>설정<ChevronRight/></button>
      <button className="feature-row" onClick={() => setScreen('support')}>고객센터<ChevronRight/></button>
      <div className="my-account-actions">
        <button onClick={() => setShowLogoutModal(true)}>로그아웃</button>
        <button onClick={() => setShowDeleteAccountModal(true)}>회원탈퇴</button>
      </div>
      <div className="my-app-version"><span>앱 버전</span><b>v1.0.0</b></div>
      {showLogoutModal && <div className="logout-modal-backdrop" role="presentation" onClick={() => setShowLogoutModal(false)}>
        <div className="logout-modal" role="dialog" aria-modal="true" aria-labelledby="logout-title" onClick={e => e.stopPropagation()}>
          <h2 id="logout-title">로그아웃 하시겠습니까?</h2>
          <p>로그아웃하면 로그인 화면으로 이동합니다.</p>
          <div className="logout-modal-actions">
            <button className="logout-cancel" onClick={() => setShowLogoutModal(false)}>취소</button>
            <button className="logout-confirm" onClick={() => { setShowLogoutModal(false); setScreen('login'); setActiveTab('홈'); }}>확인</button>
          </div>
        </div>
      </div>}
      {showDeleteAccountModal && <div className="logout-modal-backdrop" role="presentation" onClick={() => setShowDeleteAccountModal(false)}>
        <div className="logout-modal" role="dialog" aria-modal="true" aria-labelledby="delete-account-title" onClick={e => e.stopPropagation()}>
          <h2 id="delete-account-title">정말 회원 탈퇴하시겠습니까?</h2>
          <p>탈퇴를 진행하면 현재 데모 회원 정보가 초기화되고 로그인 화면으로 이동합니다. 이 작업은 취소할 수 없습니다.</p>
          <div className="logout-modal-actions">
            <button className="logout-cancel" onClick={() => setShowDeleteAccountModal(false)}>취소</button>
            <button className="logout-confirm" onClick={handleDemoAccountDeletion}>탈퇴하기</button>
          </div>
        </div>
      </div>}</>;
    if (activeTab === '이력서') return <><div className="page-heading"><h1>이력서</h1><p>회원가입 때 작성한 나의 이력서를 확인하고 필요한 내용을 수정할 수 있어요.</p></div><div className="empty-card resume-owner-card resume-entry-card"><FileText size={34}/><b>나의 이력서 보기</b><p>작성한 이력서 전체 내용을 확인하고 수정할 수 있습니다.</p><button className="primary-button" onClick={() => setScreen('resume-view')}>나의 이력서 보기</button></div></>;
    if (activeTab === '커뮤니티') {
      const currentAudiencePosts = communityPosts.filter(post =>
        post.audience === (userType === '합격생 / 현직자' ? '현직자' : '취준생')
      );
      const myCommentPostIds = new Set(
        Object.entries(communityComments)
          .filter(([, comments]) => comments.some(comment => comment.mine))
          .map(([postId]) => Number(postId))
      );
      const communityActivityCounts = {
        '게시글': currentAudiencePosts.length,
        '내가 쓴 글': currentAudiencePosts.filter(post => post.mine).length,
        '댓글 단 글': currentAudiencePosts.filter(post => post.commented || myCommentPostIds.has(post.id)).length,
        '찜': currentAudiencePosts.filter(post => post.liked).length,
        '스크랩': currentAudiencePosts.filter(post => post.saved).length
      };
      const filteredPosts = communityPosts.filter(post => {
        const audienceMatch = post.audience === (userType === '합격생 / 현직자' ? '현직자' : '취준생');
        const categoryMatch = communityCategory === '전체' ||
          (communityCategory === '취업' && ['취업 Q&A', '합격 후기'].includes(post.category)) ||
          post.category === communityCategory;
        const activityMatch = communityActivity === '게시글' ||
          (communityActivity === '내가 쓴 글' && post.mine) ||
          (communityActivity === '댓글 단 글' && (post.commented || myCommentPostIds.has(post.id))) ||
          (communityActivity === '찜' && post.liked) ||
          (communityActivity === '스크랩' && post.saved);
        const query = communitySearch.trim().toLowerCase();
        const searchMatch = !query || `${post.title} ${post.content} ${post.author}`.toLowerCase().includes(query);
        return audienceMatch && categoryMatch && activityMatch && searchMatch;
      });
      const sortedPosts = [...filteredPosts].sort((a, b) => communitySort === '인기글'
        ? (b.likes || 0) - (a.likes || 0) || (b.views || 0) - (a.views || 0)
        : (Number(b.id) || 0) - (Number(a.id) || 0));

      const submitPost = () => {
        if (!newPostTitle.trim() || !newPostContent.trim()) {
          alert('제목과 내용을 입력해 주세요.');
          return;
        }
        setCommunityPosts(prev => [{
          id: Date.now(), category: newPostCategory, title: newPostTitle.trim(),
          author: form.name || '회원', role: userType === '합격생 / 현직자' ? `재직 중인 기업: ${form.currentCompany || '재직 기업 미등록'} · ${form.desiredJob || '직무 미등록'}` : `${form.university || '취업준비생'} · ${form.major || '전공 미등록'}`, date: '방금 전',
          views: 0, comments: 0, likes: 0, content: newPostContent.trim(),
          audience: userType === '합격생 / 현직자' ? '현직자' : '취준생',
          mine: true, liked: false, saved: false, commented: false
        }, ...prev]);
        setNewPostTitle('');
        setNewPostContent('');
        setShowPostEditor(false);
        setCommunityActivity('게시글');
        setCommunityCategory('전체');
        setCommunitySearch('');
      };

      const selectedCommunityPost = communityPosts.find(post => post.id === selectedCommunityPostId);
      const postComments = selectedCommunityPost ? (communityComments[selectedCommunityPost.id] || []) : [];
      const submitCommunityComment = () => {
        if (!communityCommentDraft.trim() || !selectedCommunityPost) return;
        const comment = { id: Date.now(), author: form.name || '회원', role: userType === '합격생 / 현직자' ? `재직 중인 기업: ${form.currentCompany || '재직 기업 미등록'} · ${form.desiredJob || '직무 미등록'}` : `${form.university || '취업준비생'} · ${form.major || '전공 미등록'}`, text: communityCommentDraft.trim(), date: '방금 전', mine: true, likes: 0 };
        setCommunityComments(prev => ({ ...prev, [selectedCommunityPost.id]: [...(prev[selectedCommunityPost.id] || []), comment] }));
        setCommunityPosts(prev => prev.map(post => post.id === selectedCommunityPost.id ? { ...post, comments: post.comments + 1, commented: true } : post));
        setCommunityCommentDraft('');
      };
      if (selectedCommunityPost) return <section className="community-page community-detail-page">
        <div className="community-detail-header">
          <button className="community-detail-back" onClick={() => { setSelectedCommunityPostId(null); setCommunityCommentDraft(''); }}><ArrowLeft size={20}/><span>커뮤니티</span></button>
          <button className="community-detail-more" onClick={() => alert('게시글 신고 및 관리 메뉴입니다.')}><MoreVertical size={19}/></button>
        </div>
        <article className="community-detail-post">
          <span className="community-post-category">{selectedCommunityPost.category}</span>
          <h1>{selectedCommunityPost.title}</h1>
          <div className="community-detail-author"><div className="community-small-avatar"><UserRound size={18}/></div><div><b>{selectedCommunityPost.author} {(selectedCommunityPost.role||'').includes('현직자') || (selectedCommunityPost.role||'').includes('재직 중인 기업') ? <span className="verified-mentor-badge"><CheckCircle2 size={13}/>현직자</span> : null}</b><small>{selectedCommunityPost.role} · {selectedCommunityPost.date}</small></div></div>
          <div className="community-detail-body">{selectedCommunityPost.content}</div>
          <div className="community-detail-actions">
            <button className={selectedCommunityPost.liked ? 'is-on' : ''} onClick={() => setCommunityPosts(prev => prev.map(post => post.id === selectedCommunityPost.id ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post))}><Heart size={17}/> 좋아요 {selectedCommunityPost.liked ? selectedCommunityPost.likes : selectedCommunityPost.likes}</button>
            <button className={selectedCommunityPost.saved ? 'is-on' : ''} onClick={() => setCommunityPosts(prev => prev.map(post => post.id === selectedCommunityPost.id ? { ...post, saved: !post.saved } : post))}><Bookmark size={17}/> 스크랩</button>
            <span><Eye size={15}/> 조회 {selectedCommunityPost.views}</span>
          </div>
        </article>
        <div className="community-comments-section">
          <h2>댓글 <span>{postComments.length}</span></h2>
          <div className="community-comment-list">
            {postComments.map(comment => <article className="community-comment" key={comment.id}>
              <div className="community-small-avatar"><UserRound size={17}/></div>
              <div className="community-comment-content">
                <div className="community-comment-meta"><b>{comment.author}</b><span>{comment.role} · {comment.date}</span></div>
                <p>{comment.text}</p>
                <button onClick={() => setCommunityComments(prev => ({ ...prev, [selectedCommunityPost.id]: (prev[selectedCommunityPost.id] || []).map(item => item.id === comment.id ? { ...item, likes: item.likes + 1 } : item) }))}><Heart size={13}/> 좋아요 {comment.likes}</button>
              </div>
            </article>)}
            {!postComments.length && <div className="community-comment-empty">첫 댓글을 남겨보세요.</div>}
          </div>
        </div>
        <div className="community-comment-compose">
          <input value={communityCommentDraft} onChange={e => setCommunityCommentDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') submitCommunityComment(); }} placeholder="댓글을 입력해 주세요."/>
          <button disabled={!communityCommentDraft.trim()} onClick={submitCommunityComment}><Send size={17}/> 등록</button>
        </div>
      </section>;

      return <>
        <section className="community-page">
          <div className="community-heading">
            <div><span className="eyebrow">CAREERNAV COMMUNITY</span><h1>커뮤니티</h1><p>{userType === '합격생 / 현직자' ? '합격 경험과 실무 노하우를 나누고 후배들의 질문에 답해 보세요.' : '취업 준비 경험과 정보를 나눠보세요.'}</p></div>
            <div className="community-avatar"><UserRound size={23}/></div>
          </div>
          <div className="community-profile-strip">
            <div><b>{form.name || '이서연'} {userType === '합격생 / 현직자' && <span className="verified-mentor-badge"><CheckCircle2 size={13}/>현직자</span>}</b><small>{userType === '합격생 / 현직자' ? `재직 중인 기업 · ${form.currentCompany || '미등록'}${form.desiredJob ? ` · ${form.desiredJob}` : ''}` : `${form.university || '학교 미등록'} ${form.major || '전공 미등록'} · 취업준비생`}</small></div>
            <div className="community-profile-stats"><span><b>{communityPosts.filter(post => post.mine).length}</b> 작성글</span><span><b>28</b> 방문</span></div>
          </div>
          <div className="community-activity-tabs">
            {['게시글','내가 쓴 글','댓글 단 글','찜','스크랩'].map(item =>
              <button key={item} className={communityActivity === item ? 'active' : ''} onClick={() => setCommunityActivity(item)}>
                {item} <span>({communityActivityCounts[item]})</span>
              </button>
            )}
          </div>
          <div className="community-search"><Search size={18}/><input placeholder="관심 있는 게시글 검색" value={communitySearch} onChange={e => setCommunitySearch(e.target.value)}/><button onClick={() => setCommunitySearch('')}>초기화</button></div>
          <div className="community-section-heading"><h2>이런 글 어때요?</h2><span>추천</span></div>
          <div className="community-recommend-grid">
            <button onClick={() => { setCommunityCategory(userType === '합격생 / 현직자' ? '합격 팁' : '취업'); setCommunitySearch(''); }}><span className="recommend-tag">{userType === '합격생 / 현직자' ? '현직자 노하우' : '취업 TIP'}</span><b>{userType === '합격생 / 현직자' ? '서비스 기획 합격 포트폴리오' : '이력서 작성법'}</b><small>{userType === '합격생 / 현직자' ? '실무 경험과 합격 준비 과정 공유' : '서류 합격을 위한 작성 팁'}</small><span className="recommend-meta">게시글 20 · 조회수 300</span></button>
            <button onClick={() => { setCommunityCategory(userType === '합격생 / 현직자' ? '합격 팁' : '취업 Q&A'); setCommunitySearch('면접'); }}><span className="recommend-tag">{userType === '합격생 / 현직자' ? '직무 인사이트' : '취업 Q&A'}</span><b>{userType === '합격생 / 현직자' ? '데이터 기반 서비스 개선 사례' : '면접 Tip 있을까요?'}</b><small>{userType === '합격생 / 현직자' ? '현업 프로젝트에서 배운 점' : '면접 준비 경험을 공유해요'}</small><span className="recommend-meta">게시글 137 · 조회수 513</span></button>
          </div>
          <div className="community-post-heading"><div><h2>게시글</h2><span>{filteredPosts.length}개의 글</span></div><button className="community-write-button" onClick={() => setShowPostEditor(true)}><Plus size={16}/> 글쓰기</button></div>
          <div className="community-category-tabs">
            {(userType === '합격생 / 현직자' ? ['전체','합격 팁','직장생활','커리어'] : ['전체','취업 Q&A','합격 후기','스펙·자격증','대외활동','일상']).map(item => <button key={item} className={communityCategory === item ? 'active' : ''} onClick={() => setCommunityCategory(item)}>{item}</button>)}
          </div>
          <div className="community-sort-row"><div className="community-sort-tabs">{['최신글','인기글'].map(item => <button key={item} className={communitySort === item ? 'active' : ''} onClick={() => setCommunitySort(item)}>{item}</button>)}</div><span>{communitySort === '인기글' ? '좋아요 많은 순' : '최근 작성 순'}</span></div>
          <div className="community-post-list">
            {sortedPosts.map(post => <article className="community-post-card community-post-clickable" key={post.id} onClick={() => { setSelectedCommunityPostId(post.id); setCommunityPosts(prev => prev.map(item => item.id === post.id ? { ...item, views: item.views + 1 } : item)); }}>
              <div className="community-post-top"><span className="community-post-category">{post.category}</span><span className="community-post-date">{post.date}</span></div>
              <h3>{post.title}</h3><p>{post.content}</p><div className="community-post-author">{post.author} {post.role && (post.role.includes('재직 중인 기업') || post.role.includes('현직자')) && <span className="verified-mentor-badge"><CheckCircle2 size={13}/>현직자</span>} <span>· {post.role}</span></div>
              <div className="community-post-actions"><span><Eye size={14}/> {post.views}</span><span><MessageSquare size={14}/> {post.comments}</span>
                <button className={post.liked ? 'is-on' : ''} onClick={e => { e.stopPropagation(); setCommunityPosts(prev => prev.map(item => item.id === post.id ? {...item, liked: !item.liked, likes: item.likes + (item.liked ? -1 : 1)} : item)); }}><Heart size={15}/> {post.likes}</button>
                <button className={post.saved ? 'is-on' : ''} onClick={e => { e.stopPropagation(); setCommunityPosts(prev => prev.map(item => item.id === post.id ? {...item, saved: !item.saved} : item)); }}><Bookmark size={15}/> 스크랩</button>
              </div>
            </article>)}
            {!filteredPosts.length && <div className="empty-card">해당하는 게시글이 없습니다.</div>}
          </div>
        </section>
        {showPostEditor && <div className="community-editor-backdrop" onClick={() => setShowPostEditor(false)}><div className="community-editor" onClick={e => e.stopPropagation()}>
          <div className="community-editor-head"><h2>게시글 작성</h2><button onClick={() => setShowPostEditor(false)}><X size={20}/></button></div>
          <label>게시판 선택</label><select value={newPostCategory} onChange={e => setNewPostCategory(e.target.value)}>{(userType === '합격생 / 현직자' ? ['합격 팁','직장생활','커리어'] : ['취업 Q&A','합격 후기','직장생활','일상']).map(x=><option key={x}>{x}</option>)}</select>
          <label>제목</label><input value={newPostTitle} onChange={e => setNewPostTitle(e.target.value)} placeholder="제목을 입력해 주세요."/>
          <label>내용</label><textarea rows="6" value={newPostContent} onChange={e => setNewPostContent(e.target.value)} placeholder="내용을 입력해 주세요."/>
          <button className="primary-button" onClick={submitPost}>등록하기</button>
        </div></div>}
      </>;
    }
    if (activeTab === '채팅') {
      const activeChatRooms = userType === '합격생 / 현직자' ? mentorChatRooms : chatRooms;
      const selectedRoom = activeChatRooms.find(room => room.id === selectedChatId) || activeChatRooms[0];
      const visibleRooms = activeChatRooms.filter(room => {
        const roomRoleLabel = room.role;
        const matchSearch = !chatSearch || `${room.name} ${roomRoleLabel} ${room.preview}`.toLowerCase().includes(chatSearch.toLowerCase());
        const matchCategory = chatCategory === '전체' || (chatCategory === '즐겨찾기' && room.favorite) || (chatCategory === '안 읽음' && room.unread > 0);
        return matchSearch && matchCategory;
      });
      const openRoom = room => {
        setSelectedChatId(room.id);
        setChatView('room');
        const updateRooms = userType === '합격생 / 현직자' ? setMentorChatRooms : setChatRooms;
        updateRooms(prev => prev.map(item => item.id === room.id ? {...item, unread: 0} : item));
      };
      const sendChatMessage = () => {
        if (!chatDraft.trim() || !selectedRoom) return;
        const message = { id: Date.now(), from: 'me', text: chatDraft.trim(), time: new Date().toLocaleTimeString('ko-KR', {hour:'2-digit',minute:'2-digit'}) };
        const updateRooms = userType === '합격생 / 현직자' ? setMentorChatRooms : setChatRooms;
        updateRooms(prev => prev.map(room => room.id === selectedRoom.id ? {...room, preview: message.text, time: '방금 전', messages: [...room.messages, message]} : room));
        setChatDraft('');
      };
      const contactProfile = userType === '합격생 / 현직자' ? selectedRoom?.studentProfile : (selectedRoom ? { name: selectedRoom.name, school: selectedRoom.role, grade: '현직 멘토', gpa: '프로필 인증', target: selectedRoom.role, strengths: '실무 경험 · 직무 전문성 · 취업 준비 노하우', question: '이력서·자기소개서·면접 및 직무 상담' } : null);
      if (chatView === 'room' && selectedRoom) return <section className="chat-page chat-room-page">
        <div className="chat-room-header">
          <button className="chat-back-button" onClick={() => setChatView('list')}><ArrowLeft size={20}/></button>
          <div className="chat-contact-avatar"><UserRound size={21}/></div>
          <div className="chat-contact-title"><b>{selectedRoom.name}</b><small>{selectedRoom.role}</small></div>
          <button onClick={() => alert('전화 기능은 실제 통신 서비스 연결 후 이용할 수 있습니다.')}><Phone size={18}/></button>
          <button onClick={() => alert('채팅방 설정 메뉴입니다.')}><MoreVertical size={19}/></button>
        </div>
        {contactProfile && <>
          <button className="chat-profile-toggle" onClick={() => setChatProfileExpanded(prev => !prev)}>{chatProfileExpanded ? '프로필 접기' : '상담 신청자 프로필 보기'} <ChevronDown size={15}/></button>
          {chatProfileExpanded && <div className="chat-student-profile">
            <div className="chat-student-profile-heading"><div><span className="eyebrow">MENTORING REQUEST</span><b>{userType === '합격생 / 현직자' ? '상담 신청자 프로필' : '멘토 프로필'}</b></div><span className="chat-profile-badge">{userType === '합격생 / 현직자' ? '취준생' : '합격자·현직자 멘토'}</span></div>
            <div className="chat-student-profile-main"><div className="chat-student-avatar"><UserRound size={22}/></div><div><b>{contactProfile.name}</b><small>{contactProfile.school} · {contactProfile.grade}</small></div></div>
            <div className="chat-student-profile-grid"><div><small>학점</small><b>{contactProfile.gpa}</b></div><div><small>희망 직무</small><b>{contactProfile.target}</b></div></div>
            <p><b>보유 역량</b> {contactProfile.strengths}</p>
            <p><b>상담 요청</b> {contactProfile.question}</p>
          </div>}
        </>}
        <div className="chat-date-divider"><span>오늘</span></div>
        <div className="chat-message-list">
          {selectedRoom.messages.map(message => <div key={message.id} className={`chat-message-row ${message.from === 'me' ? 'mine' : 'theirs'}`}>
            {message.from !== 'me' && <div className="chat-small-avatar"><UserRound size={16}/></div>}
            <div className="chat-message-content"><div className="chat-bubble">{message.text}</div><small>{message.time}</small></div>
          </div>)}
          <div ref={chatMessagesEndRef} />
        </div>
        <div className="chat-compose">
          <button className="chat-add-button" onClick={() => alert('파일 첨부 기능은 다음 단계에서 연결합니다.')}><Plus size={21}/></button>
          <input value={chatDraft} onChange={e => setChatDraft(e.target.value)} onKeyDown={e => {if(e.key==='Enter') sendChatMessage();}} placeholder="메시지를 입력해 주세요."/>
          <button className="chat-send-button" onClick={sendChatMessage} disabled={!chatDraft.trim()}><Send size={18}/></button>
        </div>
      </section>;
      return <section className="chat-page">
        <div className="chat-list-heading"><div><span className="eyebrow">CAREERNAV MESSAGE</span><h1>채팅</h1><p>{userType === '합격생 / 현직자' ? '취준생의 질문에 답하고 멘토링 상담을 이어가세요.' : '합격자·현직자 멘토에게 취업 고민을 상담해 보세요.'}</p></div><button className="chat-notice-button" onClick={() => alert('새로운 알림이 없습니다.')}><Bell size={20}/></button></div>
        <div className="chat-search"><Search size={18}/><input placeholder="이름 또는 직무로 검색" value={chatSearch} onChange={e => setChatSearch(e.target.value)}/><button onClick={() => setChatSearch('')}>초기화</button></div>
        <div className="chat-category-tabs">{['전체','즐겨찾기','안 읽음'].map(item => <button key={item} className={chatCategory===item?'active':''} onClick={() => setChatCategory(item)}>{item}</button>)}</div>
        <div className="chat-list-section-title">대화 목록 <span>{visibleRooms.length}</span></div>
        <div className="chat-room-list">
          {visibleRooms.map(room => <button className="chat-room-item" key={room.id} onClick={() => openRoom(room)}>
            <div className="chat-contact-avatar"><UserRound size={22}/></div>
            <div className="chat-room-summary"><div className="chat-room-name-row"><b>{room.name}</b><span>{room.time}</span></div><small>{room.role}</small><p>{room.preview}</p></div>
            <div className="chat-room-trailing">{room.favorite && <Heart size={15} fill="#e66b80" color="#e66b80"/>}{room.unread>0 && <i>{room.unread}</i>}</div>
          </button>)}
          {!visibleRooms.length && <div className="empty-card">대화가 없습니다.</div>}
        </div>
      </section>;
    }
    return (
      <>
        <section className="hero"><span className="eyebrow">WE WILL GUIDE YOUR FUTURE</span><h1>커리어의 시작,<br/>CareerNav</h1><p>나에게 딱 맞는 커리어를 찾아보세요.</p><button className="hero-button" onClick={() => setActiveTab('AI')}>AI 커리어 진단하기 <ArrowRight size={16}/></button></section>
        <div className="search-box"><Search size={18}/><input placeholder="직무, 기업, 채용공고 검색" value={search} onChange={e => {setSearch(e.target.value);setActiveTab('채용공고');}}/></div>
        <div className="quick-grid">{['필수 스펙','합격자 데이터','AI','비용관리','채용공고'].map(x => <button key={x} onClick={() => setActiveTab(x)}>{x}</button>)}</div>
        <PromoAd variant="reward" userType={userType} onNavigate={() => setScreen('events')}/>
        <PromoAd variant="course" onNavigate={setActiveTab}/>
        <PromoAd variant="photo" onNavigate={setActiveTab}/>
        <SectionTitle title={userType === '합격생 / 현직자' ? "추천 경력직 공고" : "요즘 주목받는 공고"} onClick={() => setActiveTab('채용공고')}/>
        <div className="job-list">{jobsForMode.slice(0,2).map(job => <JobCard key={job.id} job={job}/>)}</div>
        <SectionTitle title={userType === '합격생 / 현직자' ? "경력직 인기 공고" : "인기 JOB"}/>
        <JobCard job={jobsForMode[2]}/>
      </>
    );
  };
  function SectionTitle({ title, onClick }) {
    return <div className="section-title"><h2>{title}</h2>{onClick && <button onClick={onClick}>전체보기 <ChevronRight size={15}/></button>}</div>;
  }

  return (
    <div className="app">
      <header className="top-header"><button className="brand" onClick={() => userType==='관리자' ? setActiveTab('관리자') : setActiveTab('홈')}><span className="brand-symbol small-symbol">↗</span><span>CareerNav<small>{userType==='관리자'?'ADMIN':'커리어 길잡이'}</small></span></button>{userType==='관리자' ? <button className="admin-logout-button" onClick={()=>{setUserType('');setActiveTab('홈');setScreen('login');}}>관리자 로그아웃</button> : <div className="header-actions"><button className="notification" onClick={() => alert('새로운 알림이 없습니다.')}><Bell size={21}/></button></div>}</header>
      {userType !== '관리자' && <nav className="category-nav">{['필수 스펙','합격자 데이터','AI','비용관리','채용공고'].map(x => <button className={activeTab===x?'active':''} key={x} onClick={() => setActiveTab(x)}>{x}</button>)}</nav>}
      <main className={`main-content ${userType==='관리자'?'admin-only-content':''}`}>{renderMain()}</main>
      <nav className={`bottom-nav ${userType==='관리자'?'admin-only-nav':''}`}>{tabs.map(({name,icon:Icon}) => <button className={activeTab===name?'active':''} key={name} onClick={() => name === '이벤트' ? setScreen('events') : setActiveTab(name)}><Icon size={20}/><span>{name}</span></button>)}</nav>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
