(function () {
  const setFavicon = (isDark) => {
    let link = document.querySelector("link[rel='icon']");

    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    const version = new Date().getTime();

    link.href = isDark
      ? `imagenes/favicon-dark2.png?v=${version}`
      : `imagenes/favicon-light2.png?v=${version}`;
  };

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // Ejecutar después de que todo cargue
  window.addEventListener("load", () => {
    setFavicon(mediaQuery.matches);
  });

  mediaQuery.addEventListener("change", (e) => {
    setFavicon(e.matches);
  });
})();