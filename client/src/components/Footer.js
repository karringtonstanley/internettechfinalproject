import React from 'react';
// footer for the website
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-title">Auto Parts Marketplace</div> 
          <div className="footer-sub">
            Buy and Sell your Car Parts Today!
          </div>
        </div>
        <div className="footer-right">
          <span>© {new Date().getFullYear()}</span>
          <span className="dot">•</span>
          <span>Demo</span>
        </div>
      </div>
    </footer>
  );
}
