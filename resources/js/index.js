async function fetchData() {
  const ApiData = [];
  try {
    for (let url of magazines) {
      const res = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
          url
        )}`
      );
      ApiData.push(await res.json());
    }

    return feedData(ApiData);
  } catch (error) {
    console.error("Error", error)
  }
}

fetchData();

function feedData(data) {

  let feed = document.getElementById("feed");
  let according = document.createElement("div")

  according.innerHTML = `
  ${data.map((feed, index) => {
    const accordion = `accordion${index}`
    const collapse = `collapse${index}`
    const carousel = `carousel${index}`
    return `
    <div class="accordion mt-4 mb-4" id="${accordion}">
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#${collapse}" aria-expanded="${index ? "true" : "false"}" aria-controls="${collapse}">
          ${feed.feed.title}
        </button>
      </h2>
      <div id="${collapse}" class="accordion-collapse collapse ${index == 0 ? "show" : "" }" data-bs-parent="#${accordion}">
        <div class="accordion-body">
          <div id="${carousel}" class="carousel slide">
            <div class="carousel-inner">
            ${feed.items.map((item, index) => {
              return `
              <div class="carousel-item ${index === 0 ? "active" : ""}">
                <a href = ${item.link} target = "_blank" ><img src=${item.enclosure.link} class="d-block carousel-img  w-100" alt="img"></a>
                <div class = "pt-2 pb-2">
                  <h3 class = "carousel-heading">${item.title}</h3>
                  <div>
                  <p class = "authNameDate">${item.author} <span>${new Date(item.pubDate).toLocaleDateString('en-us')}</span></p>
                  <p>${item.content}</p>
                  </div>
                </div>
              </div>
              `
            }).join("")}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#${carousel}" data-bs-slide="prev">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#${carousel}" data-bs-slide="next">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
    `
  }).join("")}
  `

  feed.append(according)  
}
