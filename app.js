// Főoldal JS
const cinemaSelect = document.getElementById('cinemaSelect');
const screeningTable = document.getElementById('screeningTable');

if (cinemaSelect && screeningTable) {
    const screenings = [
        { cinema: "Cinema City Allee", movie: "Deadpool és Rozsomák", time: "18:30", category: "Akció" },
        { cinema: "Cinema City Allee", movie: "Jó szerencse", time: "20:00", category: "Vígjáték" },
        { cinema: "Cinema City Allee", movie: "Családi terápia", time: "16:00", category: "Vígjáték" },
        { cinema: "Cinema City Allee", movie: "Vadászat után", time: "15:30", category: "Dráma" },
        { cinema: "Cinema City Allee", movie: "Svéd torpedó", time: "13:00", category: "Sport" },
        { cinema: "Cinema City Aréna", movie: "Jó szerencse", time: "21:00", category: "Vígjáték" },
        { cinema: "Cinema City Aréna", movie: "Svéd torpedó", time: "14:00", category: "Sport" },
        { cinema: "Cinema City Aréna", movie: "Deadpool és Rozsomák", time: "20:30", category: "Akció" },
        { cinema: "Cinema City Aréna", movie: "Vadászat után", time: "16:00", category: "Dráma" },
        { cinema: "Cinema City Aréna", movie: "Svéd torpedó", time: "11:00", category: "Sport" },
        { cinema: "Cinema City Duna Plaza", movie: "Fekete Telefon 2.", time: "21:15", category: "Horror" },
        { cinema: "Cinema City Duna Plaza", movie: "Családi terápia", time: "17:30", category: "Vígjáték" },
        { cinema: "Cinema City Duna Plaza", movie: "Deadpool és Rozsomák", time: "20:00", category: "Akció" },
        { cinema: "Cinema City Duna Plaza", movie: "Jó szerencse", time: "18:00", category: "Vígjáték" },
        { cinema: "Cinema City Duna plaza", movie: "Vadászat után", time: "15:30", category: "Dráma" },
        { cinema: "Cinema City Westend", movie: "Svéd torpedó", time: "14:00", category: "Sport" },
        { cinema: "Cinema City Westend", movie: "Vadászat után", time: "17:00", category: "Dráma" },
        { cinema: "Cinema City Westend", movie: "Jó szerencse", time: "20:00", category: "Vígjáték" },
        { cinema: "Cinema City Westend", movie: "Svéd torpedó", time: "19:00", category: "Sport" },
        { cinema: "Cinema City Westend", movie: "Deadpool és Rozsomák", time: "19:30", category: "Akció" },
        { cinema: "Cinema City Westend", movie: "Vadászat után", time: "17:00", category: "Dráma" },
        { cinema: "Cinema City Campona", movie: "Jó szerencse", time: "15:00", category: "Vígjáték" },
        { cinema: "Cinema City Campona", movie: "Deadpool és Rozsomák", time: "19:30", category: "Akció" },
        { cinema: "Cinema City Campona", movie: "Családi terápia", time: "16:30", category: "Vígjáték" },
    ];

    function showScreenings() {
        const selectedCinema = cinemaSelect.value;
        const tbody = screeningTable.querySelector('tbody');
        tbody.innerHTML = '';

        let filtered;
        if (selectedCinema === "Összes") {
            filtered = screenings;
        } else {
            filtered = screenings.filter(s => s.cinema === selectedCinema);
        }

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4">Nincs vetítés ebben a moziban.</td></tr>`;
        } else {
            filtered.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.cinema}</td>
                    <td>${item.movie}</td>
                    <td>${item.time}</td>
                    <td>${item.category}</td>
                `;
                tbody.appendChild(row);
            });
        }

        const countDiv = document.getElementById('cinemaCount');
        if (countDiv) countDiv.textContent = `Találatok: ${filtered.length}`;
    }

    const headers = screeningTable.querySelectorAll('th');
    headers.forEach((th, index) => {
        th.addEventListener('click', () => {
            let key;
            switch (index) {
                case 0: key = 'cinema'; break;
                case 1: key = 'movie'; break;
                case 2: key = 'time'; break;
                case 3: key = 'category'; break;
                default: key = 'cinema';
            }

            screenings.sort((a, b) => a[key].localeCompare(b[key]));
            showScreenings();
        });
    });

    cinemaSelect.addEventListener('change', showScreenings);

    showScreenings();
}
// Kategóriák oldal JS

const categoryLinks = document.querySelectorAll('.category-list a');
const movies = document.querySelectorAll('.movie');
const movieCount = document.getElementById('movieCount');

if (categoryLinks.length > 0 && movies.length > 0 && movieCount) {

  let visibleMovies = movies.length;
  movieCount.textContent = visibleMovies;

  categoryLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      const selectedCat = link.textContent.trim();

      let count = 0;

      movies.forEach(movie => {
        if (selectedCat === "Összes" || movie.dataset.cat === selectedCat) {
          movie.style.display = "block";
          count++;
        } else {
          movie.style.display = "none";
        }
      });

      movieCount.textContent = count;

      categoryLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// Filmlista és Kedvencek oldal JS
const filmek = [
      { cim: "Bekövet a halál", kat: "Horror", ev: 2024 },
      { cim: "Családi terápia", kat: "Vígjáték", ev: 2023 },
      { cim: "Diplo, a kis dínó", kat: "Családi", ev: 2023 },
      { cim: "The Housemaid", kat: "Horror", ev: 2022 },
      { cim: "Csak lélegezz", kat: "Akció", ev: 2024 },
      { cim: "Apáca a városban", kat: "Vígjáték", ev: 2023 },
      { cim: "Hófehérke", kat: "Családi", ev: 2024 },
      { cim: "Woodwalkers", kat: "Akció", ev: 2023 },
      { cim: "Éretlenségi", kat: "Vígjáték", ev: 2024 },
      { cim: "Áradás", kat: "Családi", ev: 2022 },
      { cim: "Farkasember", kat: "Horror", ev: 2023 },
      { cim: "Gengszerzsaruk", kat: "Akció", ev: 2023 },
      { cim: "Until Dawn", kat: "Horror", ev: 2024 },
      { cim: "Egy Minecraft film", kat: "Vígjáték", ev: 2025 },
      { cim: "Páratlan párosok", kat: "Vígjáték", ev: 2022 },
      { cim: "Nosferatu", kat: "Horror", ev: 2024 },
      { cim: "Paddington Peruban", kat: "Családi", ev: 2025 }
    ];

    const tabla = document.getElementById("filmTabla");
    const kereso = document.getElementById("kereso");
    const kategoriavalaszto = document.getElementById("kategoriavalaszto");
    const stat = document.getElementById("statisztika");
    const talalatok = document.getElementById("talalatok");
    const kedvencek = document.getElementById("kedvencekTabla");

    function statisztikaMegjelenit() {
      const map = new Map();
      for (const film of filmek) {
        map.set(film.kat, (map.get(film.kat) || 0) + 1);
      }
      let szoveg = "📊 Kategóriák összesen: ";
      for (const [kat, db] of map) {
        szoveg += `${kat}: ${db} db | `;
      }
      stat.textContent = szoveg.slice(0, -3);
    }

    function kedvencSzamolas(){
      document.getElementById('osszeskedvenc').textContent = kedvencek.querySelectorAll('tbody tr').length;
    }

    function listaFrissit() {
      const keresett = kereso.value.toLowerCase();
      const kategoria = kategoriavalaszto.value;
      const tbody = tabla.querySelector('tbody');
      tbody.innerHTML = '';

      let szamlalo = 0;
      for (const film of filmek) {
        if (
          film.cim.toLowerCase().includes(keresett) &&
          (kategoria === "" || film.kat === kategoria)
        ) {
          const sor = document.createElement("tr");
          if(kedvencek){
              sor.addEventListener('click', (event) => {
                event.preventDefault();

                const row = document.createElement('tr');
                row.addEventListener('click', (event) => {
                  event.preventDefault();
                  row.remove();
                  kedvencSzamolas();
                });
                row.innerHTML = `
                    <td>${film.cim}</td>
                    <td>${film.kat}</td>
                    <td>${film.ev}</td>
                `;
                kedvencek.querySelector('tbody').appendChild(row);

                kedvencSzamolas();
              });
          }
          sor.innerHTML = `<td>${film.cim}</td><td>${film.kat}</td><td>${film.ev}</td>`;
          tbody.appendChild(sor);
          szamlalo++;
        }
      }

      talalatok.textContent = `🎬 ${szamlalo} találat`;

      if (szamlalo === 0) {
        const ures = document.createElement("tr");
        ures.innerHTML = `<td colspan="3">Nincs találat</td>`;
        tbody.appendChild(ures);
      }
    }
// Kapcsolat oldal JS

    function elkuld(){
      const nev = document.getElementById("nev").value;
      document.getElementById("msg").textContent = `Köszönjük az üzenetet, kedves ${nev}!`;
      return false;
    }

    const messageform = document.getElementById("messageform");
    if(messageform){
      messageform.addEventListener("submit", elkuld);
    }

    if(tabla){
      kereso.addEventListener("input", listaFrissit);
      kategoriavalaszto.addEventListener("change", listaFrissit);

      statisztikaMegjelenit();
      listaFrissit();
    }

    // Bejelentkezés
    if(loginBtn){
    document.getElementById("loginBtn").addEventListener("click", () => {
      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();

      if (user === "" || pass === "") {
        alert("Add meg a bejelentkezési adatokat!");
      } else {
        alert("Sikeres bejelentkezés! Üdv, " + user + "!");
      }
    });}