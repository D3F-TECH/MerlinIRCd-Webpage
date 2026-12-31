
import React from 'react';
import './VibeFooter.css';

const MERLINVibeFooter = () => {
  return (
    <footer className="MERLIN-vibe-footer">
      <div className="MERLIN-vibe-footer__content">
        <div className="MERLIN-vibe-footer__divider" />

        <div className="MERLIN-vibe-footer__extra">
          <div className="MERLIN-vibe-footer__title">
            MERLIN IRCd
          </div>

          <p className="MERLIN-vibe-footer__text">
            Internet Relay Chat Daemon
          </p>

          <p className="MERLIN-vibe-footer__vibe">
            © {new Date().getFullYear()} MerlinIRCd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default MERLINVibeFooter;
