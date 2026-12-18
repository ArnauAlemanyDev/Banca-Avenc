window.BancaAvencEvents = (function () {
  const buffer = [];

  function logEvent(type, meta) {
    const payload = { type, ...meta };
    buffer.push(payload);
    console.info("[evento de simulación]", payload);
    fetch("/api/events", {
  method: "POST",
  keepalive: true,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ type }),
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  })
  .catch((error) => {
    console.warn("No se pudo registrar el evento:", error.message);
  });
  }

  function getBuffer() {
    return buffer.slice();
  }

  return { logEvent, getBuffer };
})();
