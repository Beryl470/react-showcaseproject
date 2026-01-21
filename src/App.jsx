import React, { useState } from 'react';
import './App.css'; 

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const handleAddProject = (event) => {
    event.preventDefault(); 
    
    const titleInput = event.target.elements.title;
    const descriptionInput = event.target.elements.description;
    
    const newProject = {
      id: Date.now(), 
      title: titleInput.value,
      description: descriptionInput.value,
    };

    setProjects([...projects, newProject]);
    
    titleInput.value = '';
    descriptionInput.value = '';
  };

  const handleDeleteProject = (idToDelete) => {
    setProjects(projects.filter(project => project.id !== idToDelete));
  };

  return (
    <div className="App">
      {}
      <header>
        <h1>Showcase App</h1>
      </header>

      <main className="container">
        {}
        <section className="add-project-form">
          <h2>Add Project</h2>
          {}
          <form onSubmit={handleAddProject}>
            <input type="text" name="title" placeholder="Title" required />
            <textarea name="description" placeholder="Description" required></textarea>
            <button type="submit">Add</button>
          </form>
        </section>

        {}
        <section className="project-section">
          <h2>Search Projects</h2>
          {}
          <input 
            type="text" 
            className="search-bar"
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          
          <div className="project-list">
            {
            }
            {projects
              .filter(project =>
                project.title.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map(project => (
                <div key={project.id} className="project-item">
                  <button onClick={() => handleDeleteProject(project.id)}>X</button>
                  <div className="project-details">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </section>
      </main>
    </div>
  );
}
export default App;