/**
 * HTML Generator - Main Application
 * Generates HTML code based on grid patterns from documentation
 */

// ===== State Management =====
const state = {
    rows: [],
    selectedElement: null,
    selectedType: null,
    currentView: 'editor',
    currentDevice: 'xs',
    responsiveMode: false
};

// ===== Templates =====
const templates = {
    'one-column': {
        name: 'Jednokolumnowy',
        columns: [
            {
                width: { xs: '12' },
                content: [{ type: 'h4', text: 'Tytuł sekcji' }, { type: 'p', text: 'Treść akapitu' }]
            }
        ],
        classes: []
    },
    'two-column': {
        name: 'Dwukolumnowy',
        columns: [
            {
                width: { xs: '12', lg: '6' },
                content: [{ type: 'ul', text: 'Element listy 1\nElement listy 2\nElement listy 3' }]
            },
            {
                width: { xs: '12', lg: '6' },
                content: [{ type: 'ul', text: 'Element listy 4\nElement listy 5\nElement listy 6' }]
            }
        ],
        classes: []
    },
    'three-column': {
        name: 'Trzykolumnowy',
        columns: [
            {
                width: { xs: '12', sm: '6', lg: '4' },
                content: [{ type: 'p', text: 'Opis elementu 1', isTemplate: true }]
            },
            {
                width: { xs: '12', sm: '6', lg: '4' },
                content: [{ type: 'p', text: 'Opis elementu 2', isTemplate: true }]
            },
            {
                width: { xs: '12', sm: '6', lg: '4' },
                content: [{ type: 'p', text: 'Opis elementu 3', isTemplate: true }]
            }
        ],
        classes: ['grid__row-stretch']
    },
    'image-text': {
        name: 'Obrazek + tekst',
        columns: [
            {
                width: { xs: '12', sm: '6' },
                content: [{ type: 'img', src: '/userdata/public/assets/product_img/image.webp', alt: 'Obrazek', width: '463', height: '240' }],
                spacing: { mb: { xs: '3', sm: '0' } }
            },
            {
                width: { xs: '12', sm: '6' },
                content: [{ type: 'h4', text: 'Tytuł funkcji' }, { type: 'p', text: 'Opis funkcji produktu' }]
            }
        ],
        classes: ['grid__row-bg'],
        spacing: { ml: { xs: '0' }, mr: { xs: '0' } }
    },
    'feature-box': {
        name: 'Box funkcji',
        columns: [
            {
                width: { xs: '12', sm: '6' },
                content: [
                    { type: 'img', src: '/userdata/public/assets/icons/check-circle.svg', alt: 'ikonka', width: '24', height: '24', class: 'mb-xs-2' },
                    { type: 'h4', text: 'Tytuł funkcji' },
                    { type: 'p', text: 'Opis funkcji' }
                ],
                innerClass: 'grid__border'
            },
            {
                width: { xs: '12', sm: '6' },
                content: [
                    { type: 'img', src: '/userdata/public/assets/icons/check-circle.svg', alt: 'ikonka', width: '24', height: '24', class: 'mb-xs-2' },
                    { type: 'h4', text: 'Tytuł funkcji' },
                    { type: 'p', text: 'Opis funkcji' }
                ],
                innerClass: 'grid__border'
            }
        ],
        classes: ['grid__row-stretch']
    },
    'infobox': {
        name: 'Infobox',
        columns: [
            {
                width: { xs: 'grow' },
                customClass: 'primaryColor',
                innerClasses: { hasFill: false, hasBorder: true },
                spacing: { ml: { xs: '1', sm: '2' }, mr: { xs: '1', sm: '2' } },
                nestedRow: {
                    columns: [
                        {
                            width: { xs: '12', sm: 'auto' },
                            content: [{ type: 'img', src: 'https://placehold.co/24x24', alt: 'ikonka', width: '24', height: '24' }]
                        },
                        {
                            width: { xs: '12', sm: 'grow' },
                            content: [{ type: 'p', text: 'Treść infoboxa' }],
                            spacing: { pl: { sm: '0' } } // Fixed spacing for text
                        }
                    ]
                }
            }
        ],
        classes: [],
        spacing: { mb: { xs: '4' } }
    },
    'text-block': {
        name: 'Blok tekstowy',
        columns: [
            {
                width: {},
                content: [
                    { type: 'h4', text: 'Tytuł sekcji', class: 'mb-xs-1' },
                    { type: 'p', text: 'Pierwszy akapit tekstu opisowego.' },
                    { type: 'p', text: 'Drugi akapit z dodatkowymi informacjami.' }
                ]
            }
        ],
        classes: []
    },
    'full-image': {
        name: 'Obrazek pełnej szerokości',
        columns: [],
        directContent: [
            { type: 'img', src: '/userdata/public/assets/product_img/image.webp', alt: 'Obrazek produktu', width: '990', height: '660' }
        ],
        classes: []
    }
};

