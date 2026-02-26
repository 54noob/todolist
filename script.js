(function(){
  const STORAGE_KEY = 'todos_v1';
  const input = document.getElementById('todo-input');
  const addBtn = document.getElementById('add-btn');
  const listEl = document.getElementById('todo-list');

  let todos = [];

  function save(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function load(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      todos = raw ? JSON.parse(raw) : [];
    }catch(e){ todos = []; }
  }

  function uid(){
    return Date.now().toString(36) + Math.random().toString(36).slice(2,6);
  }

  function render(){
    listEl.innerHTML = '';
    todos.forEach(t => {
      const li = document.createElement('li');
      li.className = 'todo-item';
      li.dataset.id = t.id;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!t.completed;
      cb.addEventListener('change', () => {
        t.completed = cb.checked;
        save();
        render();
      });

      const span = document.createElement('span');
      span.className = 'todo-text' + (t.completed ? ' completed' : '');
      span.textContent = t.text;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.textContent = '删除';
      del.addEventListener('click', () => {
        todos = todos.filter(x => x.id !== t.id);
        save();
        render();
      });

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(del);
      listEl.appendChild(li);
    });
  }

  function addTodo(text){
    text = text && text.trim();
    if(!text) return;
    todos.unshift({ id: uid(), text, completed: false });
    save();
    render();
    input.value = '';
    input.focus();
  }

  addBtn.addEventListener('click', () => addTodo(input.value));
  input.addEventListener('keydown', (e) => { if(e.key === 'Enter') addTodo(input.value); });

  load();
  render();
})();
