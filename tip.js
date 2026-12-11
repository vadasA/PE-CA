
// ==========================================
// PE-CA – TIPP A NAPRA
// Időjárás + halfaj alapú ajánlórendszer
// ==========================================

(() => {
  "use strict";

  const weatherStatus = document.getElementById("tipWeatherStatus");
  const weatherData = document.getElementById("tipWeatherData");
  const resultContainer = document.getElementById("tipResult");
  const refreshButton = document.getElementById("tipRefreshWeather");
  const fishButtons = document.querySelectorAll(".tip-fish-button");

  if (!weatherStatus || !weatherData || !resultContainer) return;

  let currentFish = "sullo";
  let currentWeather = null;

  // ==========================================
  // KIEGÉSZÍTŐ VÁLASZTÓK LÉTREHOZÁSA
  // ==========================================

  const selectionCard = document.querySelector(".tip-selection-card");

  const extraControls = document.createElement("div");
  extraControls.className = "tip-extra-controls";

  extraControls.innerHTML = `
    <label>
      Víztisztaság
      <select id="tipWaterClarity">
        <option value="clear">Tiszta víz</option>
        <option value="slightly_turbid">Enyhén zavaros víz</option>
        <option value="turbid">Erősen zavaros víz</option>
      </select>
    </label>

    <label>
      Víz típusa
      <select id="tipWaterType">
        <option value="unknown">Nem tudom / egyéb</option>
        <option value="river">Folyó vagy csatorna</option>
        <option value="lake">Tó vagy állóvíz</option>
      </select>
    </label>

    <label>
      Látható kishalraj vagy rablás?
      <select id="tipFishActivity">
        <option value="unknown">Nem figyeltem meg</option>
        <option value="yes">Igen, látható aktivitás</option>
        <option value="no">Nem látható aktivitás</option>
      </select>
    </label>
  `;

  selectionCard.appendChild(extraControls);

  const claritySelect = document.getElementById("tipWaterClarity");
  const waterTypeSelect = document.getElementById("tipWaterType");
  const activitySelect = document.getElementById("tipFishActivity");

  // ==========================================
  // IDŐJÁRÁS LEKÉRÉSE
  // ==========================================

  function loadWeather() {
    weatherStatus.textContent = "Helyadatok lekérése...";
    weatherStatus.classList.remove("tip-error");

    weatherData.innerHTML = "";

    if (!navigator.geolocation) {
      showWeatherError(
        "A böngésző nem támogatja a helymeghatározást."
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        fetchWeather(latitude, longitude);
      },

      error => {
        let message = "Nem sikerült lekérni a helyadatokat.";

        if (error.code === error.PERMISSION_DENIED) {
          message = "A helymeghatározás nincs engedélyezve. Engedélyezd a telefon beállításaiban.";
        }

        if (error.code === error.POSITION_UNAVAILABLE) {
          message = "A jelenlegi helyzet nem állapítható meg.";
        }

        if (error.code === error.TIMEOUT) {
          message = "A helymeghatározás időtúllépés miatt megszakadt.";
        }

        showWeatherError(message);
      },

      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 300000
      }
    );
  }

  async function fetchWeather(latitude, longitude) {
    weatherStatus.textContent = "Időjárási adatok betöltése...";

    const url =
      "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      "&current=temperature_2m,relative_humidity_2m," +
      "apparent_temperature,is_day,precipitation,rain," +
      "showers,weather_code,cloud_cover,wind_speed_10m" +
      "&timezone=auto";

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Az időjárási szolgáltatás hibát jelzett.");
      }

      const data = await response.json();

      if (!data.current) {
        throw new Error("Nem érkeztek időjárási adatok.");
      }

      currentWeather = data.current;

      renderWeather(currentWeather);
      renderTip();

    } catch (error) {
      showWeatherError(
        "Nem sikerült betölteni az időjárást. Ellenőrizd az internetkapcsolatot."
      );

      console.error("PE-CA időjárási hiba:", error);
    }
  }

  // ==========================================
  // IDŐJÁRÁS MEGJELENÍTÉSE
  // ==========================================

  function renderWeather(weather) {
    weatherStatus.textContent =
      getWeatherDescription(weather.weather_code) +
      (weather.is_day ? " · Nappal" : " · Éjszaka");

    weatherData.innerHTML = `
      ${weatherItem(
        "🌡️ Hőmérséklet",
        `${Math.round(weather.temperature_2m)} °C`
      )}

      ${weatherItem(
        "💨 Szél",
        `${Math.round(weather.wind_speed_10m)} km/h`
      )}

      ${weatherItem(
        "☁️ Felhőzet",
        `${weather.cloud_cover}%`
      )}

      ${weatherItem(
        "🌧️ Csapadék",
        `${Number(weather.precipitation).toFixed(1)} mm`
      )}
    `;
  }

  function weatherItem(label, value) {
    return `
      <div class="tip-weather-item">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `;
  }

  function showWeatherError(message) {
    weatherStatus.textContent = message;
    weatherStatus.classList.add("tip-error");

    weatherData.innerHTML = "";

    currentWeather = null;
    renderTip();
  }

  function getWeatherDescription(code) {
    if (code === 0) return "Derült idő";
    if ([1, 2].includes(code)) return "Részben felhős idő";
    if (code === 3) return "Borult idő";
    if ([45, 48].includes(code)) return "Ködös idő";
    if ([51, 53, 55].includes(code)) return "Szitálás";
    if ([61, 63, 65].includes(code)) return "Esős idő";
    if ([71, 73, 75].includes(code)) return "Havazás";
    if ([80, 81, 82].includes(code)) return "Zápor";
    if ([95, 96, 99].includes(code)) return "Zivatar";
    return "Változó időjárás";
  }

  // ==========================================
  // KÖRÜLMÉNYEK ÉRTÉKELÉSE
  // ==========================================

  function getConditions() {
    if (!currentWeather) {
      return {
        isDay: true,
        isLowLight: false,
        isCloudy: false,
        temperature: null,
        wind: null
      };
    }

    return {
      isDay: currentWeather.is_day === 1,
      isLowLight:
        currentWeather.is_day === 0 ||
        currentWeather.cloud_cover >= 75,
      isCloudy: currentWeather.cloud_cover >= 75,
      temperature: currentWeather.temperature_2m,
      wind: currentWeather.wind_speed_10m
    };
  }

  // ==========================================
  // AJÁNLÁSOK
  // ==========================================

  const recommendations = {

    sullo: {
      name: "Süllő",
      confidence: "Közepes",

      color(clarity, conditions) {
        if (clarity === "turbid") {
          return {
            main: "Chartreuse, fehér vagy kontrasztos szín",
            alternative: "Narancs vagy pink részletekkel kombinált csali",
            reason: "Erősen zavaros vízben érdemes feltűnőbb, kontrasztosabb színeket kipróbálni."
          };
        }

        if (clarity === "slightly_turbid") {
          return {
            main: "Fehér vagy gyöngyház",
            alternative: "Természetes alapszín kontrasztos hassal",
            reason: "Enyhén zavaros vízben a fehér és a természetes, kontrasztos kombináció jó kiindulópont."
          };
        }

        if (conditions.isLowLight) {
          return {
            main: "Fehér, gyöngyház vagy sötét sziluett",
            alternative: "UV- vagy kontrasztos árnyalat",
            reason: "Gyenge fényviszonyok között ezeket a színeket érdemes elsőként tesztelni."
          };
        }

        return {
          main: "Természetes, áttetsző, ezüstös vagy olívás",
          alternative: "Barnás, kishalat utánzó árnyalat",
          reason: "Tiszta vízben és erős nappali fényben a természetes színek megfelelő kiindulópontok."
        };
      },

      zone(conditions, waterType, activity) {
        if (activity === "yes" || conditions.isLowLight) {
          return {
            main: "Mederél, parti törés és kishalrajok környéke",
            depth: "A fenék mellett, de a vízköz és a sekélyebb réteg is vizsgálandó.",
            reason: "A süllő gyenge fényben és táplálékhalak közelében sekélyebbre is felhúzódhat."
          };
        }

        if (waterType === "river") {
          return {
            main: "Sodrásszél, visszaforgó és kemény meder",
            depth: "Elsősorban fenékközelben, medertöréseknél.",
            reason: "A kemény aljzat, a mélyebb mederszakaszok és az áramlási törések fontos keresési pontok."
          };
        }

        return {
          main: "Kemény, köves meder, medertörés és mélyebb árok",
          depth: "Elsősorban a mederfenék közelében.",
          reason: "A süllő alapvető keresési területe a kemény aljzat és a mélyebb mederszerkezet."
        };
      },

      retrieve(conditions) {
        if (
          conditions.temperature !== null &&
          conditions.temperature <= 10
        ) {
          return {
            speed: "Lassú",
            style: "Rövid emelések, kontrollált süllyesztés és hosszabb szünetek.",
            reason: "Hideg időben kisebb mozdulatokkal és lassabb vezetéssel érdemes kezdeni."
          };
        }

        return {
          speed: "Lassú–közepes",
          style: "Fenékközeli jigelés, rövid emelés, kontrollált süllyesztés.",
          reason: "A fenékkontaktus és a süllyedési szakasz különösen fontos lehet."
        };
      }
    },

    csuka: {
      name: "Csuka",
      confidence: "Közepes",

      color(clarity, conditions) {
        if (clarity === "turbid") {
          return {
            main: "Fehér vagy chartreuse",
            alternative: "Narancs vagy más kontrasztos szín",
            reason: "Zavarosabb vízben a feltűnőbb színek tesztelhetők."
          };
        }

        if (clarity === "slightly_turbid") {
          return {
            main: "Fehér vagy kontrasztos kombináció",
            alternative: "Ezüstös kishalminta",
            reason: "A csali láthatósága és kontrasztja fontos szempont."
          };
        }

        return {
          main: "Természetes kishalminta, ezüstös vagy sügérmintás",
          alternative: "Olívás árnyalat",
          reason: "Tiszta vízben a természetes táplálékhalat utánzó színek jó kiindulópontok."
        };
      },

      zone(conditions, waterType, activity) {
        if (
          conditions.temperature !== null &&
          conditions.temperature >= 25 &&
          conditions.isDay
        ) {
          return {
            main: "Mélyebb, hűvösebb részek, befolyók és törések",
            depth: "A mélyebb vízréteg és a növényzet széle.",
            reason: "Nyári melegben a csuka hűvösebb, mélyebb területekre húzódhat."
          };
        }

        if (activity === "yes" || conditions.isLowLight) {
          return {
            main: "Sekélyebb növényzet, hínárszél és parti öblök",
            depth: "A növényzet széle és a sekélyebb víz.",
            reason: "Hajnalban, alkonyatkor és borult időben sekélyebben is aktív lehet."
          };
        }

        if (waterType === "river") {
          return {
            main: "Lassabb folyású öblök, visszaforgók és parti akadók",
            depth: "Növényzet mellett, takarások közelében.",
            reason: "A csuka jellemzően leshelyekről támad."
          };
        }

        return {
          main: "Hínárszél, növényfoltok, bedőlt fák és akadók",
          depth: "A növényzet széle és a takarások melletti vízréteg.",
          reason: "A csuka gyakran a vízinövényzet és az akadók közelében leselkedik."
        };
      },

      retrieve(conditions) {
        if (
          conditions.temperature !== null &&
          conditions.temperature <= 10
        ) {
          return {
            speed: "Lassú",
            style: "Finom mozdulatok, hosszabb szünetekkel.",
            reason: "Hideg vízben és passzív halnál a lassabb vezetés lehet célszerű."
          };
        }

        return {
          speed: "Lassú–közepes",
          style: "Egyenletes bevontatás rövid megállításokkal.",
          reason: "A növényzet széle és a leshelyek mellett érdemes vezetni. Aktív halnál gyorsítható."
        };
      }
    },

    balin: {
      name: "Balin",
      confidence: "Alacsony–közepes",

      color(clarity, conditions) {
        if (clarity === "turbid" || conditions.isLowLight) {
          return {
            main: "Fehér vagy kontrasztosabb ezüstös",
            alternative: "Élénk részletekkel kombinált csali",
            reason: "Gyenge fényben vagy zavaros vízben a jobb láthatóság lehet a cél."
          };
        }

        return {
          main: "Ezüstös, fehér vagy áttetsző kishal-utánzat",
          alternative: "Keskeny, küszmintás csali",
          reason: "A balin táplálkozásához illeszkedő, keskeny kishal-imitáció jó kiindulópont."
        };
      },

      zone(conditions, waterType, activity) {
        if (activity === "yes") {
          return {
            main: "Látható rablások és kishalrajok környéke",
            depth: "Felszínközelben, a rablási zónán keresztül vezetve.",
            reason: "A balin gyakran a felszín közelében támad kishalrajokra."
          };
        }

        if (waterType === "river") {
          return {
            main: "Sodrásvonal, bukó, kőszórás és hídpillér környéke",
            depth: "Felszínközelben vagy vízközben.",
            reason: "A sodrásvonalak és a kishalrajok környéke fontos keresési terület."
          };
        }

        return {
          main: "Nyílt víz és kishalrajok környéke",
          depth: "Elsősorban felszínközelben, szükség esetén vízközben.",
          reason: "A balin nyílt vízi ragadozó, de nem kizárólag a felszínen táplálkozik."
        };
      },

      retrieve() {
        return {
          speed: "Gyors",
          style: "Gyors, egyenletes bevontatás, stabil csalimunkával.",
          reason: "A balin gyakran gyorsan üldözi a kishalakat. Ha nincs reakció, a mélységet is változtasd."
        };
      }
    }
  };

  // ==========================================
  // TIPP MEGJELENÍTÉSE
  // ==========================================

  function renderTip() {
    const recommendation = recommendations[currentFish];

    if (!recommendation) return;

    const conditions = getConditions();
    const clarity = claritySelect.value;
    const waterType = waterTypeSelect.value;
    const activity = activitySelect.value;

    const color = recommendation.color(clarity, conditions);
    const zone = recommendation.zone(
      conditions,
      waterType,
      activity
    );
    const retrieve = recommendation.retrieve(conditions);

    const weatherNote = currentWeather
      ? `
        <div class="tip-result-section">
          <h3>🌤️ Időjárási értékelés</h3>
          <p>
            ${conditions.isLowLight
              ? "A jelenlegi fényviszonyok gyengébbek, ezért a halak aktivitása és tartózkodási helye eltérhet a világos nappali időszaktól."
              : "A jelenlegi fényviszonyok alapján nappali keresési stratégiával érdemes kezdeni."
            }
          </p>
          <p>
            A levegő hőmérséklete nem azonos a víz hőmérsékletével,
            ezért a hőmérséklet csak tájékoztató jellegű.
          </p>
        </div>
      `
      : `
        <div class="tip-result-section">
          <h3>🌤️ Időjárási értékelés</h3>
          <p>
            Az időjárási adatok jelenleg nem érhetők el.
            Az ajánlás a halfaj és az általad megadott körülmények alapján készült.
          </p>
        </div>
      `;

    resultContainer.innerHTML = `
      <h2>🎯 ${recommendation.name} – mai ajánlás</h2>

      <div class="tip-result-section">
        <h3>🎨 Ajánlott gumihalszín</h3>

        <p class="tip-highlight">
          ${color.main}
        </p>

        <p>
          ${color.reason}
        </p>

        <p>
          <strong>Alternatíva:</strong>
          ${color.alternative}
        </p>
      </div>

      <div class="tip-result-section">
        <h3>📍 Hol keresd a halat?</h3>

        <p class="tip-highlight">
          ${zone.main}
        </p>

        <p>
          <strong>Vízréteg:</strong>
          ${zone.depth}
        </p>

        <p>
          ${zone.reason}
        </p>
      </div>

      <div class="tip-result-section">
        <h3>🎣 Húzási sebesség és technika</h3>

        <p class="tip-highlight">
          ${retrieve.speed}
        </p>

        <p>
          ${retrieve.style}
        </p>

        <p>
          ${retrieve.reason}
        </p>
      </div>

      ${weatherNote}

      <div class="tip-result-section">
        <h3>📊 Az ajánlás bizonyossága</h3>

        <span class="tip-confidence">
          ${recommendation.confidence}
        </span>

        <p>
          Ez kiinduló ajánlás, nem garantált fogási eredmény.
          A helyi körülmények és a halak aktuális viselkedése
          felülírhatják.
        </p>
      </div>

      <div class="tip-disclaimer">
        Az ajánlások a PE-CA horgászati tudásbázisában
        összegyűjtött információkra épülnek.
        A felhőzet a fényviszonyok becslésére használható,
        de nem mutatja meg a víz tisztaságát.
        A levegő hőmérséklete pedig nem helyettesíti
        a vízhőmérséklet mérését.
      </div>
    `;
  }

  // ==========================================
  // ESEMÉNYKEZELŐK
  // ==========================================

  fishButtons.forEach(button => {
    button.addEventListener("click", () => {
      fishButtons.forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");

      currentFish = button.dataset.fish;

      renderTip();
    });
  });

  claritySelect.addEventListener("change", renderTip);
  waterTypeSelect.addEventListener("change", renderTip);
  activitySelect.addEventListener("change", renderTip);

  refreshButton?.addEventListener("click", loadWeather);

  // ==========================================
  // INDÍTÁS
  // ==========================================

  renderTip();
  loadWeather();

})();
