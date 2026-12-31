import React from "react";
import "./CSS/Protocol.css";

import ProtocolDiagram from "./ProtocolDiagram.jsx";
import ProtocolSpecs from "./ProtocolSpecs.jsx";
import ProtocolMessages from "./ProtocolMessages.jsx";
import ProtocolHero from "./ProtocolHero.jsx";
function Protocol() {
  return (
    <main id="protocol" className="protocol-page">

      <section className="protocol-container">
<ProtocolHero />

<ProtocolSpecs  />

<ProtocolMessages />

<ProtocolDiagram />

      </section>
    </main>
  );
}

export default Protocol;
