function addSimpleContent() {
  const container = document.getElementById('dynamic-content');
  const p = document.createElement('p');
  p.textContent = 'Новый текстовый блок';
  container.appendChild(p);
}

function addHTMLContent() {
  const container = document.getElementById('dynamic-content');


  const h2 = document.createElement('h3');
  h2.textContent = 'Заголовок блока';


  const p = document.createElement('p');
  p.textContent = 'Это подробное описание внутри HTML блока.';


  const ul = document.createElement('ul');

  const li1 = document.createElement('li');
  li1.textContent = 'Пункт 1';

  const li2 = document.createElement('li');
  li2.textContent = 'Пункт 2';

  ul.appendChild(li1);
  

  container.appendChild(h2);
  container.appendChild(p);
  container.appendChild(ul);
}

function clearContent() {
  const container = document.getElementById('dynamic-content');
  container.innerHTML = '';
}