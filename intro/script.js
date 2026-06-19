// ==========================================================================
// 유아 영어 강사 소개 페이지 인터랙션 스크립트 (script.js)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. 모바일 햄버거 메뉴 토글
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // 2. 스크롤 시 부드럽게 등장하는 애니메이션 (Intersection Observer)
  const animElements = document.querySelectorAll('.about-card, .program-card, .strength-item, .contact-card');
  
  // 모든 대상 요소에 기본 애니메이션 클래스 추가
  animElements.forEach(el => el.classList.add('fade-in-up'));

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // 15% 정도 보였을 때 실행
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // 한 번 애니메이션 되면 관찰 해제
      }
    });
  }, observerOptions);

  animElements.forEach(el => observer.observe(el));

  // 3. 스크롤 시 네비게이션 메뉴 자동 활성화
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // 네비게이션 바 높이 감안
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      // 현재 섹션 ID와 링크의 href 매칭 검사
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--color-secondary-dark)';
      } else {
        link.style.color = ''; // 기본 스타일 복원
      }
    });
  });

  // 4. 프로그램 카드 클릭 시 깜짝 미니 팁 모달 생성
  const programCards = document.querySelectorAll('.program-card');
  
  const tips = {
    'Sing & Dance': '🎵 부모님을 위한 홈 팁: 영어 노래를 부를 때 단어에 맞는 율동을 섞어주면, 아이가 문맥을 더 직관적으로 파악해요! 함께 춤춰주세요.',
    'Storytelling': '📖 부모님을 위한 홈 팁: 영어 동화책을 읽을 때는 완벽한 발음보다 과장된 표정과 목소리 톤 변화가 아이들의 집중도를 200% 올려줍니다!',
    'Play & Craft': '🎮 부모님을 위한 홈 팁: 놀이 중 자연스러운 칭찬("Great job!", "Awesome!")을 반복해 영어에 대한 자신감과 긍정적인 감정을 만들어주세요.'
  };

  programCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const programName = card.querySelector('.program-name').textContent;
      const tipText = tips[programName] || '신나는 영어 수업에서 함께 만나요!';

      // 모달 엘리먼트 생성
      const modal = document.createElement('div');
      modal.className = 'mini-modal-overlay';
      modal.innerHTML = `
        <div class="mini-modal-content">
          <div class="modal-icon">💡</div>
          <h3>${programName}</h3>
          <p>${tipText}</p>
          <button class="modal-close-btn">닫기</button>
        </div>
      `;

      // 모달 스타일 정의 (JS에서 동적 삽입)
      const style = document.createElement('style');
      style.id = 'modal-style';
      style.textContent = `
        .mini-modal-overlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0, 0, 0, 0.4);
          display: flex; justify-content: center; align-items: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease-out;
        }
        .mini-modal-content {
          background: #ffffff;
          padding: 32px;
          border-radius: 24px;
          max-width: 450px;
          width: 90%;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          animation: scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 4px solid var(--color-primary);
        }
        .modal-icon { font-size: 2.5rem; margin-bottom: 12px; }
        .mini-modal-content h3 { font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 16px; color: var(--color-text-main); }
        .mini-modal-content p { font-size: 1rem; color: var(--color-text-muted); line-height: 1.6; margin-bottom: 24px; text-align: left; }
        .modal-close-btn {
          background-color: var(--color-secondary);
          color: #ffffff;
          padding: 10px 24px;
          border-radius: 50px;
          font-weight: 700;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .modal-close-btn:hover { background-color: var(--color-secondary-dark); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { transform: scale(0.8); } to { transform: scale(1); } }
      `;

      // 기존 모달 스타일이 없으면 삽입
      if (!document.getElementById('modal-style')) {
        document.head.appendChild(style);
      }

      document.body.appendChild(modal);

      // 모달 닫기 이벤트
      const closeBtn = modal.querySelector('.modal-close-btn');
      closeBtn.addEventListener('click', () => modal.remove());
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
      });
    });
  });

});