// ===== DOM Elements =====
const elements = {
    canvas: document.getElementById('canvas'),
    editorView: document.getElementById('editorView'),
    codeView: document.getElementById('codeView'),
    generatedCode: document.getElementById('generatedCode'),
    settingsPanel: document.getElementById('settingsPanel'),
    settingsContent: document.getElementById('settingsContent'),
    settingsTitle: document.getElementById('settingsTitle'),
    templatesPanel: document.getElementById('templatesPanel'),
    overlay: document.getElementById('overlay'),
    viewSwitchBtns: document.querySelectorAll('.view-switch__btn'),
    createRowBtn: document.getElementById('createRowBtn'),
    templatesBtn: document.getElementById('templatesBtn'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    closeTemplatesBtn: document.getElementById('closeTemplatesBtn'),
    copyCodeBtn: document.getElementById('copyCodeBtn')
};

// ===== Utility Functions =====
function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Row & Column Management =====
function createRow(template = null) {
    const row = {
        id: generateId(),
        columns: [],
        classes: ['grid__row'],
        spacing: { mb: { xs: '4' } }
    };

    if (template && templates[template]) {
        const tmpl = templates[template];
        row.classes.push(...(tmpl.classes || []));
        if (tmpl.spacing) {
            row.spacing = { ...row.spacing, ...tmpl.spacing };
        }
        if (tmpl.directContent) {
            row.directContent = JSON.parse(JSON.stringify(tmpl.directContent));
            row.directContent.forEach(c => {
                if (!c.id) c.id = generateId();
            });
        }
        tmpl.columns.forEach(colDef => {
            row.columns.push(createColumn(colDef));
        });
    } else {
        row.columns.push(createColumn());
    }

    state.rows.push(row);
    renderCanvas();
    return row;
}

function createColumn(definition = null) {
    const col = {
        id: generateId(),
        width: { xs: '12', sm: 'grow' },
        widthType: 'grow', // 'grow', 'auto', or 'fixed'
        content: [],
        spacing: {},
        innerClasses: { hasFill: false, hasBorder: false }
    };

    if (definition) {
        col.width = { ...col.width, ...definition.width };
        // Determine widthType from width values
        const smWidth = definition.width?.sm || col.width.sm;
        if (smWidth === 'grow') {
            col.widthType = 'grow';
        } else if (smWidth === 'auto') {
            col.widthType = 'auto';
        } else if (smWidth) {
            col.widthType = 'fixed';
        }
        if (definition.content) {
            col.content = JSON.parse(JSON.stringify(definition.content));
            col.content.forEach(c => {
                if (!c.id) c.id = generateId();
            });
        }
        if (definition.spacing) {
            col.spacing = definition.spacing;
        }
        // Support legacy innerClass property
        if (definition.innerClass) {
            col.innerClasses.hasFill = definition.innerClass.includes('grid__fill');
            col.innerClasses.hasBorder = definition.innerClass.includes('grid__border');
        }
        if (definition.innerClasses) {
            col.innerClasses = { ...col.innerClasses, ...definition.innerClasses };
        }
        if (definition.customClass) {
            col.customClass = definition.customClass;
        }
        if (definition.nestedRow) {
            col.nestedRow = {
                columns: definition.nestedRow.columns.map(c => createColumn(c))
            };
        }
    }

    return col;
}

function addColumnToRow(rowId) {
    const row = state.rows.find(r => r.id === rowId);
    if (row) {
        row.columns.push(createColumn());
        renderCanvas();
    }
}

function deleteRow(rowId) {
    state.rows = state.rows.filter(r => r.id !== rowId);
    closeSettingsPanel();
    renderCanvas();
}

function deleteColumn(rowId, colId) {
    const row = state.rows.find(r => r.id === rowId);
    if (row) {
        row.columns = row.columns.filter(c => c.id !== colId);
        if (row.columns.length === 0) {
            deleteRow(rowId);
        } else {
            closeSettingsPanel();
            renderCanvas();
        }
    }
}

// Helper to find column recursively
function findColumn(row, colId) {
    for (const col of row.columns) {
        if (col.id === colId) return col;
        if (col.nestedRow) {
            const found = findColumn(col.nestedRow, colId);
            if (found) return found;
        }
    }
    return null;
}

function addContentToColumn(rowId, colId, type = 'p') {
    const row = state.rows.find(r => r.id === rowId);
    if (row) {
        const col = findColumn(row, colId);
        if (col) {
            const content = { id: generateId(), type, text: type === 'img' ? '' : 'Nowa treść' };
            if (type === 'img') {
                content.src = '/userdata/public/assets/product_img/image.webp';
                content.alt = 'Obrazek';
                content.width = '400';
                content.height = '300';
            }
            if (type === 'a') {
                content.href = '#';
                content.class = '';
            }
            col.content.push(content);
            renderCanvas();
        }
    }
}

function deleteContent(rowId, colId, contentId) {
    const row = state.rows.find(r => r.id === rowId);
    if (row) {
        const col = findColumn(row, colId);
        if (col) {
            col.content = col.content.filter(c => c.id !== contentId);
            closeSettingsPanel();
            renderCanvas();
        }
    }
}

// ===== Rendering =====
function renderCanvas() {
    if (state.rows.length === 0) {
        elements.canvas.innerHTML = `
            <div class="canvas__empty">
                <p>Kliknij <strong>"Stwórz sam"</strong> aby dodać nowy wiersz</p>
                <p>lub <strong>"Dodaj gotowca"</strong> aby wybrać szablon</p>
            </div>
        `;
        return;
    }

    let html = '';
    state.rows.forEach(row => {
        html += renderRowSchema(row);
    });
    elements.canvas.innerHTML = html;

    attachCanvasListeners();
}

function renderRowSchema(row) {
    const isSelected = state.selectedType === 'row' && state.selectedElement?.id === row.id;

    let columnsHtml = '';
    if (row.directContent) {
        columnsHtml = `<div class="col-schema"><div class="col-schema__content">`;
        row.directContent.forEach(content => {
            columnsHtml += renderContentSchema(content, row.id, null);
        });
        columnsHtml += `</div></div>`;
    } else {
        row.columns.forEach((col, index) => {
            columnsHtml += renderColSchema(col, row.id, index + 1);
        });
        columnsHtml += `
            <button class="add-col-btn" data-action="add-col" data-row="${row.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
            </button>
        `;
    }

    return `
        <div class="row-schema ${isSelected ? 'row-schema--selected' : ''}" data-type="row" data-id="${row.id}">
            <div class="row-schema__header">
                <span class="row-schema__label">Wiersz</span>
                <div class="row-schema__actions">
                    <button class="row-schema__action" data-action="settings" data-type="row" data-id="${row.id}">⚙️ Ustawienia</button>
                    <button class="row-schema__action row-schema__action--delete" data-action="delete-row" data-id="${row.id}">🗑️ Usuń</button>
                </div>
            </div>
            <div class="row-schema__columns">
                ${columnsHtml}
            </div>
        </div>
    `;
}

function renderColSchema(col, rowId, colIndex) {
    const isSelected = state.selectedType === 'column' && state.selectedElement?.id === col.id;
    const colLabel = `Kolumna ${colIndex}`;

    let contentHtml = '';

    if (col.nestedRow) {
        // Render nested row columns
        contentHtml += `<div class="row-schema__columns" style="margin-top: 8px;">`;
        col.nestedRow.columns.forEach((nestedCol, index) => {
            contentHtml += renderColSchema(nestedCol, rowId, index + 1);
        });
        contentHtml += `</div>`;
    } else {
        col.content.forEach(content => {
            contentHtml += renderContentSchema(content, rowId, col.id);
        });
    }

    return `
        <div class="col-schema ${isSelected ? 'col-schema--selected' : ''}" data-type="column" data-id="${col.id}" data-row="${rowId}">
            <div class="col-schema__label">${colLabel}</div>
            <div class="col-schema__content">
                ${contentHtml}
                ${!col.nestedRow ? `
                <button class="add-content-btn" data-action="add-content" data-row="${rowId}" data-col="${col.id}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    Dodaj treść
                </button>` : ''}
            </div>
        </div>
    `;
}

function renderContentSchema(content, rowId, colId) {
    const id = content.id || generateId();
    const isSelected = state.selectedType === 'content' && state.selectedElement?.id === id;
    const preview = content.type === 'img' ? `[IMG]` : (content.text || '').substring(0, 30) + ((content.text || '').length > 30 ? '...' : '');
    const isTemplate = content.isTemplate === true;

    // Template content is not interactive - no data attributes for click handling
    if (isTemplate) {
        return `
            <div class="content-schema content-schema--template">
                <span class="content-schema__tag">&lt;${content.type}&gt;</span>
                ${escapeHtml(preview)}
            </div>
        `;
    }

    return `
        <div class="content-schema ${isSelected ? 'content-schema--selected' : ''}" data-type="content" data-id="${id}" data-row="${rowId}" data-col="${colId}">
            <span class="content-schema__tag">&lt;${content.type}&gt;</span>
            ${escapeHtml(preview)}
        </div>
    `;
}

function getWidthLabel(width) {
    const parts = [];
    if (width.xs) parts.push(`xs:${width.xs}`);
    if (width.sm) parts.push(`sm:${width.sm}`);
    if (width.lg) parts.push(`lg:${width.lg}`);
    if (width.xxl) parts.push(`xxl:${width.xxl}`);
    return parts.length ? parts.join(' ') : 'auto';
}

// ===== HTML Generation =====
function generateHTML() {
    let html = '';
    state.rows.forEach(row => {
        html += generateRowHTML(row);
    });
    return html.trim();
}

function generateRowHTML(row) {
    const classes = [...row.classes];
    const spacingClasses = generateSpacingClasses(row.spacing);
    classes.push(...spacingClasses);

    let content = '';
    if (row.directContent) {
        row.directContent.forEach(c => {
            content += generateContentHTML(c);
        });
    } else {
        row.columns.forEach(col => {
            content += generateColHTML(col);
        });
    }

    return `<div class="${classes.join(' ')}">\n${content}</div>\n\n`;
}

function generateColHTML(col) {
    const classes = ['grid__col'];

    // Width classes
    Object.entries(col.width).forEach(([breakpoint, value]) => {
        if (value) {
            if (value === 'auto' || value === 'grow') {
                classes.push(`grid__col_${breakpoint}_${value}`);
            } else {
                classes.push(`grid__col_${breakpoint}-${value}`);
            }
        }
    });

    // Spacing classes
    const spacingClasses = generateSpacingClasses(col.spacing);
    classes.push(...spacingClasses);

    // Custom classes on outer wrapper if specified (for special layouts like Infobox)
    // For Infobox we want: grid__col grid__col_xs_grow grid__border primaryColor ...
    const innerWrapperClasses = [];
    if (col.innerClasses?.hasFill) innerWrapperClasses.push('grid__fill');
    if (col.innerClasses?.hasBorder) innerWrapperClasses.push('grid__border');

    // Legacy support for innerClass string
    if (col.innerClass && !col.innerClasses) {
        innerWrapperClasses.push(col.innerClass);
    }

    // Special handling for nested rows (e.g. Infobox)
    // If we have a nested row, and specific classes are requested on the column itself
    if (col.nestedRow) {
        if (col.innerClasses?.hasBorder) classes.push('grid__border');
        if (col.customClass) classes.push(col.customClass);

        // Clear these from inner wrapper so they don't duplicate if we were to render it
        // But for nestedRow we typically don't render the standard inner wrapper unless needed
    }

    let content = '';

    if (col.nestedRow) {
        // Generate nested row HTML
        // Structure: <div class="grid__row">...columns...</div>
        let nestedColumnsHtml = '';
        col.nestedRow.columns.forEach(nestedCol => {
            nestedColumnsHtml += generateColHTML(nestedCol);
        });
        content = `        <div class="grid__row ">\n${nestedColumnsHtml.split('\n').map(l => '    ' + l).join('\n')}        </div>\n`;
    } else {
        // Standard content generation
        col.content.forEach(c => {
            content += generateContentHTML(c);
        });

        // Wrap content in a div if needed (standard behavior)
        const innerClassAttr = innerWrapperClasses.length > 0 ? ` class="${innerWrapperClasses.join(' ')}"` : '';
        content = `        <div${innerClassAttr}>\n${content.split('\n').map(l => '    ' + l).join('\n')}        </div>\n`;
    }

    return `    <div class="${classes.join(' ')}">\n${content}    </div>\n`;
}


function generateContentHTML(content) {
    const indent = '        ';
    // Build class attribute with spacing classes
    const classes = [];
    if (content.class) classes.push(content.class);
    const spacingClasses = generateSpacingClasses(content.spacing);
    classes.push(...spacingClasses);
    const classAttr = classes.length > 0 ? ` class="${classes.join(' ')}"` : '';

    switch (content.type) {
        case 'h1':
        case 'h2':
        case 'h3':
        case 'h4':
        case 'h5':
        case 'h6':
        case 'p':
            return `${indent}<${content.type}${classAttr}>${formatText(content.text || '')}</${content.type}>\n`;

        case 'ul':
        case 'ol':
            const items = (content.text || '').split('\n').filter(i => i.trim());
            const listItems = items.map(item => `${indent}    <li>${formatText(item)}</li>`).join('\n');
            return `${indent}<${content.type}${classAttr}>\n${listItems}\n${indent}</${content.type}>\n`;

        case 'img':
            return `${indent}<img${classAttr} src="${content.src || ''}" alt="${content.alt || ''}" width="${content.width || ''}" height="${content.height || ''}">\n`;

        case 'a':
            const btnClass = content.btnClass ? ` class="${content.btnClass}"` : classAttr;
            return `${indent}<a${btnClass} href="${content.href || '#'}">${formatText(content.text || '')}</a>\n`;

        default:
            return `${indent}<${content.type}>${formatText(content.text || '')}</${content.type}>\n`;
    }
}

function formatText(text) {
    // Handle markup markers
    return text
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/__(.+?)__/g, '<u>$1</u>');
}

