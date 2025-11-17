
function setCookie(name, value, days) {
    const limit = new Date();
    limit.setTime(limit.getTime() + days * 24* 60 * 60 * 1000);
    const expires = "expires=" + limit.toUTCString();
    document.cookie = `${name}=${value}; ${expires}; path=/`;
}

function readCookie(name) {
    const cookies = document.cookie.split(";");

    for (let item of cookies) {
        let cleaned = item.trim();
        if (cleaned.startsWith(name + "=")) {
            return cleaned.substring(name.length + 1);
        }
    }
    return "";
}

function askForCookie() {
    let stored = readCookie("username");

    if (stored) {
        alert("Good to see you again, " + stored + "!");
        return;
    }

    let entry = prompt("Enter your name:");
    if (entry) {
        setCookie("username", entry, 7);
    }
}
