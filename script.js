function checkPassword() {
    const password = document.getElementById("password-input").value;
    const correctPassword = "saja2005"; // كلمة السر الجديدة

    if (password === correctPassword) {
        document.getElementById("password-screen").style.display = "none";
        document.getElementById("main-content").style.display = "block";

        // تشغيل الموسيقى
        const music = document.getElementById("music");
        music.play();
    } else {
        document.getElementById("error-msg").innerText = "كلمة السر خاطئة، حاول مرة أخرى!";
    }
}