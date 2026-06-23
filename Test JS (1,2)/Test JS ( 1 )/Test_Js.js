
let pairs = [];
const pairInput = document.getElementById('pairInput');
const addBtn = document.getElementById('addBtn');
const pairList = document.getElementById('pairlist');
const sortNameBtn = document.getElementById('sortNameBtn');
const sortValueBtn = document.getElementById('sortValueBtn');
const deleteBtn = document.getElementById('deleteBtn');

function renderList() {
    pairList.innerHTML = '';
    pairs.forEach((pair, index) => {
        const option = document.createElement('option');
        option.value = index.toString();
        option.textContent = `${pair.name}=${pair.value}`;
        pairList.appendChild(option);
    });
}

addBtn.addEventListener('click', () => {
    const valueRaw = pairInput.value.trim();
    const regex = /^([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)$/;
    const match = valueRaw.match(regex);
    
    if (match) {
        const name = match[1];
        const value = match[2];
        
        pairs.push({ name, value });
        pairInput.value = '';
        renderList();
    } else {
        alert('Помилка: Невірний формат! Використовуйте формат Name=Value (тільки цифри та літери).');
    }
});

sortNameBtn.addEventListener('click', () => {
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
});

sortValueBtn.addEventListener('click', () => {
    pairs.sort((a, b) => a.value.localeCompare(b.value));
    renderList();
});

deleteBtn.addEventListener('click', () => {
    const selectedOptions = Array.from(pairList.selectedOptions)
        .map(option => parseInt(option.value))
        .sort((a, b) => b - a);
    
    if (selectedOptions.length === 0) {
        alert('Будь ласка, виберіть елементи для видалення зі списку.');
        return;
    }
    
    selectedOptions.forEach(index => {
        pairs.splice(index, 1);
    });
    
    renderList();
});

pairInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});