function generateSpacingClasses(spacing) {
    const classes = [];
    if (!spacing) return classes;

    ['mt', 'mr', 'mb', 'ml', 'pt', 'pr', 'pb', 'pl'].forEach(prop => {
        if (spacing[prop]) {
            Object.entries(spacing[prop]).forEach(([breakpoint, value]) => {
                if (value !== '') {
                    classes.push(`${prop}-${breakpoint}-${value}`);
                }
            });
        }
    });

    return classes;
}

// ===== Settings Panel =====
function openSettingsPanel(type, id, rowId = null, colId = null) {
    let element = null;
    let row = null;
    let col = null;

    if (type === 'row') {
        row = state.rows.find(r => r.id === id);
        element = row;
    } else if (type === 'column') {
        row = state.rows.find(r => r.id === rowId);
        if (row) {
            col = row.columns.find(c => c.id === id);
            element = col;
        }
    } else if (type === 'content') {
        row = state.rows.find(r => r.id === rowId);
        if (row) {
            if (colId) {
                col = findColumn(row, colId);
                if (col) {
                    element = col.content.find(c => c.id === id);
                }
            } else if (row.directContent) {
                element = row.directContent.find(c => c.id === id);
            }
        }
    }

    if (!element) return;

    state.selectedElement = element;
    state.selectedType = type;

    renderSettingsPanel(type, element, row, col);

    elements.settingsPanel.classList.add('settings-panel--open');
    elements.overlay.classList.add('overlay--visible');

    renderCanvas();
}

