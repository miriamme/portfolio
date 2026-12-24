const projects = [
    {
        category: 'AI',
        title: 'AI Knowledge Assistant',
        summary: 'RAG · LangChain · Spring MVC',
        overview: '임직원 약 500명이 사내 포털에서 업무에 관한 질문을 일상적인 문장으로 입력하고 답변을 받을 수 있도록 3인 팀으로 챗봇을 만들었습니다.',
        details: '질문과 관련된 사내 문서와 업무 지식을 먼저 검색한 뒤 그 내용을 바탕으로 답변을 생성하는 RAG 방식을 적용했습니다. 챗봇 설계와 그룹웨어 연동 기능 개발에 참여했습니다.',
        stack: 'Java · Spring MVC · Python · MSSQL · Redis · Langfuse · LangChain',
        contribution: '설계 40% · 개발 30%',
    },
    {
        category: 'Enterprise',
        title: 'GBOX 3.0 — Enterprise Collaboration Suite',
        summary: '.NET 10 · Razor · MSSQL',
        overview: '사내 업무 요구사항을 분석해 전자결재, 인사관리, 회의관리, 커뮤니티를 하나의 그룹웨어로 통합했습니다. 기획부터 시스템 구조 설계와 개발까지 전담했습니다.',
        details: '전자결재 업무 절차를 설계하고 이를 처리하는 백엔드 API를 개발했습니다. 각 업무 모듈에 필요한 데이터를 MSSQL에 저장하도록 데이터베이스를 설계하고 Razor로 화면을 구현했습니다.',
        stack: 'C# · .NET 10 · ASP.NET Core Web API/Razor · MSSQL',
        contribution: '기획 100% · 설계 100% · 개발 100%',
    },
    {
        category: 'Data',
        title: 'Q9BIS — Game Business Portal',
        summary: 'OpenSearch · MSSQL · Razor',
        overview: '게임 〈더 큐브 세이브 어스〉의 비즈니스 정보를 웹에서 조회하는 서비스를 개발했습니다. 기획에 참여하고 시스템 설계와 개발을 전담했습니다.',
        details: '업무별로 필요한 정보를 정리해 MSSQL과 OpenSearch에서 데이터를 조회하는 API를 만들었습니다. 조회 요청을 보내고 결과를 확인할 수 있는 웹 화면은 Razor로 구현했습니다.',
        stack: 'C# · .NET 10 · ASP.NET Core Web API/Razor · MSSQL · OpenSearch',
        contribution: '기획 10% · 설계 100% · 개발 100%',
    },
    {
        category: 'Data',
        title: 'Q9Log — Game Log Ingestion',
        summary: '.NET 10 · OpenSearch · MSSQL',
        overview: '〈더 큐브 세이브 어스〉의 게임 서버에서 대량으로 발생하는 로그를 수집하고 처리하는 시스템을 기획·설계·개발했습니다.',
        details: 'ASP.NET Core Web API로 로그 수집 기능을 구현하고 MSSQL과 OpenSearch로 데이터를 처리했습니다. 로그 유입량이 늘어날 때도 안정적으로 처리할 수 있도록 확장성을 고려해 수집 구조를 설계했습니다.',
        stack: 'C# · .NET 10 · ASP.NET Core Web API · MSSQL · OpenSearch',
        contribution: '기획 100% · 설계 100% · 개발 100%',
    },
    {
        category: 'Data',
        title: 'ArcheAge Log Daemon',
        summary: 'C# · MySQL',
        overview: '아키에이지 게임 서버에서 발생한 로그를 수집하는 C# 데몬 개발에 참여했습니다. 수집한 데이터를 처리해 MySQL에 적재하는 기능을 구현했습니다.',
        details: '개발 이후에는 로그 수집 시스템의 운영과 유지보수를 전담했습니다.',
        stack: 'C# · MySQL',
        contribution: '개발 20% · 유지보수 100%',
    },
    {
        category: 'Data',
        title: 'ArcheAge LogViewer',
        summary: 'React · TypeScript · .NET 9',
        overview: '아키에이지의 게임 기록을 웹에서 확인하는 로그 조회 도구를 기획했습니다. 데이터 조회를 담당하는 서버부터 사용자 화면까지 전체 구조를 설계하고 개발했습니다.',
        details: 'MSSQL과 MySQL에 저장된 로그를 조회하는 REST API를 ASP.NET Core로 구축했습니다. React와 TypeScript로 조회 요청을 전송하고 결과를 표시하는 화면을 만들었습니다.',
        stack: 'C# · .NET 9 · ASP.NET Core Web API · MSSQL · MySQL · React · TypeScript',
        contribution: '기획 100% · 설계 100% · 개발 100%',
    },
    {
        category: 'Game',
        title: 'tBora Token Gateway',
        summary: '.NET 6 · EF Core · Redis',
        overview: '게임 계정과 결제 시스템을 tBora에 연결해 토큰 결제·보상·이동·출금 예약을 처리했습니다. 계정 이용 제한 여부와 잔액을 확인하고 거래 결과를 콜백으로 받아 반영했습니다.',
        details: 'SQL Server와 Redis로 거래 정보와 운영 상태를 관리했습니다. API 키를 검증하고 요청과 응답을 기록해 거래 과정을 추적할 수 있도록 했으며 Swagger로 API를 문서화했습니다.',
        stack: 'C# · ASP.NET Core Web API (.NET 6) · Entity Framework Core · SQL Server · Redis',
        contribution: '개발 100% · 운영 100%',
    },
    {
        category: 'Game',
        title: 'ArcheWorld Staking Service',
        summary: 'BSLT · Klaytn · ASP.NET Core',
        overview: '아키월드에서 BSLT 코인을 스테이킹하고 포인트와 쿠폰을 교환할 수 있도록 Klaytn, 빌링 시스템, 계정 서비스를 연동했습니다.',
        details: '사용자 요청을 처리하는 API와 운영용 배치 작업을 개발하고, 스테이킹 신청부터 자동 연장, 교환, 탈퇴까지 이어지는 서비스 운영을 담당했습니다.',
        stack: 'C# · ASP.NET Core Web API · MSSQL',
        contribution: '개발 20% · 운영 80%',
    },
    {
        category: 'Game',
        title: 'ArcheWorld Game Integration Gateway',
        summary: '.NET 6 · Redis · REST · SOAP',
        overview: '아키월드 계정으로 외부 게임을 실행할 수 있도록 계정과 세션을 검증하고 인증 키를 발급하는 서버를 개발했습니다. Redis로 인증 정보를 관리하고 게임별 설정을 조회하는 기능을 구현했습니다.',
        details: 'BSLT 잔액 조회와 입출금 API를 개발하고 거래 금액, 환율, 일일 출금 한도를 검증했습니다. 운영자가 게임 앱과 사용자를 관리하는 기능도 추가했습니다.',
        stack: 'C# · .NET 6 · ASP.NET Core · Entity Framework Core · Redis · REST API · SOAP · GitLab CI',
        contribution: '개발 100%',
    },
    {
        category: 'Game',
        title: 'Twitch Drops Reward Delivery',
        summary: 'EventSub · Webhook · Redis',
        overview: 'Twitch EventSub 구독과 웹훅 수신을 구현했습니다. 서명을 검증한 뒤 게임 계정과 Twitch 계정의 연결 정보를 확인해 보상 대상자를 기록하고, 배치 작업으로 쿠폰을 지급한 뒤 처리 상태를 갱신했습니다.',
        details: '한글이 포함된 웹훅에서 HMAC 서명 검증이 실패하는 오류를 수정하고, 지급 오류에 대응할 수 있도록 수동 지급 API를 추가했습니다. 토큰과 구독 정보는 Redis에 캐시했습니다.',
        stack: 'C# · ASP.NET Core 6.0 · Entity Framework Core · SQL Server · Redis · Twitch API',
        contribution: '개발 100% · 운영 100%',
    },
    {
        category: 'Game',
        title: 'XLGAMES Launcher & Updater',
        summary: 'WPF · Node.js · NSIS',
        overview: '아키에이지 등 게임의 설치 여부를 확인하고 설치와 실행을 지원하는 Windows 런처를 개발했습니다. 런처 버전을 확인한 뒤 업데이트 파일을 내려받고 디지털 서명을 검증해 자동으로 업데이트하도록 구현했습니다.',
        details: 'Node.js 서버에 최신 버전 조회, 업데이트 목록 갱신, 설치 파일 다운로드 API를 구축했습니다. NSIS로 설치 패키지를 빌드하고 코드 서명을 거쳐 CDN에 배포하는 절차를 마련했습니다.',
        stack: 'C# · .NET Framework 4.0 · Windows Forms/WPF · Node.js · Express · NSIS · PowerShell',
        contribution: '개발 30% · 운영 80%',
    },
    {
        category: 'Game',
        title: 'XLCASH — ArcheAge Web Store',
        summary: '결제 · PG 연동 · MSSQL',
        overview: '아키에이지 웹상점에서 캐시를 충전하고 상품을 구매할 수 있도록 이니시스·다날 등 7개 PG 서비스와 게임 빌링 시스템을 연동했습니다.',
        details: '같은 계정에서 동시에 상품을 구매하면 캐시 잔액을 초과해 결제될 수 있는 문제를 분석했습니다. 우선 웹 서버에서 잔액을 임시 차감해 대응하고, 정기점검 때 빌링 시스템의 결제 처리 로직을 개선했습니다.',
        stack: 'C# · ASP.NET Web Forms · MSSQL',
        contribution: '기획 10% · 설계 100% · 개발 100%',
    },
    {
        category: 'Game',
        title: 'XLCASH — Partner Store Integration',
        summary: '채널링 · ASP.NET Web Forms',
        overview: '네이버게임, 다음게임, 넥슨, 한게임을 통해 아키에이지에 접속하는 이용자를 위한 채널링 웹상점을 구축했습니다.',
        details: '각 채널사의 서비스 연동 요구사항을 분석해 웹상점을 설계하고, 네 곳의 외부 플랫폼과 연동하는 기능을 개발했습니다.',
        stack: 'C# · ASP.NET Web Forms · MSSQL',
        contribution: '기획 50% · 설계 100% · 개발 100%',
    },
    {
        category: 'Game',
        title: 'XLAccount — Player Account Service',
        summary: 'ASP.NET Web API · MySQL',
        overview: '아키에이지 회원관리 시스템을 개발하고 운영했습니다. 게임 서비스에서 회원 정보를 처리할 수 있도록 API와 웹 서비스를 구현했습니다.',
        details: 'MSSQL과 MySQL을 사용하는 기존 회원 시스템의 데이터 처리 기능과 연동 서비스를 유지보수했습니다.',
        stack: 'C# · ASP.NET Web API · Web Service · MSSQL · MySQL',
        contribution: '개발 80% · 유지보수 100%',
    },
    {
        category: 'Game',
        title: 'IBOX — Player Support Console',
        summary: '고객 지원 · ASP.NET MVC',
        overview: '아키에이지 고객센터와 게임 운영팀이 사용하는 통합 고객관리 시스템을 설계하고 개발했습니다. 상담 담당자가 문의를 처리하면서 회원 정보를 조회할 수 있도록 업무 화면을 구현했습니다.',
        details: '게임 운영자가 서비스 오픈 설정을 확인하고 관리할 수 있도록 운영 기능을 구축했습니다.',
        stack: 'C# · ASP.NET Web Forms/MVC · MSSQL',
        contribution: '기획 50% · 설계 100% · 개발 100%',
    },
    {
        category: 'Enterprise',
        title: 'GBOX — Corporate Intranet',
        summary: 'ERP · Active Directory · EWS',
        overview: '사내 업무 신청과 전자결재, 게시판을 한곳에서 이용할 수 있도록 인트라넷을 기획하고 설계·개발했습니다.',
        details: '재무 ERP와 인사 ERP를 인트라넷에 연결하고, 사내 계정 및 메일 시스템과 연동하기 위해 Active Directory와 Exchange Web Services를 적용했습니다.',
        stack: 'C# · ASP.NET Web Forms · MSSQL · AD · EWS',
        contribution: '기획 100% · 설계 100% · 개발 100%',
    },
    {
        category: 'Enterprise',
        title: 'NAVER Cloud Real-Time Chat',
        summary: 'Node.js · TypeScript · React',
        overview: '네이버 클라우드 실시간 채팅 서비스의 서버 구조를 설계하고 Node.js로 백엔드를 개발했습니다.',
        details: '실시간 채팅 메시지의 송수신을 처리하는 서비스 로직을 TypeScript로 구현했습니다.',
        stack: 'Node.js · TypeScript · React',
    },
    {
        category: 'Enterprise',
        title: 'Hyundai Card & Hyundai Capital Groupware',
        summary: '전자결재 · ERP 연동',
        overview: '현대카드와 현대캐피탈의 그룹웨어를 운영하면서 결재 권한 위임과 자동결재 기능을 개발하고 전자결재 알림을 개선했습니다.',
        details: '인사이동 시 ERP의 변경 내역이 그룹웨어에 자동으로 반영되도록 인사정보 동기화를 구현했습니다. 그룹웨어 운영자를 위한 별도 관리 사이트도 구축했습니다.',
    },
    {
        category: 'Enterprise',
        title: 'E-Commerce & Consumer Web Services',
        summary: '전자상거래 · 웹 서비스',
        overview: '코리아나 코비스의 화장품 온라인 쇼핑몰과 온라인 쇼핑몰에 상품 디자인을 공급하는 플랫폼을 구축했습니다.',
        details: 'KTF 도시락에서는 개인 다이어리를 이용할 수 있는 마이 다이어리 웹 서비스를 개발했습니다.',
    },
    {
        category: 'Enterprise',
        title: 'Corporate Portals & Workflow Systems',
        summary: '인트라넷 · 실적관리',
        overview: '해외 도시별 업무를 통합 관리할 수 있도록 사내 인트라넷과 업무지원 시스템을 구축했습니다. 업무 내역과 실적을 관리하는 기능을 개발했습니다.',
        details: '그룹사와 지사별 홈페이지를 구축하고 사내 전자결재 알림 시스템을 개발했습니다.',
    },
    {
        category: 'Enterprise',
        title: 'GIS, Engineering & Reporting Tools',
        summary: 'GIS · 설계 지원 · 업무 자동화',
        overview: 'GIS 프로젝트에서 지리정보와 지표 데이터를 활용해 서울 지역을 지도에 표시했습니다. Unit Management 프로젝트에서는 통신장비 설계를 지원하는 도구를 개발했습니다.',
        details: 'Daily Report 프로젝트에서는 일일 업무보고 절차를 웹으로 자동화했습니다.',
    },
    {
        category: 'Enterprise',
        title: 'Web-Based Knowledge Management',
        summary: '웹 애플리케이션 · 유지보수',
        overview: '지식 기반 웹 솔루션을 개발하고 서비스 운영을 지원했습니다.',
        details: '기존 웹 애플리케이션의 기능을 개선하고 유지보수를 담당했습니다.',
    },
];
const historyRows = [
    ['2022.02 — 2026.12', '엑스엘게임즈', '플랫폼개발팀 차장 · Team Lead / Full Stack'],
    ['2021.09 — 2022.02', '엔베이스코리아', '솔루션사업실 차장 · Backend'],
    ['2012.01 — 2021.09', '엑스엘게임즈', '플랫폼개발팀 과장 · Full Stack'],
    ['2008.05 — 2011.12', '현대카드', 'IT경영정보팀 대리 · Groupware'],
    ['2007.02 — 2008.03', '세중해운', '전산팀 대리 · System Integration'],
    ['2006.09 — 2007.03', '세중통운', '전산팀 대리 · Web Development'],
    ['2005.07 — 2006.09', '세중지엔에스', '개발팀 사원 · Web Development'],
    ['2004.12 — 2005.03', '위쉬정보기술', '주임 · System Integration'],
];
const stackRows = [
    ['Backend', 'C# · .NET · ASP.NET Core · EF Core · Java · Spring MVC · Node.js'],
    ['Frontend', 'TypeScript · React · Next.js · Razor · JavaScript · jQuery · Bootstrap'],
    ['Data', 'MSSQL · MySQL · MongoDB · Redis · OpenSearch · Elasticsearch'],
    ['AI', 'Python · RAG · LangChain · Langfuse'],
    ['DevOps', 'GitLab CI/CD · Jenkins · IIS · Filebeat · Logstash'],
];
const $ = (s) => document.querySelector(s);
for (const { category, title, summary, overview, details, stack, contribution } of projects) {
    const metadata = [
        stack && '개발 환경 · ' + stack,
        contribution && '기여도 · ' + contribution,
    ].filter(Boolean);
    $('#list').insertAdjacentHTML(
        'beforeend',
        `<details data-cat="${category}">
            <summary><small>${category}</small><b>${title}</b><span>${summary}</span><i></i></summary>
            <article>
                <p>${overview}</p>
                <p>${details}</p>
                ${metadata.length ? '<div>' + metadata.join('<br>') + '</div>' : ''}
            </article>
        </details>`,
    );
}
for (const tag of ['All', 'AI', 'Enterprise', 'Data', 'Game']) {
    const btn = document.createElement('button');
    btn.textContent = tag;
    btn.setAttribute('aria-pressed', tag === 'All');
    btn.onclick = () => {
        for (const item of document.querySelectorAll('details'))
            item.hidden = tag !== 'All' && item.dataset.cat !== tag;
        for (const f of $('.filters').children) f.setAttribute('aria-pressed', f === btn);
    };
    $('.filters').append(btn);
}
for (const [date, name, role] of historyRows)
    $('#experience').insertAdjacentHTML(
        'beforeend',
        `<div class="entry"><time>${date}</time><b>${name}</b><span>${role}</span></div>`,
    );
