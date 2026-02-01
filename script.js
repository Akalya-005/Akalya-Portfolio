const words = [
    "AI & DS Student",
    "Deep Learning Practitioner",
    "Python Developer",
    "Tech Content Writer"
];

let i = 0;
let j = 0;
let isDeleting = false;

function type() {
    const currentWord = words[i];

    if (!isDeleting) {
        j++;
        if (j === currentWord.length + 1) {
            isDeleting = true;
            setTimeout(type, 800);
            return;
        }
    } else {
        j--;
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    }

    document.getElementById("typing-text").textContent = currentWord.slice(0, j);
    setTimeout(type, isDeleting ? 80 : 120);
}

type();
