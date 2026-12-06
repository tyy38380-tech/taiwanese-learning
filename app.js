'use strict';

const main = document.querySelector('#main');
const stats = document.querySelector('#stats');
const audioStatus = document.querySelector('#audio-status');
const storageStatus = document.querySelector('#storage-status');
const key = 'gau-kong-taigi.animals.v1';
const audio = new Audio();
const titles = {listen: '聽音選圖', picture: '看圖猜台語', review: '錯題複習'};
const byId = new Map(animals.map(animal => [animal.id, animal]));
const flipped = new Set();
let currentMode = 'cards';
let round;
let playback = 0;
let memory = {seen: [], missed: [], total: 0, correct: 0};

try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved) {
    for (const field of ['seen', 'missed']) {
      if (Array.isArray(saved[field])) memory[field] = [...new Set(saved[field].filter(id => byId.has(id)))];
    }
    if (Number.isSafeInteger(saved.total) && saved.total >= 0) memory.total = saved.total;
    if (Number.isSafeInteger(saved.correct) && saved.correct >= 0 && saved.correct <= memory.total) memory.correct = saved.correct;
  }
} catch {
  storageStatus.textContent = '目前無法讀取本機學習紀錄。';
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(memory));
    storageStatus.textContent = '';
  } catch {
    storageStatus.textContent = '目前無法儲存進度，關閉頁面後，本次進度可能消失。';
  }
  showStats();
}

function showStats() {
  const accuracy = memory.total ? Math.round(memory.correct / memory.total * 100) + '%' : '—';
  stats.innerHTML = '<span>已翻閱 <strong>' + memory.seen.length + ' / ' + animals.length +
    '</strong></span><span>累計正確率 <strong>' + accuracy +
    '</strong></span><span>待複習 <strong>' + memory.missed.length + ' 題</strong></span>';
}

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index--) {
    const pick = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[pick]] = [copy[pick], copy[index]];
  }
  return copy;
}

function stopAudio() {
  playback++;
  audio.pause();
  audioStatus.textContent = '';
}

async function play(id, activeRound) {
  const request = ++playback;
  audioStatus.textContent = '';
  try {
    audio.src = './audio/' + id + '.mp3';
    await audio.play();
    if (request === playback && activeRound && round === activeRound && !round.heard) {
      round.heard = true;
      main.querySelectorAll('[data-answer]').forEach(button => { button.disabled = false; });
    }
  } catch {
    if (request === playback) audioStatus.textContent = '錄音暫時無法播放，請再按一次。';
  }
}

function art(animal) {
  return '<span class="art" role="img" aria-label="' + animal.word + '">' + animal.icon + '</span>';
}

function showCards() {
  main.innerHTML = '<h2 tabindex="-1">動物圖卡</h2><p>點一下翻卡看台語，再聽錄音跟讀。</p><div class="grid">' +
    animals.map(animal => {
      const back = flipped.has(animal.id);
      return '<article class="card"><button class="flip" data-flip="' + animal.id +
        '" aria-pressed="' + back + '">' + (back
          ? '<span class="word">' + animal.word + '</span><span class="roman" lang="nan-Latn">' + animal.roman + '</span><span class="sr">翻回圖片</span>'
          : art(animal) + '<span class="sr">翻看台語</span>') + '</button><button class="play" data-play="' + animal.id +
        '" aria-label="播放' + animal.word + '的台語發音">播放台語</button>' +
        (back ? '<a href="' + animal.source + '">辭典詞條</a>' : '') + '</article>';
    }).join('') + '</div>';
}

