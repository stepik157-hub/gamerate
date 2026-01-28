function sendComment() {
    const text = document.getElementById("commentText").value;

    fetch("/comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    }).then(() => {
        document.getElementById("commentText").value = "";
        loadComments();
    });
}

function loadComments() {
    fetch("/comments")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("commentsList");
            list.innerHTML = "";
            data.forEach(c => {
                const div = document.createElement("div");
                div.className = "comment";
                div.innerText = c.text;
                list.appendChild(div);
            });
        });
}

loadComments();