function closeSettingsPanel() {
    state.selectedElement = null;
    state.selectedType = null;
    elements.settingsPanel.classList.remove('settings-panel--open');
    elements.overlay.classList.remove('overlay--visible');
    renderCanvas();
}

function renderSettingsPanel(type, element, row, col) {
    const titles = {
        'row': 'Ustawienia wiersza',
        'column': 'Ustawienia kolumny',
        'content': 'Ustawienia treści'
    };
    elements.settingsTitle.textContent = titles[type] || 'Ustawienia';

    let html = '';

    if (type === 'row') {
        html += renderRowSettings(element);
    } else if (type === 'column') {
        html += renderColumnSettings(element, row);
    } else if (type === 'content') {
        html += renderContentSettings(element, row, col);
    }

    elements.settingsContent.innerHTML = html;
    attachSettingsListeners(type, element, row, col);
}

function renderRowSettings(row) {
    let html = `
        <div class="settings-group">
            <div class="settings-group__title">Dodatkowe ustawienia</div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Wyrównaj wysokość kolumn</span>
                    <div class="toggle__switch ${row.classes.includes('grid__row-stretch') ? 'toggle__switch--active' : ''}" data-class="grid__row-stretch"></div>
                </label>
            </div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Dodaj tło do wiersza</span>
                    <div class="toggle__switch ${row.classes.includes('grid__row-bg') ? 'toggle__switch--active' : ''}" data-class="grid__row-bg"></div>
                </label>
            </div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Dodaj ramkę do wiersza</span>
                    <div class="toggle__switch ${row.classes.includes('grid__row-border') ? 'toggle__switch--active' : ''}" data-class="grid__row-border"></div>
                </label>
            </div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Obrazek nad tekstem (mobile)</span>
                    <div class="toggle__switch ${row.classes.includes('grid__reverse') ? 'toggle__switch--active' : ''}" data-class="grid__reverse"></div>
                </label>
            </div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Kolor główny (czcionka i ramka)</span>
                    <div class="toggle__switch ${row.classes.includes('primaryColor') ? 'toggle__switch--active' : ''}" data-class="primaryColor"></div>
                </label>
            </div>
        </div>
        <div class="settings-group">
            <label class="toggle">
                <span class="toggle__label">Edytuj dla różnych urządzeń</span>
                <div class="toggle__switch ${state.responsiveMode ? 'toggle__switch--active' : ''}" data-toggle="responsiveMode"></div>
            </label>
        </div>
    `;

    if (state.responsiveMode) {
        html += `
            <div class="device-tabs">
                <button class="device-tabs__btn ${state.currentDevice === 'xs' ? 'device-tabs__btn--active' : ''}" data-device="xs">Mobile</button>
                <button class="device-tabs__btn ${state.currentDevice === 'sm' ? 'device-tabs__btn--active' : ''}" data-device="sm">Tablet</button>
                <button class="device-tabs__btn ${state.currentDevice === 'lg' ? 'device-tabs__btn--active' : ''}" data-device="lg">Desktop</button>
                <button class="device-tabs__btn ${state.currentDevice === 'xxl' ? 'device-tabs__btn--active' : ''}" data-device="xxl">XXL</button>
            </div>
        `;
    }

    html += `
        ${renderSpacingSettings(row.spacing)}
        <button class="settings-btn settings-btn--danger" data-action="delete-row" data-id="${row.id}">Usuń wiersz</button>
    `;

    return html;
}

