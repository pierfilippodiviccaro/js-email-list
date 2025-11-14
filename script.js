const url = "https://flynn.boolean.careers/exercises/api/random/mail"
const ul = document.querySelector("ul");
for (let i = 0; i < 10; i++) {
    axios.get(url).then(function (resp) {
        const randomMail = resp.data.response;
        const li = document.createElement("li");
        li.innerText = randomMail;
        ul.appendChild(li);
    });
}

