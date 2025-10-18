import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-6 text-center text-sm" style={{ backgroundColor: '#000000', color: '#ffffeb' }}>
      <p>
        © 2025 Digitalyz. All rights reserved. {" "}
        <span className="whitespace-nowrap sm:whitespace-normal">
          Built with passion for excellence.
        </span>
      </p>
    </footer>
  );
};

export default Footer;