function renderColumnSettings(col, row) {
    // When not in responsive mode, changes should affect 'sm' (tablet/desktop), not 'xs' (mobile)
    // Mobile (xs) should default to 12 (full width) unless explicitly changed in responsive mode
    const device = state.responsiveMode ? state.currentDevice : 'sm';
    const width = col.width[device] || '';
    const widthLabel = state.responsiveMode ? `Szerokość kolumny (${device})` : 'Szerokość kolumny';

    // Determine current width type
    const widthType = col.widthType || (width === 'grow' ? 'grow' : (width === 'auto' ? 'auto' : (width ? 'fixed' : 'grow')));
    const fixedWidth = (widthType === 'fixed' && width && width !== 'auto' && width !== 'grow') ? width : '6';

    // Additional settings with checkboxes (first)
    const hasFill = col.innerClasses?.hasFill || false;
    const hasBorder = col.innerClasses?.hasBorder || false;

    let html = `
        <div class="settings-group">
            <div class="settings-group__title">Dodatkowe ustawienia</div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Dodaj tło</span>
                    <div class="toggle__switch ${hasFill ? 'toggle__switch--active' : ''}" data-setting="hasFill"></div>
                </label>
            </div>
            <div class="settings-row">
                <label class="toggle">
                    <span class="toggle__label">Dodaj ramkę</span>
                    <div class="toggle__switch ${hasBorder ? 'toggle__switch--active' : ''}" data-setting="hasBorder"></div>
                </label>
            </div>
        </div>
        <div class="settings-group">
            <label class="toggle">
                <span class="toggle__label">Edytuj dla różnych urządzeń</span>
                <div class="toggle__switch ${state.responsiveMode ? 'toggle__switch--active' : ''}" data-toggle="responsiveMode"></div>
            </label>
        </div>
    `;

    if (state.responsiveMode) {
        html += `
            <div class="device-tabs">
                <button class="device-tabs__btn ${state.currentDevice === 'xs' ? 'device-tabs__btn--active' : ''}" data-device="xs">Mobile</button>
                <button class="device-tabs__btn ${state.currentDevice === 'sm' ? 'device-tabs__btn--active' : ''}" data-device="sm">Tablet</button>
                <button class="device-tabs__btn ${state.currentDevice === 'lg' ? 'device-tabs__btn--active' : ''}" data-device="lg">Desktop</button>
                <button class="device-tabs__btn ${state.currentDevice === 'xxl' ? 'device-tabs__btn--active' : ''}" data-device="xxl">XXL</button>
            </div>
        `;
    }

    // Column width settings (after toggle)
    html += `
        <div class="settings-group">
            <div class="settings-group__title">${widthLabel}</div>
            <div class="radio-group">
                <label class="radio">
                    <input type="radio" name="widthType" value="grow" ${widthType === 'grow' ? 'checked' : ''} data-setting="widthType">
                    <span class="radio__mark"></span>
                    <span class="radio__label">Automatyczna</span>
                </label>
                <label class="radio">
                    <input type="radio" name="widthType" value="auto" ${widthType === 'auto' ? 'checked' : ''} data-setting="widthType">
                    <span class="radio__mark"></span>
                    <span class="radio__label">Zależna od treści</span>
                </label>
                <label class="radio">
                    <input type="radio" name="widthType" value="fixed" ${widthType === 'fixed' ? 'checked' : ''} data-setting="widthType">
                    <span class="radio__mark"></span>
                    <span class="radio__label">Stała</span>
                </label>
            </div>
        </div>
    `;

    // Show fixed width dropdown only when 'Stała' is selected
    if (widthType === 'fixed') {
        html += `
            <div class="settings-group">
                <div class="settings-field">
                    <select class="settings-field__select" data-setting="fixedWidth" data-device="${device}">
                        <option value="1" ${fixedWidth === '1' ? 'selected' : ''}>1/12</option>
                        <option value="2" ${fixedWidth === '2' ? 'selected' : ''}>2/12</option>
                        <option value="3" ${fixedWidth === '3' ? 'selected' : ''}>3/12</option>
                        <option value="4" ${fixedWidth === '4' ? 'selected' : ''}>4/12</option>
                        <option value="5" ${fixedWidth === '5' ? 'selected' : ''}>5/12</option>
                        <option value="6" ${fixedWidth === '6' ? 'selected' : ''}>6/12</option>
                        <option value="7" ${fixedWidth === '7' ? 'selected' : ''}>7/12</option>
                        <option value="8" ${fixedWidth === '8' ? 'selected' : ''}>8/12</option>
                        <option value="9" ${fixedWidth === '9' ? 'selected' : ''}>9/12</option>
                        <option value="10" ${fixedWidth === '10' ? 'selected' : ''}>10/12</option>
                        <option value="11" ${fixedWidth === '11' ? 'selected' : ''}>11/12</option>
                        <option value="12" ${fixedWidth === '12' ? 'selected' : ''}>12/12</option>
                    </select>
                </div>
            </div>
        `;
    }

    html += `
        ${renderSpacingSettings(col.spacing)}
        <button class="settings-btn settings-btn--danger" data-action="delete-col" data-row="${row.id}" data-col="${col.id}">Usuń kolumnę</button>
    `;

    return html;
}



