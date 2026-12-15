const BASE_URL = "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/music-bshmkns?populate=*`
const API_TOKEN =
    "75c9853e65374196565f9f619d08b4b07d1455559341ac71409db0a3b1f354c59fe741f8520bbefc2b198e0510b64d171fbfedefd782a7042bf5a437c3482c025dab91204d4ff47aca05dc793285ebc20309c74d730d62e28bcc919093fc63a34b324621b338feeea7b2c51653883322f10f5549cf461096fc9d5e2a1cf00aff"

const statusEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")


function formatDate(value) {
    if (!value) return "Дата неизвестна"
    const date = new Date(value)
    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString("ru-RU")
}


function getCoverUrl(cover) {
    const media = Array.isArray(cover) ? cover[0] : cover
    const url = media?.formats?.medium?.url ?? media?.url
    if (!url) return "https://placehold.co/400x180?text=No+cover"
    return url.startsWith("http") ? url : `${BASE_URL}${url}`
}

function createCard(item) {
    const { title, author, genre, cover, release, rating, source, fileFormat } =
        item

    return `
        <article class="card">
            <img
                class="card__image"
                src="${getCoverUrl(cover)}"
                alt="${title ?? "Без названия"}" />
            <div class="card__body">
                <h2 class="card__title">${title ?? "Без названия"}</h2>
                <p class="card__author">${author ?? "Неизвестный автор"}</p>
                <p class="card__meta">${genre ?? "—"} · ${formatDate(release)} · ${source ?? "—"}</p>
                <div class="card__footer">
                    <span class="card__rating">Рейтинг: ${rating ?? "—"}</span>
                    <span class="card__format">${fileFormat ?? "—"}</span>
                </div>
            </div>
        </article>
    `
}

async function loadMusic() {
    try {
        statusEl.textContent = "Загрузка..."
        statusEl.classList.remove("status--error")

        const res = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`,
            },
        })

        
        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }

        const json = await res.json()
        console.log(json) 

        const { data } = json
        cardsEl.innerHTML = data.map(createCard).join("")
        statusEl.textContent = ""
    } catch (error) {
        console.error(error)
        statusEl.textContent = `Не удалось загрузить данные: ${error.message}`
        statusEl.classList.add("status--error")
    }
}

loadMusic()