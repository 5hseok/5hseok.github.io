/* AWS's SAP-C02/C03 comparison lists additions under these 16 tasks. Each row
   is one added skill, not a count of questions or an estimate of exam weight. */
window.C03Outline = (() => {
  const source = 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.html';
  const additions = {
    '1.1': [
      ['서버리스 데이터 파이프라인', 'Kinesis에서 이벤트를 받아 Lambda나 Glue로 변환하고 S3에 저장한 뒤 Athena로 조회한다. 수집 지연, 중복 처리, 실패 레코드 재처리를 따로 설계한다.'],
      ['중단 후 재개되는 워크플로', 'Step Functions 또는 내구성 있는 Lambda 단계에 진행 상태를 맡긴다. 대기 중 컴퓨팅을 유지할 이유가 있는지, 재실행 시 지급 같은 부수 효과를 어떻게 중복 방지할지 구분한다.'],
      ['서비스 간 연결과 관측', '여러 VPC·계정의 서비스 연결 정책에는 VPC Lattice를, ECS 내부의 서비스 이름 기반 통신에는 Service Connect를 비교한다.'],
      ['컨테이너 이미지 수명 주기', 'ECR 취약점 검사 결과를 배포할 다이제스트와 연결한다. 이전 운영 이미지는 롤백 기간 동안 보존한다.'],
      ['워크로드별 진입 경로 선택', 'HTTP 경로 분기, TCP·고정 IP, API 인증·요청 제한 중 어떤 요구가 있는지 보고 ALB·NLB·API Gateway를 고른다. EKS에서는 컨트롤러가 선언을 실제 로드 밸런서로 구현한다.'],
      ['실시간 푸시와 구독', 'WebSocket 연결 ID를 사용자·구독 정보와 함께 보관하고 이벤트 발생 시 구독자에게 보낸다. 재접속과 끊어진 연결 정리까지 고려한다.'],
      ['멀티테넌트 격리', '공유 DB를 쓰는 경우 인증된 테넌트로 행 접근을 제한한다. 전용 키·계정이 필요한 고객에는 독립된 자원 배치를 검토한다.']
    ],
    '1.2': [
      ['여러 계정에서 생성형 AI 사용', 'Bedrock 호출을 중앙화하면 모델 허용 정책을 공유하기 쉽다. 팀별 할당량·비용 식별 없이 모으면 한 팀의 부하가 다른 팀에 영향을 준다.'],
      ['도구를 사용하는 에이전트', '에이전트가 주문 조회를 제안해도 권한은 도구 계층에서 확인한다. 조회와 지급에 다른 역할을 배정한다.'],
      ['ML 추론 방식', '즉시 결과가 필요하면 실시간 엔드포인트, 긴 요청이나 야간 파일이면 비동기 추론·배치 변환을 비교한다. 지연 목표와 유휴 용량이 비용을 좌우한다.'],
      ['RAG 수집과 검색', '문서 변경을 색인에 동기화하고 질의 시 사용자의 권한으로 검색한다. 새 문단을 찾지 못한 실패와 문단을 읽고도 잘못 답한 실패는 따로 평가한다.']
    ],
    '1.3': [['하이브리드 컴퓨팅 배치', '회선 단절 중에도 장비가 판정해야 한다면 현장에 실행 환경을 둔다. ECS Anywhere·EKS Anywhere·Outposts와 사용자 가까운 AWS 거점인 Local Zones의 위치·운영 책임을 비교한다.']],
    '1.4': [['IPv6와 듀얼 스택 전환', '기존 IPv4 사용자를 유지한 채 IPv6 경로를 연다. DNS A·AAAA, 서브넷 라우팅, 보안 규칙, 로드 밸런서의 수신 주소와 대상 그룹을 차례로 확인한다.']],
    '1.5': [
      ['레이크하우스', 'S3 파일의 집합을 Iceberg 테이블 스냅샷으로 관리하면 분석 작업이 일관된 버전을 읽는다. 카탈로그와 실제 데이터 접근 권한을 함께 설계한다.'],
      ['스트림·배치 분석', '초 단위 경보는 스트림으로, 과거 기간 전체를 다시 계산하는 작업은 저장된 입력의 배치 처리로 설계한다. 늦게 도착한 이벤트를 집계할 기준이 필요하다.'],
      ['카탈로그와 계정 간 데이터 공유', 'Glue로 테이블을 찾고 Lake Formation으로 허용 열을 제한한다. 협력사에 집계 결과만 제공해야 한다면 Clean Rooms의 분석 규칙을 검토한다.']
    ],
    '2.1': [
      ['애플리케이션과 파드의 신원', 'Cognito 사용자 풀은 사용자 토큰, 자격 증명 풀은 필요 시 임시 AWS 자격 증명을 제공한다. EKS Pod Identity는 서비스 계정에 역할을 연결해 노드 전체의 권한 공유를 줄인다.'],
      ['AWS 밖의 워크로드 신원', '사내 서버는 Roles Anywhere가 신뢰하는 CA의 인증서로 임시 역할 자격 증명을 받는다. 인증서 발급·갱신·폐기까지 설계한다.']
    ],
    '2.2': [['양자 내성 키 선택', '장비가 파일 발행자를 확인하는 요구는 ML-DSA 서명, 당사자가 공유 비밀을 설정하는 요구는 ML-KEM을 검토한다. 파일 암호화와 서명 검증은 별개다.']],
    '2.4': [
      ['데이터 거주지 통제', '원본 버킷 외에도 백업·로그·모델 추론이 실제로 처리되는 리전을 계약 조건과 대조한다.'],
      ['규정 준수 증거 수집', 'Artifact로 AWS의 심사 보고서를 확인하고 고객 측 설정·접근 기록은 별도로 수집한다. 두 자료가 입증하는 책임 범위가 다르다.'],
      ['위험 평가와 위협 모델링', '데이터 흐름과 신뢰 경계에서 실패 조건을 정의한다. 예를 들어 원본과 백업을 한 주체가 삭제할 수 있다면 권한을 나누고 복원까지 시험한다.']
    ],
    '2.5': [
      ['생성형 AI 콘텐츠 통제', 'Bedrock Guardrails로 입력·출력에 민감 정보 정책을 적용한다. 마스킹한 응답과 별도로 원문 로그의 보존·접근 권한도 확인한다.'],
      ['에이전트 접근 제어', 'AgentCore Identity의 인바운드 신원과 외부 API 호출 자격을 구분한다. 사용자별 도구 권한은 신뢰된 계층에서 검사한다.'],
      ['사람의 승인', '고액 환불처럼 되돌리기 어려운 작업은 승인 대기와 실행 역할을 분리한다. 승인된 금액과 요청을 고정하고 재시도에도 한 번만 지급한다.']
    ],
    '3.1': [['AI 추론비 최적화', '대화형 트래픽과 야간 배치를 나누고 입력·출력 토큰 단가를 따로 계산한다. 반복되는 긴 접두어는 지원 모델에서 캐시 쓰기와 읽기 비용을 비교한다.']],
    '3.2': [['AI 트래픽의 지역 경로와 비용', '교차 리전 추론 경로와 앱이 직접 복사하는 문서·벡터·로그 경로를 따로 계산한다. 데이터 처리 위치가 허용되는 후보만 비교한다.']],
    '3.4': [['관측 데이터 비용', '검색용 로그의 보존 기간과 장기 감사 원본을 분리한다. 요청 ID를 지표 차원으로 사용하면 시계열 수가 급증하므로 세부 ID는 로그나 추적에 둔다.']],
    '4.2': [['다중 클러스터 컨테이너 복구', '두 번째 EKS·ECS 환경에 이미지뿐 아니라 역할·시크릿·DB 쓰기 경로와 용량을 준비한다. 실제 주문이 성공할 때까지 재서 RTO를 검증한다.']],
    '5.2': [
      ['배포 파이프라인의 스캔·서명', '빌드 스캔과 저장 후 재검사를 구분하고 승인 결과와 서명을 이미지 다이제스트에 연결한다. 운영 배포에서도 같은 다이제스트를 검증한다.'],
      ['다계정·다리전 아티팩트 승격', '환경마다 새로 빌드하지 않고 검증한 산출물을 대상 지역으로 전달한다. 대상 계정 역할을 위임하고 트래픽 전환·롤백 조건을 둔다.'],
      ['AI 애플리케이션 평가', '같은 평가 질문으로 모델·프롬프트 버전을 비교한다. 검색 정확성, 근거 충실성, 거절해야 할 응답을 독립적으로 측정해 승격 기준으로 삼는다.']
    ],
    '5.3': [
      ['컨테이너 관측', 'Container Insights의 작업·파드 지표와 서비스 요청의 추적을 연결해 CPU 포화와 하류 대기 시간을 구분한다.'],
      ['모델·에이전트 관측', '추론 지연·스로틀·토큰뿐 아니라 도구 성공률과 입력 분포 변화를 측정한다. 인프라 정상 상태에서도 답변 품질은 떨어질 수 있다.'],
      ['사용자 경험 측정', 'Synthetics는 정해진 거래 경로를 반복하고 RUM은 실제 기기·지역별 지연을 수집한다. 두 신호로 장애 범위를 좁힌다.']
    ],
    '5.4': [
      ['자동 복구의 안전 한도', '재시도 예산, 백오프와 지터, 회로 차단, 테넌트별 동시성 한도를 조합해 의존 시스템의 실패가 전체로 번지지 않게 한다.'],
      ['자동 런북과 사고 대응', '패치·시정·확장 런북에 실행 역할과 대상·동시성·중단 기준을 지정한다. 작은 그룹의 실제 요청이 성공한 뒤 다음 그룹으로 이동한다.']
    ]
  };
  const names = ['조직 복잡성', '신규 솔루션', '기존 솔루션 개선', '마이그레이션'];
  const seq = n => Array.from({length:n}, (_,i)=>String(i+1));
  const order = ['ABCDEFGHIJKLMNOP'.split(''),seq(20),['A:7','B:7','C:5','D:7'].flatMap(pair=>{
    const [letter,n]=pair.split(':'); return seq(+n).map(i=>letter+'-'+i);
  }),seq(20)];
  const modes = {all:'전체', read:'C02에서 읽음', remaining:'앞으로 읽을 부분', new:'C03 추가 범위만'};
  const key = 'certloop-c03-reading-range-v1';
  let profile, mode='all';
  function valid(values) {
    return Array.isArray(values) && values.length===4 && values.every((v,i)=>v==='0'||order[i].includes(v));
  }
  function persist() {
    try { localStorage.setItem(key,JSON.stringify({ends:profile,mode})); } catch {}
  }
  try {
    const saved=JSON.parse(localStorage.getItem(key)||'{}');
    if(valid(saved.ends)) profile=saved.ends;
    if(Object.hasOwn(modes,saved.mode) && (profile || ['new','all'].includes(saved.mode))) mode=saved.mode;
  } catch {}
  const url=new URL(location.href);
  const requested=url.searchParams.get('c02')?.split('.');
  if(valid(requested)) {
    profile=requested; mode='all'; persist();
    url.searchParams.delete('c02'); history.replaceState(history.state,'',url);
  }

  function parse(markdown) {
    const parts=markdown.split(/<!--c03-task:(\d\.\d+)-->/);
    const tasks=[];
    for(let i=1;i<parts.length;i+=2) {
      const [main,examples='']=parts[i+1].split('<!--c03-examples-->');
      const [start,...refs]=main.trim().split(/<!--c02-section:([A-Z\d:-]+)-->/);
      const newline=start.indexOf('\n');
      const refsList=[];
      for(let j=0;j<refs.length;j+=2) {
        const md=refs[j+1].trim();
        refsList.push({ref:refs[j],md,title:md.split('\n')[0].replace(/^### /,'')});
      }
      tasks.push({id:parts[i],title:start.slice(0,newline).replace(/^## /,''),context:start.slice(newline).trim(),examples:examples.trim(),refs:refsList,added:additions[parts[i]]||[]});
    }
    return {header:parts[0],tasks};
  }
  function isRead(ref) {
    const [book,part]=ref.split(':'); const slots=order[Number(book)-1];
    return !!profile && slots.includes(part) && slots.indexOf(part)<=slots.indexOf(profile[Number(book)-1]);
  }
  function refText(ref) {
    const [b,s]=ref.split(':'); return names[Number(b)-1]+' '+(/^\d+$/.test(s)?'#':'')+s;
  }
  function status(ref) { return profile ? (isRead(ref)?'읽음':'아직 안 읽음') : 'C02 공통'; }
  function visibleRef(ref) {
    return mode==='all' || (mode==='remaining' && !isRead(ref)) || (mode==='read' && isRead(ref));
  }
  function visibleAdded(task) {return mode!=='read' && task.added.length>0;}
  function visible(task) { return mode==='all'||visibleAdded(task)||task.refs.some(item=>visibleRef(item.ref)); }
  function counts(tasks) {
    const refs=tasks.flatMap(t=>t.refs);
    const read=refs.filter(item=>isRead(item.ref)).length;
    const n=tasks.reduce((sum,t)=>sum+t.added.length,0);
    return (profile?'읽음 '+read+'절 · 남은 공통 '+(refs.length-read)+'절':'C02 공통 '+refs.length+'절')+' · C03 추가 '+n+'개';
  }
  function format(parsed) {
    const tasks=parsed.tasks.filter(visible);
    const blocks=[parsed.header];
    for(const t of tasks) {
      blocks.push('## '+t.title);
      if(visibleAdded(t)) {
        blocks.push('### C03 추가 범위 · '+t.id+'\n\n'+t.added.map(([label,detail])=>'- **'+label+'** — '+detail).join('\n')+'\n\n[AWS 변경점 비교]('+source+')');
      }
      if(mode==='all') blocks.push('### 개념 해설과 적용 원리\n\n'+t.context);
      else if(visibleAdded(t) && ['1.2','2.5'].includes(t.id)) blocks.push(t.context);
      for(const r of t.refs.filter(item=>visibleRef(item.ref))) {
        blocks.push(r.md.replace(/^### [^\n]+/, '### '+status(r.ref)+' · '+refText(r.ref)+' · '+r.title));
      }
      if(mode==='all') blocks.push('### 적용 사례\n\n'+t.examples);
    }
    if(!tasks.length) blocks.push('이 범위에 해당하는 절이 없습니다. 다른 보기에서 확인할 수 있습니다.');
    return {markdown:blocks.join('\n\n'), tasks};
  }
  function el(tag,text,cls) {
    const node=document.createElement(tag); if(text)node.textContent=text;if(cls)node.className=cls;return node;
  }
  function profileText() {
    if(!profile)return 'C02에서 어디까지 읽었나요?';
    return profile.flatMap((v,i)=>v!=='0'?[names[i]+' '+(v===order[i].at(-1)?'전체':v+'까지')]:[]).join(' · ')||'C02를 처음부터 학습';
  }
  function controls(container,onChange) {
    container.replaceChildren();
    const settings=el('details'), summary=el('summary','내가 읽은 범위 · '+profileText());
    settings.append(summary);
    const fields=order.map((ids,i)=>{
      const label=el('label',names[i]+' '), select=el('select');
      select.add(new Option('아직 안 읽음','0'));
      for(const id of ids) select.add(new Option(id+(id===ids.at(-1)?'까지 (전체)':'까지'),id));
      select.value=profile?.[i]||'0'; label.append(select);settings.append(label);return select;
    });
    const save=el('button','이 기기에 적용','btn btn-ghost');
    save.onclick=()=>{profile=fields.map(f=>f.value);persist();onChange();};
    settings.append(save);
    const group=el('div',null,'scope-modes');group.setAttribute('role','group');group.setAttribute('aria-label','읽기 범위');
    for(const [value,title] of Object.entries(modes)) {
      const button=el('button',title);
      button.disabled=!profile && ['remaining','read'].includes(value);
      button.setAttribute('aria-pressed',String(mode===value));
      button.onclick=()=>{mode=value;persist();onChange();};
      group.append(button);
    }
    container.append(settings,group);
    if(container.id==='c03-outline-controls') {
      container.append(el('p', '읽음은 직접 지정한 C02 원본 절 기준입니다. C03 추가 개수는 AWS 비교표에 실린 학습 주제 수입니다.', 'scope-help'));
    }
  }
  function annotateList(items,root,onOpen,refresh) {
    document.getElementById('c03-outline-controls')?.remove();
    if(!items.some(b=>b.exam==='SAP-C03')) return;
    const ctl=el('div',null,'scope-controls');ctl.id='c03-outline-controls';
    root.before(ctl);controls(ctl,refresh);
    for(const [i,row] of [...root.querySelectorAll('.library-row')].entries()) {
      const item=items[i], tasks=parse(item.markdown).tasks;
      if(!tasks.length)continue;
      const label=row.children[1];
      label.append(el('small',counts(tasks),'scope-count'));
      const map=el('details',null,'scope-map');
      const filtered=tasks.filter(visible);
      map.append(el('summary','절별 목차 · '+filtered.length+'개 항목'));
      if(!filtered.length)map.append(el('p','해당하는 항목이 없습니다.'));
      for(const task of filtered) {
        const button=el('button',task.id+' '+task.title,'scope-task');
        button.onclick=()=>onOpen(item.index,task.title);
        map.append(button);
        const refs=task.refs.filter(r=>visibleRef(r.ref));
        for(const r of refs) map.append(el('div',status(r.ref)+' · '+refText(r.ref)+' → '+r.title,'scope-ref'));
        if(visibleAdded(task))map.append(el('div','C03 추가 · '+task.added.map(([t])=>t).join(', '),'scope-added'));
      }
      row.after(map);
    }
  }
  return {parse,format,controls,annotateList, counts, get mode(){return mode;}};
})();
