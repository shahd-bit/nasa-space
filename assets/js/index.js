const dateInput = document.getElementById("apod-date-input");
const dateText = document.getElementById("dateText");
const loadButton = document.getElementById("load-button"); 

function getNews(date = "") {
  let url =
    "https://api.nasa.gov/planetary/apod?api_key=Rrrza6fK8rRDuIyFczfmfCt24lqKwdeF8aGmLsOc";

  if (date) {
    url += `&date=${date}`;
  }

  const req = new XMLHttpRequest();
  req.open("GET", url);
  req.send();

  req.addEventListener("load", function () {
    if (req.status === 200) {
      const PLANET = JSON.parse(req.response);
      DISPLAYpro(PLANET);
    } else {
      console.error("Error fetching APOD");
    }
  });
}

function DISPLAYpro(data) {
  let blackbox = `
      <div class="xl:col-span-2">
        <div class="relative rounded-2xl overflow-hidden h-[400px] bg-slate-800/50">
          ${
            data.media_type === "image"
              ? `<img class="w-full h-full object-cover" src="${data.url}" alt="${data.title}">`
              : `<iframe class="w-full h-full" src="${data.url}" frameborder="0" allowfullscreen></iframe>`
          }
        </div>
      </div>

      <div class="space-y-4">
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
          <h3 class="text-2xl font-semibold mb-3">${data.title}</h3>

          <p class="text-sm text-slate-400 mb-4">
            <i class="far fa-calendar mr-2"></i>${data.date}
          </p>

          <p class="text-slate-300 leading-relaxed mb-4">
            ${data.explanation}
          </p>

          ${
            data.copyright
              ? `<p class="text-xs text-slate-400 italic">&copy; ${data.copyright}</p>`
              : ""
          }
        </div>
      </div>
    </div>
  `;

  document.getElementById("PLANT").innerHTML = blackbox;
}

dateInput.addEventListener("change", function () {
  dateText.textContent = this.value;
});

loadButton.addEventListener("click", function() {
    getNews(dateInput.value); 
});
