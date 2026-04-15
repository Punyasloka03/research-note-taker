const input = document.getElementById('markdown-input');
const preview = document.getElementById('preview');
const downloadBtn = document.getElementById('download-btn');


input.addEventListener('input', () => {
    preview.innerHTML = marked.parse(input.value);
});

downloadBtn.addEventListener('click', () => {
    const element = document.getElementById('preview');
    const opt = {
        margin:       1,
        filename:     'research_notes.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
});