function start(mode) {
  stopAudio();
  currentMode = mode;
  document.querySelectorAll('nav button').forEach(button => {
    if (button.dataset.mode === mode) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (mode === 'cards') showCards();
  else {
    round = {items: shuffle(mode === 'review' ? memory.missed.map(id => byId.get(id)) : animals), index: 0, score: 0};
    showQuestion();
  }
  main.querySelector('h2').focus();
}

function showQuestion() {
  const {items, index, score} = round;
  const heading = '<h2 tabindex="-1">' + titles[currentMode] + '</h2>';
  if (index >= items.length) {
    main.innerHTML = '<section class="panel">' + heading +
      (items.length ? '<p>答對 <strong>' + score + ' / ' + items.length + '</strong> 題。</p>' : '<p>目前沒有待複習的錯題。</p>') +
      '<div class="actions">' + (items.length ? '<button class="primary" data-start="' + currentMode + '">再練一次</button>' : '') +
      '<button data-start="' + (currentMode === 'review' ? 'picture' : 'review') + '">' +
      (currentMode === 'review' ? '看圖猜台語' : '查看錯題') + '</button></div></section>';
    return;
  }

  const target = items[index];
  const listening = currentMode === 'listen';
  const options = shuffle([target, ...shuffle(animals.filter(animal => animal !== target)).slice(0, 3)]);
  round.answered = false;
  round.heard = false;
  main.innerHTML = '<section class="panel">' + heading +
    '<p>第 ' + (index + 1) + ' / ' + items.length + ' 題</p><progress aria-label="測驗進度" max="' + items.length + '" value="' + index + '"></progress>' +
    '<div class="prompt">' + (listening
      ? '<button class="primary" data-listen>播放題目</button>'
      : art(target)) + '</div><p>' + (listening ? '聽完錄音，選出對應的動物。' : '這隻動物的台語怎麼說？') +
    '</p><div class="answers">' + options.map(animal =>
      '<button data-answer="' + animal.id + '"' + (listening ? ' disabled' : '') + '>' +
      (listening ? art(animal) : '<strong>' + animal.word + '</strong><span lang="nan-Latn">' + animal.roman + '</span>') +
      '</button>').join('') + '</div><p id="feedback" role="status"></p>' +
    '<div class="actions" id="question-actions" hidden><button class="primary" data-next>' +
    (index + 1 === items.length ? '看結果' : '下一題') + '</button></div></section>';
  main.querySelector('#question-actions').style.display = 'none';
}

function answer(id) {
  if (round.answered || (currentMode === 'listen' && !round.heard)) return;
  round.answered = true;
  const target = round.items[round.index];
  const correct = id === target.id;
  memory.total++;
  if (correct) {
    memory.correct++;
    round.score++;
    if (currentMode === 'review') memory.missed = memory.missed.filter(item => item !== id);
  } else if (!memory.missed.includes(target.id)) memory.missed.push(target.id);
  save();
  main.querySelectorAll('[data-answer]').forEach(button => {
    button.disabled = true;
    if (button.dataset.answer === target.id) button.classList.add('right');
    else if (button.dataset.answer === id) button.classList.add('wrong');
  });
  main.querySelector('progress').value = round.index + 1;
  main.querySelector('#feedback').textContent =
    (correct ? '答對了！' : '正確答案是 ') + target.word + ' · ' + target.roman;
  const actions = main.querySelector('#question-actions');
  actions.hidden = false;
  actions.style.display = '';
  actions.insertAdjacentHTML('afterbegin', '<button data-play="' + target.id + '">聽正確發音</button>');
  actions.querySelector('[data-next]').focus();
}

document.querySelector('nav').addEventListener('click', event => {
  const button = event.target.closest('[data-mode]');
  if (button) start(button.dataset.mode);
});
main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {flip, play: recording, start: mode, answer: choice} = button.dataset;
  if (flip) {
    if (flipped.has(flip)) flipped.delete(flip);
    else {
      flipped.add(flip);
      if (!memory.seen.includes(flip)) { memory.seen.push(flip); save(); }
    }
    showCards();
    main.querySelector('[data-flip="' + flip + '"]').focus({preventScroll: true});
  } else if (recording) play(recording);
  else if (mode) start(mode);
  else if (choice) answer(choice);
  else if ('listen' in button.dataset) play(round.items[round.index].id, round);
  else if ('next' in button.dataset) {
    stopAudio();
    round.index++;
    showQuestion();
    (main.querySelector('[data-listen]') || main.querySelector('h2')).focus();
  }
});

showStats();
showCards();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn(error)));
}
