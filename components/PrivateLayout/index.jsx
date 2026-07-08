import React from 'react';
import Header from '../Header';
import Footer from '../Footer';

function PrivateLayout({ children }) {
  return (
    <div className="app-container">
      <Header />
      
      <main>
        {children} {/* All pages uploads*/}
      </main>
      
      <Footer />
    </div>
  );
}

export default PrivateLayout;