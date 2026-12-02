const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/music-bshmkns?populate=*`
const API_TOKEN= "75c9853e65374196565f9f619d08b4b07d1455559341ac71409db0a3b1f354c59fe741f8520bbefc2b198e0510b64d171fbfedefd782a7042bf5a437c3482c025dab91204d4ff47aca05dc793285ebc20309c74d730d62e28bcc919093fc63a34b324621b338feeea7b2c51653883322f10f5549cf461096fc9d5e2a1cf00aff"

const statusEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")

function createCard() {
    return `        <article class="card">
                    <img
                        class="card__image"
                        src="${cover}"
                        alt="${title}" />
                    <div class="card__body">
                        <h2 class="card__title">${title}</h2>
                        <p class="card__author">${author}</p>
                        <div class="card__footer">
                            <span class="card__rating">Рейтинг: ${rating}</span>
                            <span class="card__format>${fileFormat}</span>
                               </div>
                    </div>
                </article>
                `
}

async function loadmusicbshmkns() {
    try {
        statusEl.textContent = 'Загрузка...'

        const res = await fetch(API_URL, {
    headers: { 
        Authorization: `Bearer ${API_TOKEN}`
    },
})

if (!res.ok) {
    throw new Error(`Ошибка запроса: ${res.status}`)
}

const data = await res.json()

console.log(data)

cardsEl.innerHTML = data.data.map(createCard).join("")
statusEl.textContent = ""
} catch(error) {
    console.error(error)
    statusEl.textContent = `Не удалось загрузить данные: ${error.message}`
    statusEl.classList.add('status--error')
}
}

loadmusicbshmkns()