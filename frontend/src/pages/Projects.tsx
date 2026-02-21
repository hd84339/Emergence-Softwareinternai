import React from 'react';

const Projects: React.FC = () => {
    return (
        <div className="glass">
            <h1>Our Projects</h1>
            <p>Explore some of the cutting-edge solutions we've built for our clients.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
                {[1, 2, 3].map((i) => (
                    <div key={i} style={{ padding: '1.5rem', border: '1px solid #30363d', borderRadius: '8px' }}>
                        <h3>Project {i}</h3>
                        <p>A brief description of the amazing features of project {i}.</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
