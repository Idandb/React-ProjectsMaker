import AddProject from './AddProject';
import List from './List';
import React,{useState,useRef} from 'react';

function App() {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setProjects] = useState([]);
  const [isAddingProject, setProjects] = useState([]);
  return (
    <div>
      <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1>
      <List />
</div>>
  );
}

export default App;
