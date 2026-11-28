/* SAP-C03 study catalog. Only our original material and legacy item numbers are public.
   The installed private pack remains on the device and supplies any legacy question text. */
(function (root) {
  'use strict';
  const exam = 'SAP-C03';
  const courseReadings = typeof module !== 'undefined' && module.exports ? require('./sap-c03-readings.js') : sapC03Readings;
  const domains = [
    '클라우드 아키텍처 설계와 구현', '보안·규정 준수·거버넌스', '비용 최적화',
    '복원력·마이그레이션·비즈니스 연속성', '운영 우수성과 자동화'
  ];
  const weights = [25, 25, 15, 15, 20];
  // Each entry is an explicit decision about a legacy item. Bare numbers are ET items.
  const legacy = {
    '1.1': 'Q1 Q16 Q23 3 8 9 24 27 28 33 37 47 63 68 100 133 135 156 166 167 179 180 196 208 239 264 271 276 285 288 301 312 374 376 384 397 404 408 426 436 467 474 479 16 22 81 143 161 257 260 317 335 380 396 460 507 485 SUP2 SUP4 SUP6 SUP8 SUP9',
    '1.2': 'Q6',
    '1.3': 'Q19 35 145 165 186 292 445 494 61 191 425',
    '1.4': 'Q8 Q21 Q29 11 12 15 17 30 53 77 98 99 116 123 128 172 181 198 215 216 218 232 247 278 279 283 322 340 361 366 398 428 431 440 446 465 469 514 521 522 4 121 142 155 235 250 313 463 490 304 365 434 451 56 369 471 71 227 430',
    '1.5': 'Q34 6 10 75 76 139 289 315 323 358 394 400 483 23 48 72 105 150 160 194 212 305 342 387 413 424 473 489 220 452 80',
    '2.1': 'Q11 Q14 Q25 21 57 70 103 126 131 137 149 185 233 243 246 261 286 307 309 319 334 367 391 480 527 87 343 371 411 454 476 517 2 26 65 111 129 162 200 201 206 210 274 306 321 332 360 399 409 418 427 459',
    '2.2': 'Q24 101 168 370 49 182 205 482 495 1 51 96 163 303 320 518',
    '2.3': 'Q5 Q18 32 44 64 110 113 118 31 132 199 236 245 265 270 273 282 294 328 338 351 357 364 373 379 385 410 419 441 464 475 SUP5 7 97 112 117 159 173 183 189 219 224 242 248 251 362 388 478 488 520 500',
    '2.4': '147 217 510 516 197 252',
    '2.5': '',
    '3.1': 'Q12 Q35 66 108 124 134 433 54 130 151 152 164 170 221 225 253 263 281 291 295 311 336 513 524 525 529 42 25 262 SUP1 SUP7',
    '3.2': '230 40 115 297 392',
    '3.3': '29 34 88 226 450 484 55 79 377 407 416 447 127',
    '3.4': 'Q15 Q17 Q31 20 310 41 43 82 83 92 254 256 284 341 468 499',
    '4.1': 'Q9 Q22 Q27 231 318 330 59 299 368 45 50 62 67 95 102 136 138 158 174 195 207 214 228 229 249 275 290 314 324 325 326 327 331 346 355 393 420 422 432 439 455 457 461 466 477 302 497 502 504 511 515 528 SUP3 SUP10',
    '4.2': 'Q13 Q26 Q32 69 107 146 148 202 204 240 272 296 333 345 354 372 390 401 448 462 472 509 36 52 125 169 190 234 298 350 395 406 442 375 389 429',
    '4.3': 'Q2 Q7 308 337 175 405 58 89 171 238 268 417 453 481 359 213',
    '5.1': '38 84 85 316 412 74 329 435 498',
    '5.2': 'Q33 223 415 493 19 60 154 192 267 287 344 363 86',
    '5.3': 'Q3 Q28 Q4 114 255 14 90 109 120 244 259 277 352 381 438 458 519',
    '5.4': 'Q30 491 501 13 104 119 141 144 222 266 293 347 348 378 382 421 437 444 496 506 492'
  };
  const retired = {
    '이전 범위의 서비스 중심': 'Q20 73 122 157 178 184 237 414 526 209 470 486 187 241 505 280 402 18 512 94 78 140 523 258 349 456 269 386 508 176 177 403',
    '기존 도구·절차 또는 해설 재검토': '5 91 153 443 383 487 193 Q10 39 46 93 106 188 203 211 300 339 353 356 423 503'
  };
  const topics = {
    '1.1': ['분산 애플리케이션과 이벤트 처리', '호출자가 다음 구성 요소의 응답을 기다려야 하는지부터 결정한다. 큐는 소비자가 느릴 때 작업을 보관하고, 이벤트 버스는 여러 소비자에게 사건을 전달한다. 순서 보장, 중복 전달, 재처리 비용을 별도로 설계한다.'],
    '1.2': ['생성형 AI와 추론 아키텍처', '변하는 사실을 답에 반영할 때는 검색할 자료의 갱신 주기와 권한을 먼저 정한다. 도구를 호출하는 에이전트에는 별도 신원과 제한된 권한을 부여한다. 추론 엔드포인트는 응답 지연, 처리량과 모델 운영 책임을 기준으로 선택한다.'],
    '1.3': ['하이브리드 통합', '지연 한도와 데이터 위치 때문에 현장에 남을 작업을 표시한다. 회선 단절 시에도 필요한 로컬 데이터, 중앙 제어 영역에 의존하는 작업, 연결 복구 후 동기화할 데이터를 구분한다.'],
    '1.4': ['네트워크와 사설 연결', 'CIDR 중복, 연결 방향, 전이 라우팅, DNS 이름 해석을 따로 확인한다. 전체 네트워크를 연결할 필요 없이 특정 서비스만 제공한다면 PrivateLink를, 여러 네트워크 간 경로를 중앙 관리한다면 Transit Gateway를 검토한다.'],
    '1.5': ['데이터 플랫폼과 저장소', '키로 한 건을 조회하는 경로와 수 TB를 집계하는 경로의 읽기 패턴은 다르다. 쓰기 분산, 복제 지연, 읽기 일관성, 파일·객체 인터페이스, 데이터 공유 경계를 요구사항과 연결한다.'],
    '2.1': ['페더레이션과 워크로드 신원', '누가 인증하고 어느 정책이 리소스에 대한 권한을 결정하는지 경로를 따라간다. 다른 계정의 역할을 수임할 때는 호출자 권한과 대상 역할의 신뢰 정책을 함께 검토한다.'],
    '2.2': ['암호화와 키 관리', '데이터를 암호화할 키와 누가 그 키를 사용할 수 있는지는 별개다. 교차 계정 접근은 서비스의 리소스 정책뿐 아니라 KMS 키 정책과 호출자 권한까지 확인한다.'],
    '2.3': ['다중 계정 거버넌스', 'OU는 정책의 적용 단위다. 예방 통제는 허용되지 않은 작업을 막고, 탐지 통제는 이미 생긴 설정 편차를 찾아낸다. 예외를 허용할 대상과 중앙 감사 로그의 소유자를 명시한다.'],
    '2.4': ['규정 준수와 감사 증거', '데이터가 지나가는 리전과 보관 기간을 계약 조건과 대조한다. 감사 증거에는 누가 접근했는지, 어떤 설정이 적용됐는지, 사후 변경을 어떻게 막는지가 드러나야 한다.'],
    '2.5': ['생성형 AI의 권한과 사람 승인', '요청자를 확인하고, 검색 가능한 문서를 제한하고, 모델 출력을 검사하고, 외부 시스템 작업을 승인하는 단계는 서로 다른 통제다. 가장 큰 영향을 주는 작업의 권한을 모델에서 분리한다.'],
    '3.1': ['워크로드에 맞는 과금 모델', '항상 유지되는 부하와 중단 가능한 부하를 분리해 약정과 변동 용량을 비교한다. 모델 호출은 동일한 사용자 수에서도 입력 길이, 응답 길이, 배치 허용 시간에 따라 비용이 달라진다.'],
    '3.2': ['네트워크 비용과 전송 경로', '한 요청이 어느 AZ와 리전을 지나며 어떤 중간 서비스에 데이터 처리 요금을 내는지 경로에 표시한다. 전달 거리를 줄여도 고정 시간 요금이나 복제 비용이 늘 수 있다.'],
    '3.3': ['비용 배분과 이상 탐지', '태그가 있는 전용 리소스와 여러 팀이 공유하는 비용을 구분한다. 공동 비용은 합의한 사용 지표로 배분하고, 예산 초과 통지와 개별 요청 차단을 별개의 기능으로 다룬다.'],
    '3.4': ['스토리지와 데이터베이스 비용', '평균 용량 외에 읽기 빈도, 검색 비용, 복원 기한, 최소 보관 기간을 계산한다. DB는 예측 가능한 기저 부하와 피크의 차이를 보고 용량 모드를 선택한다.'],
    '4.1': ['마이그레이션과 단계적 현대화', '현재 의존성을 조사해 함께 옮겨야 하는 시스템을 묶는다. 리호스트와 재설계의 변경 범위, 초기 복사와 지속 복제, 최종 전환 때 허용되는 쓰기 중단 시간을 비교한다.'],
    '4.2': ['재해 복구 설계', 'RPO는 허용 가능한 데이터 손실, RTO는 서비스 재개까지 허용되는 시간이다. 백업 복원, 축소 운영 환경, 다중 활성 환경을 비용과 실측 복구 시간으로 비교한다.'],
    '4.3': ['복원력 시험과 업무 연속성', '백업 생성 성공과 복원 성공은 다른 측정값이다. 복구 계정에서 사용하는 암호화 키, 접근 권한, 복원 순서를 점검하고 업무가 실제로 완료되는 시점까지 연습한다.'],
    '5.1': ['인프라 코드와 정책 배포', '같은 템플릿을 여러 계정·리전에 배포할 때는 대상, 배포 역할, 변경 실패 범위를 제한한다. 수동 변경으로 생긴 편차와 승인된 템플릿 버전을 비교할 수 있어야 한다.'],
    '5.2': ['배포 파이프라인과 검증', '테스트한 산출물의 식별자를 유지하면서 운영으로 승격한다. 새 버전의 오류·지연·품질을 이전 버전과 비교할 기준을 미리 정하고 트래픽을 늘리거나 되돌린다.'],
    '5.3': ['관측성과 서비스 수준', '사용자의 요청 경로에서 지연과 오류를 측정한 뒤 로그와 추적을 연결한다. 인프라 평균이 정상이어도 특정 고객이나 느린 요청에서 장애가 발생할 수 있다.'],
    '5.4': ['운영 자동화와 장애 확산 방지', '자동 조치는 발동 조건, 영향 범위, 중단 조건을 함께 정한다. 용량 확장이나 재시도 중에도 하류 시스템의 처리 한도를 넘지 않게 제어한다.']
  };

  function currentNames(text) {
    return text.replace(/(?:Amazon )?Kinesis Data Firehose/g, 'Amazon Data Firehose')
      .replace(/AWS Single Sign-On|AWS SSO/g, 'AWS IAM Identity Center')
      .replace(/AWS Application Migration Service/g, 'AWS Transform MGN')
      .replace(/(?:Amazon )?CloudWatch Events/g, 'Amazon EventBridge');
  }
  function numbers(text) {
    return text.trim().split(/\s+/).filter(Boolean).map(n => /^\d+$/.test(n) ? 'ET' + n : n);
  }

  function guide(domain) {
    return 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain' + domain + '.html';
  }

  function build(data, lessons) {
    const active = {};
    for (const key of ['questions', 'concepts', 'categories', 'checkpoints']) {
      active[key] = data[key].filter(item => item.exam !== 'SAP-C02' && item.exam !== exam);
    }
    const old = new Map(data.questions.filter(q => q.exam === 'SAP-C02').map(q => [q.num, q]));
    for (const [index, domain] of domains.entries()) {
      const number = index + 1;
      const category = '0' + number + ' - ' + domain;
      const link = '[AWS 공식 출제 범위](' + guide(number) + ')';
      const sections = [], practice = [], readings = [];
      let count = 0;
      for (const [task, assigned] of Object.entries(legacy)) {
        if (!task.startsWith(number + '.')) continue;
        const originals = lessons.filter(row => row[0].replace(/[a-z]+$/, '') === task);
        const [section, introduction] = topics[task];
        const reading = '<!--c03-task:' + task + '-->\n## ' + section + '\n\n' + introduction + '\n\n' + courseReadings[task] + '\n\n<!--c03-examples-->\n' + originals.map(row => '### ' + row[1] + '\n\n' + row[5]).join('\n\n') + '\n\n' + link;
        const nums = [];
        for (const [key, title, body, options, correct, note] of originals) {
          const num = 'C03-' + key;
          active.questions.push({ id: exam + '-' + key, exam, category, num, title, body,
            choices: Object.fromEntries(options.map((s, i) => ['ABCD'[i], s])), answer: [correct],
            explanation: note + '\n\n' + link, vote: null, task });
          nums.push(num);
        }
        sections.push({ range: section, nums, readingMarkdown: reading });
        readings.push(reading);
        count += nums.length;
        const sequence = numbers(assigned);
        // Reserve the same checkpoint numbers for every edition of the private pack.
        for (let i = 0; i < sequence.length; i += 10) {
          const selected = sequence.slice(i, i + 10).map(num => old.get(num)).filter(Boolean);
          for (const q of selected) {
            const choices = Object.fromEntries(Object.entries(q.choices).map(([letter, value]) => [letter, currentNames(value)]));
            active.questions.push({ ...q, exam, category, task, body: currentNames(q.body), choices,
              explanation: currentNames(q.explanation || '') + '\n\n' + link });
          }
          count += selected.length;
          practice.push({ range: section + ' · 기존 문항 연습 ' + (1 + i / 10),
            nums: selected.map(q => q.num), readingMarkdown: reading });
        }
      }
      const blocks = sections.concat(practice);
      const available = blocks.filter(block => block.nums.length);
      for (const [i, block] of blocks.entries()) {
        if (!block.nums.length) continue;
        active.checkpoints.push({ exam, category, idx: i + 1, total: blocks.findLastIndex(b => b.nums.length) + 1,
          sections: [block.range], readMin: Math.max(2, Math.ceil(block.readingMarkdown.length / 650)), pass: Math.ceil(block.nums.length * 0.75), ...block });
      }
      active.categories.push({ exam, category, count });
      active.concepts.push({ exam, category, domain, markdown: '# ' + domain + '\n\n공식 시험 비중 ' + weights[index] +
        '% · 학습 구간 ' + available.length + '개\n\n' + readings.join('\n\n') });
    }
    return active;
  }
  const catalog = { build, legacy, retired, numbers };
  root.SapC03 = catalog;
  if (typeof module !== 'undefined') module.exports = catalog;
})(typeof window !== 'undefined' ? window : globalThis);
