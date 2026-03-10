const crosswordData = {
    across: {
        5: { word: "PARASIMPATIS", clue: "Saraf yang bekerja pada kondisi 'Rest and Digest'.", row: 5, col: 7 },
        6: { word: "ADRENALIN", clue: "Hormon yang dilepaskan untuk memicu respons cepat.", row: 7, col: 8 },
        8: { word: "OTOTPOLOS", clue: "Salah satu efektor yang dipersarafi oleh sistem saraf otonom.", row: 8, col: 0 },
        10: { word: "JANTUNG", clue: "Organ yang detaknya melambat karena saraf parasimpatis.", row: 17, col: 8 }
    },
    down: {
        1: { word: "GANGLION", clue: "Kumpulan badan sel saraf di luar sistem saraf pusat.", row: 0, col: 12 },
        2: { word: "DILATASI", clue: "Pelebaran bronkus saat sistem saraf simpatis aktif.", row: 2, col: 8 },
        3: { word: "OTONOM", clue: "Sistem saraf yang bekerja secara tidak sadar.", row: 4, col: 16 },
        4: { word: "KONTRAKSI", clue: "Respons pupil mata (mengecil) saat santai.", row: 5, col: 3 },
        7: { word: "ASETILKOLIN", clue: "Neurotransmiter utama pada sistem saraf parasimpatis.", row: 7, col: 13 },
        9: { word: "SIMPATIS", clue: "Saraf yang memicu respons 'Fight or Flight'.", row: 12, col: 11 }
    }
};

const gridSize = 21;
const gridContainer = document.getElementById('grid-container');
const acrossCluesList = document.getElementById('across-clues');
const downCluesList = document.getElementById('down-clues');
const currentClueEl = document.getElementById('current-clue');
const resultEl = document.getElementById('crossword-result');

let selectedCell = null;
let currentDirection = 'across';

function init() {
    renderGrid();
    renderClues();
    setupEventListeners();
}

function renderGrid() {
    const grid = document.createElement('div');
    grid.className = 'crossword-grid';
    grid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    
    // Initialize empty grid cells
    const cells = Array.from({ length: gridSize * gridSize }, (_, i) => {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = row;
        cell.dataset.col = col;
        return cell;
    });

    // Mark active cells and add numbers
    Object.entries(crosswordData.across).forEach(([num, data]) => {
        for (let i = 0; i < data.word.length; i++) {
            const cell = cells[data.row * gridSize + (data.col + i)];
            cell.classList.add('active');
            cell.dataset.across = num;
            if (i === 0) {
                if (!cell.querySelector('.number')) {
                    const numEl = document.createElement('span');
                    numEl.className = 'number';
                    numEl.innerText = num;
                    cell.appendChild(numEl);
                }
            }
        }
    });

    Object.entries(crosswordData.down).forEach(([num, data]) => {
        for (let i = 0; i < data.word.length; i++) {
            const cellIdx = (data.row + i) * gridSize + data.col;
            if (cellIdx >= cells.length) continue;
            const cell = cells[cellIdx];
            cell.classList.add('active');
            cell.dataset.down = num;
            if (i === 0) {
                if (!cell.querySelector('.number')) {
                    const numEl = document.createElement('span');
                    numEl.className = 'number';
                    numEl.innerText = num;
                    cell.appendChild(numEl);
                }
            }
        }
    });

    cells.forEach(cell => {
        if (cell.classList.contains('active')) {
            const input = document.createElement('input');
            input.maxLength = 1;
            input.type = 'text';
            cell.appendChild(input);
            
            input.onfocus = () => selectCell(cell);
            input.oninput = (e) => handleInput(e, cell);
            input.onkeydown = (e) => handleKeyDown(e, cell);
        }
        grid.appendChild(cell);
    });

    gridContainer.innerHTML = '';
    gridContainer.appendChild(grid);
}

function renderClues() {
    acrossCluesList.innerHTML = '';
    downCluesList.innerHTML = '';
    
    Object.entries(crosswordData.across).forEach(([num, data]) => {
        const li = document.createElement('li');
        li.className = 'cursor-pointer hover:text-teal-400 transition-colors p-1 rounded';
        li.innerHTML = `<strong>${num}.</strong> ${data.clue}`;
        li.dataset.num = num;
        li.dataset.dir = 'across';
        li.onclick = () => focusStartOfWord(num, 'across');
        acrossCluesList.appendChild(li);
    });

    Object.entries(crosswordData.down).forEach(([num, data]) => {
        const li = document.createElement('li');
        li.className = 'cursor-pointer hover:text-teal-400 transition-colors p-1 rounded';
        li.innerHTML = `<strong>${num}.</strong> ${data.clue}`;
        li.dataset.num = num;
        li.dataset.dir = 'down';
        li.onclick = () => focusStartOfWord(num, 'down');
        downCluesList.appendChild(li);
    });
}

