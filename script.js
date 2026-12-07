const menuButton = document.querySelector('.mobile-menu-button');
const mobileMenu = document.querySelector('#mobile-menu');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  mobileMenu.hidden = open;
});

mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mobileMenu.hidden = true;
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const video = document.querySelector('#hero-video');
const motionToggle = document.querySelector('#motion-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateMotionButton() {
  if (!video || !motionToggle) return;
  const paused = video.paused;
  motionToggle.textContent = paused ? '▶' : 'Ⅱ';
  motionToggle.setAttribute('aria-label', paused ? '배경 모션 재생' : '배경 모션 일시정지');
}

if (reduceMotion.matches) video?.pause();
video?.addEventListener('play', updateMotionButton);
video?.addEventListener('pause', updateMotionButton);
motionToggle?.addEventListener('click', () => video?.paused ? video.play() : video.pause());
updateMotionButton();

document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.program-card').forEach((card) => {
    card.hidden = filter !== 'all' && !card.dataset.audience.split(' ').includes(filter);
  });
}));

const selfDiscoveryDialog = document.querySelector('#self-discovery-dialog');
const selfDiscoveryTrigger = document.querySelector('#open-self-discovery-check');
const selfDiscoveryClose = selfDiscoveryDialog?.querySelector('.self-discovery-close');
const selfDiscoveryChecks = selfDiscoveryDialog?.querySelectorAll('input[type="checkbox"]');
const selfDiscoveryResult = document.querySelector('#self-discovery-result');
const selfDiscoveryMessages = [
  '항목을 체크해 현재 나의 내면 갈증 정도를 확인해 보세요.',
  '1개 해당: 가벼운 성향 탐색 세션으로 나만의 강점 각도를 선명히 다듬어 보시길 권합니다.',
  '2개 해당: 지금이 바로 ‘나의 결(Self Discovery)’ 심층 기질·성향 분석으로 본래의 중심을 찾을 시기입니다.',
  '3개 해당: 지금이 바로 ‘나의 결(Self Discovery)’ 심층 기질·성향 분석으로 본래의 중심을 찾을 시기입니다.'
];

function updateSelfDiscoveryResult() {
  if (!selfDiscoveryChecks || !selfDiscoveryResult) return;
  const count = Array.from(selfDiscoveryChecks).filter((input) => input.checked).length;
  selfDiscoveryResult.textContent = selfDiscoveryMessages[count];
}

selfDiscoveryTrigger?.addEventListener('click', () => selfDiscoveryDialog?.showModal());
selfDiscoveryClose?.addEventListener('click', () => selfDiscoveryDialog?.close());
selfDiscoveryDialog?.addEventListener('click', (event) => {
  const rect = selfDiscoveryDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) selfDiscoveryDialog.close();
});
selfDiscoveryChecks?.forEach((input) => input.addEventListener('change', updateSelfDiscoveryResult));

const wellnessDialog = document.querySelector('#wellness-dialog');
const wellnessTrigger = document.querySelector('#open-wellness-check');
const wellnessClose = wellnessDialog?.querySelector('.wellness-close');
const breathingCircle = document.querySelector('#breathing-circle');
const breathingStatus = document.querySelector('#breathing-status');
const breathingStart = document.querySelector('#breathing-start');
const breathingPhases = [
  { key: 'inhale', label: '들이쉬기', duration: 4 },
  { key: 'hold', label: '머물기', duration: 4 },
  { key: 'exhale', label: '내쉬기', duration: 6 }
];
let breathingTimer;

function stopBreathingGuide(reset = true) {
  window.clearInterval(breathingTimer);
  breathingTimer = undefined;
  if (!reset || !breathingCircle || !breathingStatus || !breathingStart) return;
  breathingCircle.dataset.phase = 'ready';
  breathingStatus.textContent = '준비';
  breathingStart.textContent = '호흡 가이드 시작';
  breathingStart.disabled = false;
}

