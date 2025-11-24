import React, { useState } from 'react';

    // crée un composant de liste de tâches
const Todolist = () => {
    // état pour l'entrée de tâche et la liste des tâches
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
    // état pour savoir si le formulaire a été soumis
    const [submitted, setSubmitted] = useState(false);
    // fonction pour supprimer une tâche par son index
    const handleDelete = (index) => {
    // crée une copie, supprime l'élément avec splice(), puis met à jour l'état
    const updated = [...tasks];
    updated.splice(index, 1);
    setTasks(updated);
    // met à jour `submitted` selon le nombre de tâches restantes
    setSubmitted(updated.length > 0);
  };
    // fonction pour gérer la soumission du formulaire
    const handleSubmit = (e) => {
    // empêche le comportement par défaut de soumission du formulaire
    e.preventDefault();
    // n'ajoute que des tâches non vides
    if (task.trim() !== '') {
      setTasks([...tasks, task.trim()]);
    // efface le champ de saisie
        setTask('');
    // met "submitted" à "true" pour afficher la liste
        setSubmitted(true);
    }
  };

  return (
    // conteneur principal
    <div style={{ textAlign: 'center' }}>
      <h2>Todo List</h2>
      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <div style={{ marginBottom: 8 }}>
          <label htmlFor="task" style={{ display: 'block', marginBottom: 4 }}>Nouvelle tâche</label>
          <input
            id="task"
            type="text"
            value={task}
            onChange={e => setTask(e.target.value)}
            required
            style={{ width: 240 }}
            placeholder='Entrez une tâche'
          />
        </div>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <button type="submit">Ajouter</button>
        </div>
        </form>
        {/* afficher la liste des tâches si le formulaire a été soumis et qu'il y a des tâches */}
        {submitted && tasks.length > 0 && (
        <div style={{ marginTop: 12, textAlign: 'left', display: 'inline-block' }}>
          <h3>Liste des tâches :</h3>
            <ul>
                {/* parcourt les tâches et affiche chacune avec un bouton de suppression */}
              {tasks.map((t, index) => (
                // élément de liste avec tâche et bouton de suppression
                <li key={index}>
                {/* affiche le texte de la tâche */}
                  {t}
                {/* bouton pour supprimer la tâche */}
                  <button onClick={() => handleDelete(index)} style={{ marginLeft: 8 }}>Supprimer</button>
                </li>
              ))}
            </ul>
        </div>
      )}
    </div>
  );
}
// exporte le composant Todolist
export default Todolist;