function selectCell(cell) {
    document.querySelectorAll('.cell').forEach(c => c.classList.remove('focused', 'highlighted'));
    cell.classList.add('focused');
    selectedCell = cell;

    // Logic to smart-toggle direction
    if (cell.dataset.across && cell.dataset.down) {
        // Keep current if it's still valid for this cell
        if (currentDirection === 'across' && !cell.dataset.across) currentDirection = 'down';
        if (currentDirection === 'down' && !cell.dataset.down) currentDirection = 'across';
    } else if (cell.dataset.across) {
        currentDirection = 'across';
    } else if (cell.dataset.down) {
        currentDirection = 'down';
    }

    highlightWord(cell);
    updateCurrentClue(cell);
}

function highlightWord(cell) {
    const num = cell.dataset[currentDirection];
    if (!num) return;

    document.querySelectorAll(`.cell[data-${currentDirection}="${num}"]`).forEach(c => {
        if (c !== cell) c.classList.add('highlighted');
    });
}

function updateCurrentClue(cell) {
    const num = cell.dataset[currentDirection];
    if (num) {
        const data = crosswordData[currentDirection][num];
        currentClueEl.innerText = `(${currentDirection === 'across' ? 'Mendatar' : 'Menurun'}) ${num}. ${data.clue}`;
    }
}

function focusStartOfWord(num, dir) {
    currentDirection = dir;
    const data = crosswordData[dir][num];
    const cell = document.querySelector(`.cell[data-row="${data.row}"][data-col="${data.col}"]`);
    if (cell) cell.querySelector('input').focus();
}

function handleInput(e, cell) {
    const val = e.target.value.toUpperCase();
    e.target.value = val;
    
    if (val) {
        // Simple correct visual feedback per cell
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        const correctChar = getCorrectChar(row, col);
        
        if (val === correctChar) {
            cell.classList.add('correct');
        } else {
            cell.classList.remove('correct');
        }

        moveToNext(cell);
        checkCompletion();
    }
}

function getCorrectChar(row, col) {
    // Find matching word and letter index
    for (const dir of ['across', 'down']) {
        for (const [num, data] of Object.entries(crosswordData[dir])) {
            if (dir === 'across') {
                if (row === data.row && col >= data.col && col < data.col + data.word.length) {
                    return data.word[col - data.col];
                }
            } else {
                if (col === data.col && row >= data.row && row < data.row + data.word.length) {
                    return data.word[row - data.row];
                }
            }
        }
    }
    return null;
}

function handleKeyDown(e, cell) {
    if (e.key === 'Backspace' && !e.target.value) {
        moveToPrev(cell);
    } else if (e.key === 'ArrowRight') {
        currentDirection = 'across';
        moveToNext(cell);
    } else if (e.key === 'ArrowLeft') {
        currentDirection = 'across';
        moveToPrev(cell);
    } else if (e.key === 'ArrowDown') {
        currentDirection = 'down';
        moveToNext(cell);
    } else if (e.key === 'ArrowUp') {
        currentDirection = 'down';
        moveToPrev(cell);
    } else if (e.key === 'Enter') {
        moveToNext(cell);
    } else if (e.key === ' ') {
        // Toggle direction
        if (cell.dataset.across && cell.dataset.down) {
            currentDirection = currentDirection === 'across' ? 'down' : 'across';
            selectCell(cell);
        }
        e.preventDefault();
    }
}

function moveToNext(cell) {
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    let next;

    if (currentDirection === 'across') {
        next = document.querySelector(`.cell[data-row="${row}"][data-col="${col + 1}"] input`);
    } else {
        next = document.querySelector(`.cell[data-row="${row + 1}"][data-col="${col}"] input`);
    }

    if (next) next.focus();
}

function moveToPrev(cell) {
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    let prev;

    if (currentDirection === 'across') {
        prev = document.querySelector(`.cell[data-row="${row}"][data-col="${col - 1}"] input`);
    } else {
        prev = document.querySelector(`.cell[data-row="${row - 1}"][data-col="${col}"] input`);
    }

    if (prev) prev.focus();
}

function checkCompletion() {
    let allCorrect = true;

    // Check across
    Object.entries(crosswordData.across).forEach(([num, data]) => {
        let word = "";
        for (let i = 0; i < data.word.length; i++) {
            const input = document.querySelector(`.cell[data-row="${data.row}"][data-col="${data.col + i}"] input`);
            word += input.value.toUpperCase();
        }
        if (word !== data.word) allCorrect = false;
    });

    // Check down
    Object.entries(crosswordData.down).forEach(([num, data]) => {
        let word = "";
        for (let i = 0; i < data.word.length; i++) {
            const input = document.querySelector(`.cell[data-row="${data.row + i}"][data-col="${data.col}"] input`);
            word += input.value.toUpperCase();
        }
        if (word !== data.word) allCorrect = false;
    });

    if (allCorrect) {
        resultEl.classList.remove('hidden');
    }
}

function setupEventListeners() {
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.cell') && !e.target.closest('li')) {
            document.querySelectorAll('.cell').forEach(c => c.classList.remove('focused', 'highlighted'));
            currentClueEl.innerText = 'Pilih kotak untuk mulai mengisi';
        }
    });

    // Add support for clicking on clue to focus
    document.querySelectorAll('#across-clues li, #down-clues li').forEach(li => {
        li.onclick = (e) => {
            const num = li.dataset.num;
            const dir = li.dataset.dir;
            focusStartOfWord(num, dir);
        };
    });
}

init();
