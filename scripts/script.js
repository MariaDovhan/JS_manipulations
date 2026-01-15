// 1
function swapText() {
    let nav_text = document.getElementById("nav-block");
    let section_5 = document.getElementById("for-text-change");

    let temp = nav_text.innerText;
    nav_text.innerText = section_5.innerText;
    section_5.innerText = temp;
}

document.addEventListener("DOMContentLoaded", swapText);

// 2
function calcCircleArea(radius) {
    let area = Math.pow(radius, 2) * Math.PI;
    let areaParagraph = document.getElementById('added-paragraph');

    if (areaParagraph != null) {
        areaParagraph.parentNode.removeChild(areaParagraph);
    }
    
    areaParagraph = document.createElement('p');
    areaParagraph.innerText = `Area of circle with radius ${radius} = ${area.toFixed(4)}`;
    areaParagraph.style.cssText = "margin: 10px;";
    areaParagraph.className = "section-paragraph";
    areaParagraph.id = "added-paragraph";
    document.getElementById('grid-section-4').appendChild(areaParagraph);
}

// 3
document.addEventListener('DOMContentLoaded', () => {
    let savedMin = getCookieValue('minDigit');
    let inputForm = document.getElementById('number-input-form');

    if (savedMin != null) {
        inputForm.style.display = 'none';
        showSaveDropCookieDialog(savedMin);
    }
    else {
        inputForm.style.display = 'flex';

    }
});

function showSavedCookieDialog() {
    let naturalNumber = document.getElementById('natural-number-input').value;

    if (!/^\d+$/.test(naturalNumber)) {
        alert('Your input is not a natural number');
        document.getElementById('natural-number-input').value = '';
        return;
    }
    document.getElementById('natural-number-input').value = '';
    
    let minDigit = naturalNumber[0];
    for (let digit of naturalNumber) {
        if (digit < minDigit) {
            minDigit = digit;
        }
    }

    document.cookie = `minDigit=${minDigit}; max-age=3600; path=/`;

    const cookieDialog = document.createElement('dialog');
    const dialogText = document.createElement('p');
    const dialogOkButton = document.createElement('button');

    dialogText.innerText = `The smallest value in ${naturalNumber} is ${minDigit}`;
    dialogOkButton.innerText = 'Ok';
    cookieDialog.append(dialogText, dialogOkButton);
    document.body.appendChild(cookieDialog);
    cookieDialog.showModal();

    dialogOkButton.addEventListener('click', () => {
        cookieDialog.close();
        cookieDialog.remove();
    });
}

function getCookieValue(cookieName) {
    let cookies = document.cookie.split(';');
    for (let c of cookies) {
        let [key, value] = c.split('=');
        if (key == cookieName) 
            return value;
    }
    return null;
}

function showSaveDropCookieDialog(savedMin) {
    const cookieDialog = document.createElement('dialog');
    const dialogText = document.createElement('p');
    const dialogSaveButton = document.createElement('button');
    const dialogDropButton = document.createElement('button');

    dialogText.innerText = `The smallest digit saved in cookies is ${savedMin}`;
    dialogSaveButton.innerText = 'Save cookies';
    dialogDropButton.innerText = 'Drop cookies';
    
    cookieDialog.append(dialogText, dialogSaveButton, dialogDropButton);
    document.body.appendChild(cookieDialog);
    cookieDialog.showModal();

    dialogSaveButton.addEventListener('click', () => {
        cookieDialog.close();
        cookieDialog.remove();
        showReloadSavedCookieDialog();
    });

    dialogDropButton.addEventListener('click', () => {
        document.cookie = 'minDigit=; max-age=0; path=/';
        location.reload();
    });
}

function showReloadSavedCookieDialog() {
    const cookieDialog = document.createElement('dialog');
    const dialogText = document.createElement('p');
    const dialogOkButton = document.createElement('button');

    dialogText.innerText = 'Cookies are saved, reload the page';
    dialogOkButton.innerText = 'Ok';
    cookieDialog.append(dialogText, dialogOkButton);
    document.body.appendChild(cookieDialog);
    cookieDialog.showModal();

    dialogOkButton.addEventListener('click', () => {
        cookieDialog.close();
        cookieDialog.remove();
    });
}

// 4
document.addEventListener('DOMContentLoaded', () => {
    const colorSelect = document.getElementById('color-select');
    const block = document.getElementById('grid-section-5');

    const savedColor = localStorage.getItem('chosenColor');

    if (savedColor) {
        block.style.color = savedColor;
        colorSelect.value = savedColor;
    }

    colorSelect.addEventListener('change', (e) => {
        block.style.color = e.target.value;
        localStorage.setItem('chosenColor', e.target.value);
    })
})

// 5
window.addEventListener('load', () => {
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('tableData-'))
            localStorage.removeItem(key);
    });
});

document.querySelectorAll('#nav-block, #grid-layout section, #grid-layout aside, #copyright-block').forEach(block => {
    const image = block.querySelector('.picture-container');
    if (!image) return;
    image.addEventListener('mouseleave', () => createTableForm(block));
})

function createTableForm(block) {
    if (block.querySelector('#table-form') || block.querySelector('#table-view')) return;

    const tableForm = document.createElement('form');
    tableForm.id = 'table-form';
    tableForm.innerHTML = `
        <input type='number' min='1' placeholder='Кількість клітинок' required>
        <button type='submit'>Створити таблицю</button>`;

    block.appendChild(tableForm);

    tableForm.addEventListener('submit', (e) => createTable(e, block, tableForm));
}

function createTable(e, block, tableForm) {
    e.preventDefault();

    const cellsAmount = Number(e.target.querySelector('input').value);
    if (!cellsAmount) return;

    const table = document.createElement('table');
    table.id = 'table-view';
    const rows = cellsAmount % 2 === 0 ? 2 : 1;
    const cols = Math.ceil(cellsAmount / rows);

    let ii = 0;
    const inputs = [];

    for (let r = 0; r < rows; r++) {
        const tr = document.createElement('tr');
        for (let c = 0; c < cols && ii < cellsAmount; c++) {
            const td = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'text';
            td.appendChild(input);
            tr.appendChild(td);
            inputs.push(input);
            ii++;
        }
        table.appendChild(tr);
    }

    const saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.id = 'save-table-button'
    saveButton.textContent = 'Зберегти таблицю';

    tableForm.remove();
    block.append(table, saveButton);

    saveButton.addEventListener('click', () => {
        const values = [];
        for (const input of inputs) {
            values.push(input.value);
        }
        
        localStorage.setItem(`tableData-${block.id}`, JSON.stringify(values));

        let jj = 0;
        table.querySelectorAll('td').forEach(td => {
            td.textContent = values[jj++];
        });

        saveButton.remove();
    });
}