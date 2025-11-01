import { useEffect, useRef, useState } from "react";
import "./App.css";

export default function JitsiRoom() {
  const frameRef = useRef(null);
  const apiRef = useRef(null);

  const [joined, setJoined] = useState(false);
  const [room, setRoom] = useState("DemoClase123");
  const [name, setName] = useState("Alumno");

  useEffect(() => () => apiRef.current?.dispose(), []);

  const join = () => {
    if (!window.JitsiMeetExternalAPI) {
      alert("No cargó la API de Jitsi. Revisa el script en index.html");
      return;
    }
    apiRef.current?.dispose();

    apiRef.current = new window.JitsiMeetExternalAPI("meet.jit.si", {
      parentNode: frameRef.current,
      roomName: room,
      width: "100%",
      height: "100%",
      userInfo: { displayName: name },
      configOverwrite: {
        prejoinConfig: { enabled: true },
        disableDeepLinking: true,
      },
    });

    setJoined(true);
  };

  const leave = () => {
    apiRef.current?.dispose();
    apiRef.current = null;
    setJoined(false);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <div className="title">Jitsi Demo</div>
          <div className="subtitle">Entorno de prueba</div>
        </div>
        <div className="actions">
          {!joined ? (
            <button className="btn primary" onClick={join}>Unirme</button>
          ) : (
            <button className="btn ghost" onClick={leave}>Salir</button>
          )}
        </div>
      </header>

      <section className="controls">
        <input
          className="input"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Nombre de la sala"
        />
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
        />
        {!joined ? (
          <button className="btn primary full" onClick={join}>Unirme</button>
        ) : (
          <button className="btn ghost full" onClick={leave}>Salir</button>
        )}
      </section>

      <main className="stage">
        <div className="frame" ref={frameRef} />
      </main>
    </div>
  );
}
