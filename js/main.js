document.addEventListener('DOMContentLoaded', () => {
    highlightCode();
    generateTOC();
    initScrollSpy();
    initSearch();
    initCopyButtons();
});

// 1. Syntax Highlighter (Existing)
function highlightCode() {
    const codeBlocks = document.querySelectorAll('pre code');
    const keywords = /\b(sutra|man|vada|yadi|anyatha|yavat|viram|anuvart|pratyaya|sanrachana|iti|saha|dosha|tah|paryantam)\b/g;
    const types = /\b(Ank|Dashansh|Sutra|Bool|Shunya|Reference|khanda)\b/g;
    const literals = /\b(satyam|mithya)\b/g;
    const numbers = /\b\d+(\.\d+)?\b/g;
    const strings = /"([^"\\]|\\.)*"/g;
    const comments = /(\/\/.*)/g;
    const functions = /\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\()/g;

    codeBlocks.forEach(block => {
        let html = block.innerHTML;
        const stringStore = [];
        html = html.replace(strings, (match) => { stringStore.push(match); return `__STR_${stringStore.length - 1}__`; });
        html = html.replace(comments, '<span class="cmt">$1</span>');
        html = html.replace(keywords, '<span class="kw">$1</span>');
        html = html.replace(types, '<span class="type">$1</span>');
        html = html.replace(literals, '<span class="num">$1</span>');
        html = html.replace(functions, '<span class="fn">$1</span>');
        html = html.replace(numbers, '<span class="num">$&</span>');
        html = html.replace(/__STR_(\d+)__/g, (match, index) => `<span class="str">${stringStore[index]}</span>`);
        block.innerHTML = html;
    });
}

// 2. Generate Right-Side TOC
function generateTOC() {
    const tocList = document.getElementById('toc-list');
    if (!tocList) return;

    const headers = document.querySelectorAll('.content h2, .content h3');
    headers.forEach(header => {
        // Create ID if missing
        if (!header.id) {
            header.id = header.innerText.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        }

        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${header.id}`;
        a.textContent = header.innerText;

        // Indent h3
        if (header.tagName === 'H3') {
            a.style.paddingLeft = '1.5rem';
            a.style.fontSize = '0.8rem';
        }

        li.appendChild(a);
        tocList.appendChild(li);
    });
}

// 3. Scroll Spy (Highlight active TOC item)
function initScrollSpy() {
    const tocLinks = document.querySelectorAll('.toc-right a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// 4. Search Functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const sections = document.querySelectorAll('.content section');

        sections.forEach(section => {
            const text = section.innerText.toLowerCase();
            if (text.includes(term)) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });
}

// 5. Copy Buttons
function initCopyButtons() {
    const preBlocks = document.querySelectorAll('pre');
    preBlocks.forEach(pre => {
        // Wrap pre in a relative container
        const wrapper = document.createElement('div');
        wrapper.className = 'code-wrapper';
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        const btn = document.createElement('button');
        btn.className = 'copy-btn';
        btn.textContent = 'Copy';

        btn.addEventListener('click', () => {
            const code = pre.querySelector('code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                btn.textContent = 'Copied!';
                setTimeout(() => btn.textContent = 'Copy', 2000);
            });
        });

        wrapper.appendChild(btn);
    });
}
