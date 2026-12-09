function add(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function addLink(parent, title, url) {
  if (url) add(parent, 'a', title).href = url;
}

function showPerson(container, person) {
  if (person.photo) {
    const photo = add(container, 'img', '');
    photo.src = person.photo;
    photo.alt = person.name;
    photo.className = 'portrait';
  }
  add(container, 'p', person.name || 'Сведения будут добавлены после уточнения программы.');
  if (person.email) addLink(add(container, 'p', ''), person.email, 'mailto:' + person.email);
  addLink(container, 'Страница сотрудника', person.url);
}

function showProfile() {
  const student = document.querySelector('#student-data');
  showPerson(student, profile.student);
  if (profile.student.work1) addLink(add(student, 'p', ''), 'Контрольная работа 1', profile.student.work1);
  addLink(add(student, 'p', ''), 'Контрольная работа 2 · Гид по Гран-при', profile.student.work2);
  const program = document.querySelector('#program-data');
  add(program, 'h3', profile.program.title);
  add(program, 'p', profile.program.description || 'Информация о программе уточняется.');
  addLink(program, 'Сайт программы', profile.program.url);
  showPerson(document.querySelector('#director'), profile.director);
  showPerson(document.querySelector('#manager'), profile.manager);
}

showProfile();
