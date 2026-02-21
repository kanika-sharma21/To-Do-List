(function () {
    const STORAGE_KEY = 'todos_v1';
    const THEME_KEY = 'todos_theme_v1';
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('new-task-input');
    const taskDateInput = document.getElementById('new-task-date');
    const todoList = document.getElementById('todo-list');
    const themeSelect = document.getElementById('theme-select');

    const todayIso = new Date().toISOString().slice(0, 10);
    if (taskDateInput) taskDateInput.value = todayIso;

    let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').map(t => ({
        text: t.text || '',
        done: !!t.done,
        date: t.date || todayIso
    }));

    // Theme handling
    function applyTheme(name) {
        if (!name) name = 'light';
        document.documentElement.setAttribute('data-theme', name);
        if (themeSelect) themeSelect.value = name;
    }

    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            const t = e.target.value;
            applyTheme(t);
            localStorage.setItem(THEME_KEY, t);
        });
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }

    function render() {
        todoList.innerHTML = '';
        if (todos.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'empty';
            empty.textContent = 'No tasks — add one above.';
            todoList.appendChild(empty);
            return;
        }

        // Group todos by date
        const grouped = todos.reduce((acc, t) => {
            acc[t.date] = acc[t.date] || [];
            acc[t.date].push(t);
            return acc;
        }, {});

        const dates = Object.keys(grouped).sort();
        dates.forEach(dateKey => {
            const container = document.createElement('li');
            container.className = 'date-block';

            const header = document.createElement('div');
            header.className = 'date-header';
            const d = new Date(dateKey + 'T00:00:00');
            header.textContent = d.toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

            const innerUl = document.createElement('ul');
            innerUl.className = 'date-tasks';

            grouped[dateKey].forEach(task => {
                const li = document.createElement('li');
                li.className = 'todo-item';

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = !!task.done;
                checkbox.addEventListener('change', () => {
                    task.done = checkbox.checked;
                    save();
                    render();
                });

                const text = document.createElement('span');
                text.className = 'task-text';
                if (task.done) text.classList.add('done');
                text.textContent = task.text;
                text.addEventListener('dblclick', () => {
                    const edited = prompt('Edit task', task.text);
                    if (edited !== null) task.text = edited.trim();
                    const newDate = prompt('Edit date (YYYY-MM-DD)', task.date);
                    if (newDate !== null && newDate.trim() !== '') task.date = newDate.trim();
                    save();
                    render();
                });

                const del = document.createElement('button');
                del.className = 'delete-btn';
                del.textContent = 'Delete';
                del.addEventListener('click', () => {
                    const idx = todos.indexOf(task);
                    if (idx > -1) todos.splice(idx, 1);
                    save();
                    render();
                });

                li.appendChild(checkbox);
                li.appendChild(text);
                li.appendChild(del);
                innerUl.appendChild(li);
            });

            container.appendChild(header);
            container.appendChild(innerUl);
            todoList.appendChild(container);
        });
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = taskInput.value.trim();
        if (!value) return;
        const date = (taskDateInput && taskDateInput.value) ? taskDateInput.value : todayIso;
        todos.push({ text: value, done: false, date });
        save();
        taskInput.value = '';
        if (taskDateInput) taskDateInput.value = todayIso;
        taskInput.focus();
        render();
    });

    // initial render
    render();

    // Load a webfont (preconnect + stylesheet) only when the H1 heading contains "todo".
    function loadHeadingFontIfTodo() {
        const heading = document.querySelector('.heading');
        if (!heading) return;
        const text = (heading.textContent || '').trim();
        if (!/todo/i.test(text)) return;

        // add preconnect for fonts.gstatic.com
        if (!document.querySelector('link[data-heading-font="preconnect"]')) {
            const p = document.createElement('link');
            p.rel = 'preconnect';
            p.href = 'https://fonts.gstatic.com';
            p.crossOrigin = '';
            p.setAttribute('data-heading-font', 'preconnect');
            document.head.appendChild(p);
        }

        // add stylesheet for Inter (only when heading present)
        if (!document.querySelector('link[data-heading-font="stylesheet"]')) {
            const s = document.createElement('link');
            s.rel = 'stylesheet';
            s.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap';
            s.setAttribute('data-heading-font', 'stylesheet');
            document.head.appendChild(s);
        }

        // Do not set inline font here so stylesheet font can take precedence
    }

    loadHeadingFontIfTodo();
})();