for (const [name, skills] of stackRows)
    $('#stack').insertAdjacentHTML('beforeend', `<div class="entry"><b>${name}</b><span>${skills}</span></div>`);
const menu = $('.menu'),
    nav = $('nav');
function toggle(open) {
    nav.classList.toggle('show', open);
    menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggle(!nav.matches('.show'));
nav.onclick = () => toggle(false);
document.onkeydown = (e) => {
    if (e.key === 'Escape') toggle(false);
};
function highlight() {
    let id = 'profile';
    for (const el of document.querySelectorAll('section')) if (el.getBoundingClientRect().top < 150) id = el.id;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) id = 'stack';
    for (const link of nav.children) link.classList.toggle('active', link.hash === '#' + id);
}
onscroll = highlight;
highlight();
const motion = $('.motion');
function play(on) {
    canvas.style.animationPlayState = on ? 'running' : 'paused';
    motion.setAttribute('aria-label', on ? '배경 일시정지' : '배경 재생');
    motion.innerHTML =
        '<svg viewBox="0 0 24 24" style="fill:currentColor"><path d="' +
        (on ? 'M6 5h3v14H6zM15 5h3v14h-3z' : 'M6 4l13 8-13 8z') +
        '"/></svg>';
}
motion.onclick = () => play(canvas.style.animationPlayState === 'paused');
play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
