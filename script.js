function checkURL() {
    const url = document.getElementById("urlInput").value.trim();
    const result = document.getElementById("result");

    if (url === "") {
        result.innerHTML = "<p class='warning'>⚠️ Please enter a URL</p>";
        return;
    }

    let risk = 0;
    let reasons = [];

    // HTTPS check
    if (!url.startsWith("https://")) {
        risk++;
        reasons.push("No HTTPS detected");
    }

    // Length check
    if (url.length > 60) {
        risk++;
        reasons.push("URL is unusually long");
    }

    // IP address check
    if (url.match(/\d+\.\d+\.\d+\.\d+/)) {
        risk++;
        reasons.push("Uses IP address instead of domain name");
    }

    // Suspicious keywords
    if (url.match(/free|login|verify|gift|win/i)) {
        risk++;
        reasons.push("Contains suspicious keywords");
    }

    let output = "";

    if (risk === 0) {
        output = "<p class='safe'>🟢 SAFE URL</p>";
    } 
    else if (risk <= 2) {
        output = "<p class='warning'>🟡 SUSPICIOUS URL</p>";
    } 
    else {
        output = "<p class='danger'>🔴 DANGEROUS URL</p>";
    }

    if (reasons.length > 0) {
        output += "<ul>";
        reasons.forEach(reason => {
            output += `<li>${reason}</li>`;
        });
        output += "</ul>";
    }

    result.innerHTML = output;
}

function resetAll() {
    document.getElementById("urlInput").value = "";
    document.getElementById("result").innerHTML = "";
}

function clearResult() {
    document.getElementById("result").innerHTML = "";
}