function startBreathingGuide() {
  if (!breathingCircle || !breathingStatus || !breathingStart) return;
  stopBreathingGuide(false);
  let phaseIndex = 0;
  let remaining = breathingPhases[0].duration;
  const render = () => {
    const phase = breathingPhases[phaseIndex];
    breathingCircle.dataset.phase = phase.key;
    breathingStatus.textContent = `${phase.label} ${remaining}초`;
  };
  breathingStart.textContent = '호흡 진행 중';
  breathingStart.disabled = false;
  render();
  breathingTimer = window.setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      phaseIndex = (phaseIndex + 1) % breathingPhases.length;
      remaining = breathingPhases[phaseIndex].duration;
    }
    render();
  }, 1000);
}

function toggleBreathingGuide() {
  if (breathingTimer) {
    window.clearInterval(breathingTimer);
    breathingTimer = undefined;
    breathingCircle.dataset.phase = 'ready';
    breathingStatus.textContent = '정지';
    breathingStart.textContent = '다시 시작';
    return;
  }
  startBreathingGuide();
}

wellnessTrigger?.addEventListener('click', () => wellnessDialog?.showModal());
wellnessClose?.addEventListener('click', () => {
  wellnessDialog?.close();
  stopBreathingGuide();
});
wellnessDialog?.addEventListener('cancel', () => stopBreathingGuide());
wellnessDialog?.addEventListener('click', (event) => {
  const rect = wellnessDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) {
    wellnessDialog.close();
    stopBreathingGuide();
  }
});
breathingStart?.addEventListener('click', toggleBreathingGuide);

const lifeCoachingDialog = document.querySelector('#life-coaching-dialog');
const lifeCoachingTrigger = document.querySelector('#open-life-coaching');
const lifeCoachingClose = lifeCoachingDialog?.querySelector('.life-coaching-close');

lifeCoachingTrigger?.addEventListener('click', () => lifeCoachingDialog?.showModal());
lifeCoachingClose?.addEventListener('click', () => lifeCoachingDialog?.close());
lifeCoachingDialog?.addEventListener('click', (event) => {
  const rect = lifeCoachingDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) lifeCoachingDialog.close();
});

const finderQuestions = {
  personal: [
    {
      question: '타인의 평가와 시선에 에너지를 많이 소모해요',
      title: 'Be Yourself! 소수 정예 그룹 워크숍',
      description: '4주 소그룹에서 타인의 시선을 내려놓고 나의 기질과 강점, 고유한 기준을 살펴보세요.',
      action: '과정 신청하기',
      href: 'https://docs.google.com/forms/#be-yourself'
    },
    {
      question: '일이나 관계에서 선택이 어려워요',
      title: '개인 맞춤형 자기이해 & 코칭',
      description: '1:1 코칭에서 고민 중인 선택 하나를 두고 나에게 중요한 기준을 함께 정리합니다.',
      action: '코칭 문의하기',
      href: 'https://docs.google.com/forms/#one-to-one'
    }
  ],
  group: [
    {
      question: '나의 기질과 강점을 이해하고 싶어요',
      title: 'Be Yourself! 소수 정예 그룹 워크숍',
      description: '4주 소그룹에서 기질과 강점부터 반복되는 반응까지 한 가지씩 살펴보세요.',
      action: '과정 신청하기',
      href: 'https://docs.google.com/forms/#be-yourself'
    },
    {
      question: '관계에서 반복되는 감정을 이해하고 싶어요',
      title: '감정 연금술 — 관계를 회복하는 4주 프로그램',
      description: '감정 연금술에서 몸의 감각을 알아차리고, 관계에서 감정을 다루는 방법과 자기돌봄 루틴을 연습합니다.',
      action: '감정 연금술 신청하기',
      href: 'https://docs.google.com/forms/#emotion-alchemy'
    }
  ],
  leader: [
    {
      question: '팀의 소통과 협력을 돕고 싶어요',
      title: '기업 · 기관 리더십 & 웰니스',
      description: '업무 중 감정이 올라오는 장면에서 숨을 고르고 필요한 말을 전하는 연습을 합니다.',
      action: '기업 교육 문의하기',
      href: 'https://docs.google.com/forms/#organization'
    },
    {
      question: '리더의 의사결정과 대화 역량을 키우고 싶어요',
      title: '리더의 셀프 리더십',
      description: '리더가 판단 기준을 돌아보고, 어려운 결정을 전달하는 대화를 준비합니다.',
      action: '리더 교육 문의하기',
      href: 'https://docs.google.com/forms/#organization'
    },
    {
      question: '교사·교육기관을 위한 연수를 찾고 있어요',
      title: '기질을 이해하는 관계',
      description: '기질의 차이를 이해하고 교실과 동료 관계에서 적용할 소통 방식을 연습합니다.',
      action: '기관 교육 문의하기',
      href: 'https://docs.google.com/forms/#organization'
    }
  ]
};

