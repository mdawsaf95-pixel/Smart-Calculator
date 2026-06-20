const screen = document.getElementById('screen');

function appendValue(value) {
    if (screen.value === '0' && value !== '.') {
        screen.value = value;
    } else {
        screen.value += value;
    }
}

function clearScreen() {
    screen.value = '';
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculateResult() {
    try {
        if (screen.value !== '') {
            screen.value = eval(screen.value); 
        }
    } catch (error) {
        screen.value = 'Error';
    }
}

// 🌐 এই কোডটি আপনার অ্যাপকে অফলাইনে ডাউনলোড হতে সাহায্য করবে (Service Worker Register)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker Registered!', reg))
            .catch(err => console.log('Service Worker Setup Failed!', err));
    });
}