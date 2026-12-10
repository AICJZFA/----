const form = document.querySelector('#guestbook-form');
const nameInput = document.querySelector('#name');
const messageInput = document.querySelector('#message');
const emailInput = document.querySelector('#email');
const notice = document.querySelector('#notice');
const list = document.querySelector('#list');
const empty = document.querySelector('#empty');
const count = document.querySelector('#count');
let items = [];

function clearNotice() {
  notice.textContent = '';
}

function showList() {
  list.innerHTML = '';
  for (let i = 0; i < items.length; i++) {
    const li = document.createElement('li');
    const item = items[i];
    li.textContent = `${item.name} | ${item.email} : ${item.message}`;
    const removeButton = document.createElement('button');
    removeButton.textContent = '삭제';

    // 클로저(closure) : 이 클릭 함수가 외부의 i 변수를 기억함
    removeButton.addEventListener('click', function () {
      items.splice(i, 1);
      showList();
    });
    li.append(removeButton);
    list.append(li);
  }
  count.textContent = `${items.length}개`;
  if (items.length === 0) {
    empty.textContent = '아직 남긴 글이 없습니다.';
  } else {
    empty.textContent = '';
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  const email = emailInput.value.trim();

  if (name === '') {
    notice.textContent = '이름을 입력하세요.';
    nameInput.focus();
    return;
  }
  // 이메일 빈값 검사
  if (email === '') {
    notice.textContent = '이메일을 입력하세요.';
    emailInput.focus();
    return;
  }
  // 이메일 형식 검사
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    notice.textContent = '이메일 형식이 올바르지 않습니다.';
    emailInput.focus();
    return;
  }
  if (message === '') {
    notice.textContent = '메시지를 입력하세요.';
    messageInput.focus();
    return;
  }

  clearNotice();
  items.push({
    name: name,
    email: email,
    message: message
  });
  showList();
  form.reset();
  nameInput.focus();
});

nameInput.addEventListener('input', clearNotice);
messageInput.addEventListener('input', clearNotice);
emailInput.addEventListener('input', clearNotice);

showList();
