document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-btn');
    const paragraph = document.querySelector('p');

    let isFirstClick = true;

    toggleBtn.addEventListener('click', () => {
        if (isFirstClick) {
            paragraph.textContent = '你点击了按钮！';
            paragraph.classList.remove('hidden');
            paragraph.classList.add('visible');
            isFirstClick = false;
        } else {
            paragraph.textContent = isFirstClick ? '你点击了按钮！' : '再次点击！';
            isFirstClick = true;
        }
    });
});
