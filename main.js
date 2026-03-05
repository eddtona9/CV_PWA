//cargar el Service Worker
if ("serviceWorker" in navigator) {
  console.log("Service Worker es compatible");

  // Registrar el Service Worker
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) =>
        console.log(
          "Service Worker registrado con éxito: (Scope: " + reg.scope + ")",
        ),
      )
      .catch((err) =>
        console.log("Error al registrar el Service Worker: " + err),
      );
  });
} else {
  console.log("Service Worker no es compatible");
}
