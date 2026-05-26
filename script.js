
async function generateReport() {

    const description = document.getElementById('description').value;

    const scope = document.querySelector('input[name="scope"]:checked').value;

    const selected = [];

    document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        selected.push(cb.value);
    });

    if(description.trim() === ""){
        alert("Please enter a business description.");
        return;
    }

    if(selected.length === 0){
        alert("Please select at least one analysis.");
        return;
    }

    document.getElementById("loading").style.display = "block";

    const response = await fetch("http://127.0.0.1:5000/generate", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            description: description,
            scope: scope,
            analyses: selected
        })

    });

    const data = await response.json();

    document.getElementById("loading").style.display = "none";

    document.getElementById("report").innerHTML = `
        <div class="analysis-output">
            ${data.report.replace(/\n/g, "<br>")}
        </div>
    `;
}

window.onscroll = function() {

    const btn = document.getElementById("topBtn");

    if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
