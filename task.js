const rotators = document.querySelectorAll('.rotator');

rotators.forEach((rotator) => {
  const cases = Array.from(rotator.querySelectorAll('.rotator__case'));

  if (cases.length === 0) {
    return;
  }

  let activeIndex = cases.findIndex((item) => item.classList.contains('rotator__case_active'));

  if (activeIndex === -1) {
    activeIndex = 0;
    cases[activeIndex].classList.add('rotator__case_active');
  }

  const changeCase = () => {
    const activeCase = cases[activeIndex];
    activeCase.classList.remove('rotator__case_active');

    activeIndex = (activeIndex + 1) % cases.length;

    const nextCase = cases[activeIndex];
    nextCase.classList.add('rotator__case_active');

    if (nextCase.dataset.color) {
      nextCase.style.color = nextCase.dataset.color;
    }

    const speed = Number(nextCase.dataset.speed) || 1000;
    setTimeout(changeCase, speed);
  };

  const firstCase = cases[activeIndex];

  if (firstCase.dataset.color) {
    firstCase.style.color = firstCase.dataset.color;
  }

  const speed = Number(firstCase.dataset.speed) || 1000;
  setTimeout(changeCase, speed);
});
