function mostrarCuenta() {
  if (sessionStorage.getItem("avenc.demo.activa") !== "1") {
    window.location.replace("./index.html");
    return;
  }
  document.body.hidden = false;
}

window.addEventListener("pageshow", mostrarCuenta);
document.querySelector("#salir-demo").addEventListener("click", () => {
  sessionStorage.removeItem("avenc.demo.activa");
  window.location.replace("./index.html");
});