function renderContentSettings(content, row, col) {
    const device = state.currentDevice;

    let typeOptions = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'a', 'img'];

    let html = `
        <div class="settings-group">
            <div class="settings-group__title">Typ elementu</div>
            <div class="settings-field">
                <select class="settings-field__select" data-setting="type">
                    ${typeOptions.map(t => `<option value="${t}" ${content.type === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
            </div>
        </div>
    `;

    if (content.type === 'img') {
        html += `
            <div class="settings-group">
                <div class="settings-group__title">Obrazek</div>
                <div class="settings-field">
                    <label class="settings-field__label">Źródło (src)</label>
                    <input type="text" class="settings-field__input" data-setting="src" value="${content.src || ''}">
                </div>
                <div class="settings-field" style="margin-top: 8px;">
                    <label class="settings-field__label">Alt</label>
                    <input type="text" class="settings-field__input" data-setting="alt" value="${content.alt || ''}">
                </div>
                <div class="settings-row" style="margin-top: 8px;">
                    <div class="settings-field">
                        <label class="settings-field__label">Szerokość</label>
                        <input type="text" class="settings-field__input" data-setting="width" value="${content.width || ''}">
                    </div>
                    <div class="settings-field">
                        <label class="settings-field__label">Wysokość</label>
                        <input type="text" class="settings-field__input" data-setting="height" value="${content.height || ''}">
                    </div>
                </div>
            </div>
        `;
    } else if (content.type === 'a') {
        html += `
            <div class="settings-group">
                <div class="settings-group__title">Link</div>
                <div class="settings-field">
                    <label class="settings-field__label">URL (href)</label>
                    <input type="text" class="settings-field__input" data-setting="href" value="${content.href || '#'}">
                </div>
                <div class="settings-field" style="margin-top: 8px;">
                    <label class="settings-field__label">Klasa przycisku</label>
                    <select class="settings-field__select" data-setting="btnClass">
                        <option value="" ${!content.btnClass ? 'selected' : ''}>Brak</option>
                        <option value="btn btn_primary" ${content.btnClass === 'btn btn_primary' ? 'selected' : ''}>btn btn_primary</option>
                        <option value="btn btn_secondary" ${content.btnClass === 'btn btn_secondary' ? 'selected' : ''}>btn btn_secondary</option>
                    </select>
                </div>
            </div>
        `;
    }

    if (content.type !== 'img') {
        html += `
            <div class="content-editor">
                <div class="settings-group__title">Treść</div>
                <div class="content-editor__toolbar">
                    <button class="content-editor__btn" data-format="bold" title="Pogrubienie **tekst**">B</button>
                    <button class="content-editor__btn" data-format="italic" title="Kursywa *tekst*">I</button>
                    <button class="content-editor__btn" data-format="underline" title="Podkreślenie __tekst__">U</button>
                </div>
                <textarea class="content-editor__textarea" data-setting="text">${content.text || ''}</textarea>
                ${content.type === 'ul' || content.type === 'ol' ? '<p style="font-size: 11px; color: var(--color-text-muted); margin-top: 4px;">Każda linia = osobny element listy</p>' : ''}
            </div>
        `;
    }

    // Spacing settings (same as column/row)
    html += `
        <div class="settings-group">
            <label class="toggle">
                <span class="toggle__label">Edytuj dla różnych urządzeń</span>
                <div class="toggle__switch ${state.responsiveMode ? 'toggle__switch--active' : ''}" data-toggle="responsiveMode"></div>
            </label>
        </div>
    `;

    if (state.responsiveMode) {
        html += `
            <div class="device-tabs">
                <button class="device-tabs__btn ${state.currentDevice === 'xs' ? 'device-tabs__btn--active' : ''}" data-device="xs">Mobile</button>
                <button class="device-tabs__btn ${state.currentDevice === 'sm' ? 'device-tabs__btn--active' : ''}" data-device="sm">Tablet</button>
                <button class="device-tabs__btn ${state.currentDevice === 'lg' ? 'device-tabs__btn--active' : ''}" data-device="lg">Desktop</button>
                <button class="device-tabs__btn ${state.currentDevice === 'xxl' ? 'device-tabs__btn--active' : ''}" data-device="xxl">XXL</button>
            </div>
        `;
    }

    html += renderSpacingSettings(content.spacing);

    // Class setting
    html += `
        <div class="settings-group" style="margin-top: 16px;">
            <div class="settings-group__title">Klasa CSS</div>
            <div class="settings-field">
                <input type="text" class="settings-field__input" data-setting="class" value="${content.class || ''}" placeholder="np. mb-xs-2">
            </div>
        </div>
    `;

    // Delete button
    const deleteData = col
        ? `data-row="${row.id}" data-col="${col.id}" data-content="${content.id}"`
        : `data-row="${row.id}" data-content="${content.id}"`;

    html += `<button class="settings-btn settings-btn--danger" data-action="delete-content" ${deleteData}>Usuń element</button>`;

    return html;
}

function renderSpacingSettings(spacing) {
    const s = spacing || {};
    const device = state.responsiveMode ? state.currentDevice : 'xs';
    const marginLabel = state.responsiveMode ? `Margines (${device})` : 'Margines';
    const paddingLabel = state.responsiveMode ? `Padding (${device})` : 'Padding';

    const getValue = (prop) => {
        return s[prop] && s[prop][device] !== undefined ? s[prop][device] : '';
    };

    return `
        <div class="settings-group">
            <div class="settings-group__title">${marginLabel}</div>
            <div class="settings-row">
                <div class="settings-field">
                    <label class="settings-field__label">Górny</label>
                    <input type="text" class="settings-field__input" data-spacing="mt" data-device="${device}" value="${getValue('mt')}" placeholder="0-6">
                </div>
                <div class="settings-field">
                    <label class="settings-field__label">Prawy</label>
                    <input type="text" class="settings-field__input" data-spacing="mr" data-device="${device}" value="${getValue('mr')}" placeholder="0-6">
                </div>
            </div>
            <div class="settings-row">
                <div class="settings-field">
                    <label class="settings-field__label">Dolny</label>
                    <input type="text" class="settings-field__input" data-spacing="mb" data-device="${device}" value="${getValue('mb')}" placeholder="0-6">
                </div>
                <div class="settings-field">
                    <label class="settings-field__label">Lewy</label>
                    <input type="text" class="settings-field__input" data-spacing="ml" data-device="${device}" value="${getValue('ml')}" placeholder="0-6">
                </div>
            </div>
        </div>
        <div class="settings-group">
            <div class="settings-group__title">${paddingLabel}</div>
            <div class="settings-row">
                <div class="settings-field">
                    <label class="settings-field__label">Górny</label>
                    <input type="text" class="settings-field__input" data-spacing="pt" data-device="${device}" value="${getValue('pt')}" placeholder="0-6">
                </div>
                <div class="settings-field">
                    <label class="settings-field__label">Prawy</label>
                    <input type="text" class="settings-field__input" data-spacing="pr" data-device="${device}" value="${getValue('pr')}" placeholder="0-6">
                </div>
            </div>
            <div class="settings-row">
                <div class="settings-field">
                    <label class="settings-field__label">Dolny</label>
                    <input type="text" class="settings-field__input" data-spacing="pb" data-device="${device}" value="${getValue('pb')}" placeholder="0-6">
                </div>
                <div class="settings-field">
                    <label class="settings-field__label">Lewy</label>
                    <input type="text" class="settings-field__input" data-spacing="pl" data-device="${device}" value="${getValue('pl')}" placeholder="0-6">
                </div>
            </div>
        </div>
    `;
}

// ===== Event Listeners =====
function attachCanvasListeners() {
    // Row click
    elements.canvas.querySelectorAll('.row-schema').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target.closest('[data-action]')) return;
            if (e.target.closest('.col-schema')) return;
            openSettingsPanel('row', el.dataset.id);
        });
    });

    // Column click
    elements.canvas.querySelectorAll('.col-schema').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target.closest('[data-action]')) return;
            if (e.target.closest('.content-schema')) return;
            openSettingsPanel('column', el.dataset.id, el.dataset.row);
        });
    });

    // Content click
    elements.canvas.querySelectorAll('.content-schema').forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            openSettingsPanel('content', el.dataset.id, el.dataset.row, el.dataset.col);
        });
    });

    // Action buttons
    elements.canvas.querySelectorAll('[data-action]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            const action = el.dataset.action;

            if (action === 'add-col') {
                addColumnToRow(el.dataset.row);
            } else if (action === 'add-content') {
                addContentToColumn(el.dataset.row, el.dataset.col);
            } else if (action === 'delete-row') {
                deleteRow(el.dataset.id);
            } else if (action === 'settings') {
                openSettingsPanel(el.dataset.type, el.dataset.id);
            }
        });
    });
}

function attachSettingsListeners(type, element, row, col) {
    // Device tabs
    elements.settingsContent.querySelectorAll('.device-tabs__btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.currentDevice = btn.dataset.device;
            renderSettingsPanel(type, element, row, col);
        });
    });

    // Responsive mode toggle
    elements.settingsContent.querySelectorAll('[data-toggle="responsiveMode"]').forEach(toggle => {
        toggle.addEventListener('click', () => {
            state.responsiveMode = !state.responsiveMode;
            renderSettingsPanel(type, element, row, col);
        });
    });

    // Toggle switches (for row classes)
    elements.settingsContent.querySelectorAll('.toggle__switch[data-class]').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const className = toggle.dataset.class;
            if (element.classes.includes(className)) {
                element.classes = element.classes.filter(c => c !== className);
            } else {
                element.classes.push(className);
            }
            toggle.classList.toggle('toggle__switch--active');
            renderCanvas();
        });
    });

    // Toggle switches for column settings (hasFill, hasBorder)
    elements.settingsContent.querySelectorAll('.toggle__switch[data-setting]').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const setting = toggle.dataset.setting;
            if (setting === 'hasFill' || setting === 'hasBorder') {
                if (!element.innerClasses) element.innerClasses = { hasFill: false, hasBorder: false };
                element.innerClasses[setting] = !element.innerClasses[setting];
                toggle.classList.toggle('toggle__switch--active');
                renderCanvas();
            }
        });
    });

    // Settings inputs
    elements.settingsContent.querySelectorAll('[data-setting]').forEach(input => {
        const inputType = input.type;
        let event = input.tagName === 'SELECT' ? 'change' : 'input';
        if (inputType === 'radio' || inputType === 'checkbox') {
            event = 'change';
        }

        input.addEventListener(event, () => {
            const setting = input.dataset.setting;
            const device = input.dataset.device || (state.responsiveMode ? state.currentDevice : 'sm');

            if (setting === 'widthType') {
                // Store widthType and update width accordingly
                element.widthType = input.value;
                if (input.value === 'grow') {
                    element.width[device] = 'grow';
                } else if (input.value === 'auto') {
                    element.width[device] = 'auto';
                } else if (input.value === 'fixed') {
                    // Default to 6 when switching to fixed
                    element.width[device] = element.width[device] && element.width[device] !== 'auto' && element.width[device] !== 'grow'
                        ? element.width[device]
                        : '6';
                }
                renderSettingsPanel(type, element, row, col);
            } else if (setting === 'fixedWidth' && device) {
                element.width[device] = input.value;
                element.widthType = 'fixed';
                renderCanvas();
            } else if (setting === 'hasFill') {
                if (!element.innerClasses) element.innerClasses = { hasFill: false, hasBorder: false };
                element.innerClasses.hasFill = input.checked;
                renderCanvas();
            } else if (setting === 'hasBorder') {
                if (!element.innerClasses) element.innerClasses = { hasFill: false, hasBorder: false };
                element.innerClasses.hasBorder = input.checked;
                renderCanvas();
            } else if (setting === 'width' && device) {
                element.width[device] = input.value;
                renderCanvas();
            } else if (setting === 'innerClass') {
                element.innerClass = input.value;
                renderCanvas();
            } else {
                element[setting] = input.value;
                renderCanvas();
            }
        });
    });

    // Spacing inputs
    elements.settingsContent.querySelectorAll('[data-spacing]').forEach(input => {
        input.addEventListener('input', () => {
            const prop = input.dataset.spacing;
            const device = input.dataset.device;

            if (!element.spacing) element.spacing = {};
            if (!element.spacing[prop]) element.spacing[prop] = {};
            element.spacing[prop][device] = input.value;
            renderCanvas();
        });
    });

    // Format buttons
    elements.settingsContent.querySelectorAll('[data-format]').forEach(btn => {
        btn.addEventListener('click', () => {
            const textarea = elements.settingsContent.querySelector('[data-setting="text"]');
            if (!textarea) return;

            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const text = textarea.value;
            const selected = text.substring(start, end);

            let wrapped = selected;
            switch (btn.dataset.format) {
                case 'bold':
                    wrapped = `**${selected}**`;
                    break;
                case 'italic':
                    wrapped = `*${selected}*`;
                    break;
                case 'underline':
                    wrapped = `__${selected}__`;
                    break;
            }

            textarea.value = text.substring(0, start) + wrapped + text.substring(end);
            element.text = textarea.value;
            textarea.focus();
            textarea.setSelectionRange(start + wrapped.length, start + wrapped.length);
        });
    });

    // Delete buttons
    elements.settingsContent.querySelectorAll('[data-action="delete-row"]').forEach(btn => {
        btn.addEventListener('click', () => deleteRow(btn.dataset.id));
    });

    elements.settingsContent.querySelectorAll('[data-action="delete-col"]').forEach(btn => {
        btn.addEventListener('click', () => deleteColumn(btn.dataset.row, btn.dataset.col));
    });

    elements.settingsContent.querySelectorAll('[data-action="delete-content"]').forEach(btn => {
        btn.addEventListener('click', () => deleteContent(btn.dataset.row, btn.dataset.col, btn.dataset.content));
    });
}

// ===== Templates Panel =====
function openTemplatesPanel() {
    elements.templatesPanel.classList.add('templates-panel--open');
    elements.overlay.classList.add('overlay--visible');
}

function closeTemplatesPanel() {
    elements.templatesPanel.classList.remove('templates-panel--open');
    elements.overlay.classList.remove('overlay--visible');
}

// ===== View Switching =====
function switchView(view) {
    state.currentView = view;

    elements.viewSwitchBtns.forEach(btn => {
        btn.classList.toggle('view-switch__btn--active', btn.dataset.view === view);
    });

    if (view === 'editor') {
        elements.editorView.classList.remove('workspace--hidden');
        elements.codeView.classList.add('workspace--hidden');
    } else {
        elements.editorView.classList.add('workspace--hidden');
        elements.codeView.classList.remove('workspace--hidden');
        elements.generatedCode.textContent = generateHTML();
    }
}

// ===== Copy to Clipboard =====
async function copyCode() {
    const code = generateHTML();
    try {
        await navigator.clipboard.writeText(code);
        elements.copyCodeBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Skopiowano!
        `;
        setTimeout(() => {
            elements.copyCodeBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                Kopiuj
            `;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
    }
}

// ===== Initialize =====
function init() {
    // View switch
    elements.viewSwitchBtns.forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Create row button
    elements.createRowBtn.addEventListener('click', () => createRow());

    // Templates button
    elements.templatesBtn.addEventListener('click', openTemplatesPanel);

    // Close panels
    elements.closeSettingsBtn.addEventListener('click', closeSettingsPanel);
    elements.closeTemplatesBtn.addEventListener('click', closeTemplatesPanel);
    elements.overlay.addEventListener('click', () => {
        closeSettingsPanel();
        closeTemplatesPanel();
    });

    // Template cards
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', () => {
            createRow(card.dataset.template);
            closeTemplatesPanel();
        });
    });

    // Copy code
    elements.copyCodeBtn.addEventListener('click', copyCode);

    // Initial render
    renderCanvas();
}

// Start app
init();
