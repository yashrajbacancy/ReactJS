import React from 'react';
import StarIcon from './star.svg';

const App = () => {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
            <h1>SVG Rendering in Webpack Demo</h1>
            <p>Below is an SVG rendered as a React component using @svgr/webpack:</p>
            <StarIcon width={120} height={120} fill="#f39c12" />
        </div>
    );
};

export default App;