const finderOptions = document.querySelector('#finder-options');
const finderRecommendation = document.querySelector('#finder-recommendation');

function showFinderRecommendation(item) {
  if (!finderRecommendation) return;
  finderRecommendation.querySelector('h3').textContent = item.title;
  finderRecommendation.querySelector('p').textContent = item.description;
  const link = finderRecommendation.querySelector('a');
  link.textContent = item.action;
  link.href = item.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  finderRecommendation.hidden = false;
}

function renderFinderQuestions(category) {
  if (!finderOptions || !finderQuestions[category]) return;
  finderOptions.querySelectorAll('label').forEach((label) => label.remove());
  if (finderRecommendation) finderRecommendation.hidden = true;
  finderQuestions[category].forEach((item) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const text = document.createElement('span');
    input.type = 'radio';
    input.name = 'program-goal';
    input.value = item.question;
    input.addEventListener('change', () => showFinderRecommendation(item));
    text.textContent = item.question;
    label.append(input, text);
    finderOptions.append(label);
  });
}

document.querySelectorAll('[data-finder-category]').forEach((button) => button.addEventListener('click', () => {
  const category = button.dataset.finderCategory;
  document.querySelectorAll('[data-finder-category]').forEach((item) => {
    const active = item === button;
    item.setAttribute('aria-selected', String(active));
    item.setAttribute('aria-pressed', String(active));
  });
  renderFinderQuestions(category);
}));

if (finderOptions) renderFinderQuestions('personal');

const programNames = {
  'be-yourself': 'Be Yourself! 소수 정예 그룹 워크숍',
  'emotion-alchemy': '감정 연금술',
  'one-to-one': '개인 맞춤형 자기이해 & 코칭',
  team: '기업·기관 리더십 & 웰니스'
};

document.querySelectorAll('.program-apply').forEach((link) => link.addEventListener('click', () => {
  const select = document.querySelector('#program-select');
  select.value = programNames[link.dataset.program] || '';
}));

document.querySelector('#application-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `[BYI 신청·문의] ${data.get('program')} / ${data.get('name')}`;
  const body = [`관심 프로그램: ${data.get('program')}`, `이름: ${data.get('name')}`, `이메일: ${data.get('email')}`, `희망 상담일: ${data.get('date') || '-'}`, `연락처: ${data.get('phone') || '-'}`, '', '문의 내용:', data.get('note') || '-'].join('\n');
  document.querySelector('#form-status').textContent = '이메일 앱을 여는 중입니다. 열리지 않으면 하단 이메일 주소로 보내주세요.';
  window.location.href = `mailto:beyourself82828585@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelectorAll('[data-model]').forEach((button) => button.addEventListener('click', () => {
  const model = button.dataset.model;
  document.querySelectorAll('[data-model]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  const core = document.querySelector('#model-core');
  const disciplines = document.querySelector('#model-disciplines');
  if (core) core.hidden = model !== 'core';
  if (disciplines) disciplines.hidden = model !== 'disciplines';
}));

document.querySelectorAll('[data-insight-filter]').forEach((button) => button.addEventListener('click', () => {
  const filter = button.dataset.insightFilter;
  document.querySelectorAll('[data-insight-filter]').forEach((item) => {
    item.setAttribute('aria-pressed', String(item === button));
  });
  document.querySelectorAll('[data-insight-category]').forEach((item) => {
    item.hidden = filter !== 'all' && item.dataset.insightCategory !== filter;
  });
  const insightGrid = document.querySelector('.insight-grid');
  if (insightGrid) {
    insightGrid.hidden = !Array.from(insightGrid.children).some((item) => !item.hidden);
  }
}));
