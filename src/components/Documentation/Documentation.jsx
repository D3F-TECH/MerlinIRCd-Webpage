import { useState } from 'react';

import DocumentationHeader from './Header/Header.jsx';
import DocumentationSidebar from './Sidebar/Sidebar.jsx';
import DocumentationContent from './Content/Content.jsx';

import './css/Documentation.css';

function Documentation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="MERLIN-documentation">

      <DocumentationHeader />

      <div className="MERLIN-documentation-layout">

        <DocumentationSidebar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <main className="MERLIN-documentation-main">
          <DocumentationContent />
        </main>

      </div>

    </section>
  );
}

export default Documentation;