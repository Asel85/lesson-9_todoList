const form = document.querySelector('#addForm');
const itemsList = document.querySelector('#items');
const filter = document.querySelector('#filter');

//console.log(form);
form.addEventListener('submit', addItem);

function addItem(e) {
  e.preventDefault();
  // console.log('Fired!');

  let newItemInput = document.querySelector('#newItemText');
  let newItemText = newItemInput.value;

  //console.log(newItemText);
  let newElement = document.createElement('li');
  newElement.className = 'list-group-item';

  let newTextNode = document.createTextNode(newItemText);
  newElement.appendChild(newTextNode);
  //console.log(newElement);

  let deleteBtn = document.createElement('button');
  deleteBtn.appendChild(document.createTextNode('Удалить'));
  deleteBtn.className = 'btn btn-light btn-sm float-right';
  deleteBtn.dataset.action = 'delete';
  //console.log(deleteBtn);

  newElement.appendChild(deleteBtn);

  itemsList.prepend(newElement);
  newItemInput.value = '';
}

itemsList.addEventListener('click', removeItem);

function removeItem(e) {
  //console.log('fired');
  if (e.target.hasAttribute('data-action') && e.target.getAttribute('data-action') === 'delete') {
    e.target.parentNode.remove();
  }
}

filter.addEventListener('keyup', filterItems);

function filterItems(e) {
  let searchedText = e.target.value.toLowerCase();
  //console.log(searchedText);

  let items = itemsList.querySelectorAll('li');
  items.forEach((item) => {
    // console.log(item);
    let itemText = item.firstChild.textContent.toLowerCase();

    if (itemText.indexOf(searchedText) != -1) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}
