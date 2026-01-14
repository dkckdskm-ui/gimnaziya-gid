let currentPath = null;
let userAnswers = [];

function goToStep(step) {
  document.querySelectorAll('#app > div').forEach(el => el.classList.add('hidden'));
  document.getElementById(`step${step}`).classList.remove('hidden');
}

function selectPath(path) {
  currentPath = path;
  goToStep(3);
  if (path === 'school') {
    document.getElementById('step3-title').textContent = "Пройди короткий тест, чтобы определить подходящую сферу:";
    renderQuiz();
  } else {
    document.getElementById('step3-title').textContent = "Выбери направление в колледже:";
    renderCollegeDirections();
  }
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';
  userAnswers = [];

  quizQuestions.forEach((q, index) => {
    const questionEl = document.createElement('div');
    questionEl.className = 'bg-white p-4 rounded-lg shadow';
    questionEl.innerHTML = `<p class="font-medium mb-2">${q.question}</p>`;
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'space-y-2';

    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'w-full text-left p-3 border rounded-lg hover:bg-light transition-colors';
      btn.textContent = opt.text;
      btn.onclick = () => {
        // Снимаем выделение с других кнопок в этом вопросе
        optionsDiv.querySelectorAll('button').forEach(b => b.classList.remove('border-primary', 'bg-blue-50'));
        btn.classList.add('border-primary', 'bg-blue-50');
        userAnswers[index] = opt.sphere;
      };
      optionsDiv.appendChild(btn);
    });

    questionEl.appendChild(optionsDiv);
    container.appendChild(questionEl);
  });

  const submitBtn = document.getElementById('submit-quiz-btn');
  submitBtn.classList.remove('hidden');
  submitBtn.onclick = () => {
    if (userAnswers.length !== quizQuestions.length || userAnswers.includes(undefined)) {
      alert('Пожалуйста, ответь на все вопросы.');
      return;
    }
    const resultSphere = getMostFrequent(userAnswers);
    showInstitutions('school', resultSphere);
  };
}

function renderCollegeDirections() {
  const container = document.getElementById('college-directions');
  container.classList.remove('hidden');
  container.innerHTML = '';

  collegeDirections.forEach(dir => {
    const card = document.createElement('div');
    card.className = 'bg-white p-4 rounded-lg shadow text-center cursor-pointer hover:bg-light transition-colors';
    card.textContent = dir.name;
    card.onclick = () => showInstitutions('college', dir.key);
    container.appendChild(card);
  });
}

function getMostFrequent(arr) {
  const counts = {};
  let maxCount = 0;
  let mostFrequent = arr[0];
  for (const item of arr) {
    counts[item] = (counts[item] || 0) + 1;
    if (counts[item] > maxCount) {
      maxCount = counts[item];
      mostFrequent = item;
    }
  }
  return mostFrequent;
}

function showInstitutions(path, sphereKey) {
  const title = document.getElementById('result-title');
  const list = document.getElementById('institutions-list');

  title.textContent = `Рекомендуемые учебные заведения: ${sphereNames[sphereKey] || sphereKey}`;
  list.innerHTML = '';

  const instList = institutions[path][sphereKey] || [];
  if (instList.length === 0) {
    list.innerHTML = '<p class="text-center text-gray-600 col-span-full">Пока нет данных по этому направлению.</p>';
  } else {
    instList.forEach(inst => {
      const card = document.createElement('div');
      card.className = 'bg-white p-5 rounded-xl shadow hover:shadow-md transition-shadow';
      card.innerHTML = `
        <h3 class="font-bold text-lg mb-2">${inst.name}</h3>
        <p class="text-gray-700 text-sm mb-3">${inst.desc}</p>
        <button onclick="openModal('${inst.name}', '${inst.desc}', '${inst.link}')" class="text-primary font-medium hover:underline">Подробнее</button>
      `;
      list.appendChild(card);
    });
  }

  goToStep(4);
}

function openModal(title, desc, link) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  document.getElementById('modal-link').href = link;
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

// Закрытие модалки по клику вне окна
document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') closeModal();
});