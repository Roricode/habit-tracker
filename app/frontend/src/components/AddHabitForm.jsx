import { useState } from 'react';

function AddHabitForm({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Le nom est obligatoire.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onAdd(name.trim(), description.trim() || undefined);
      setName('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="add-habit-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Ajouter une habitude</h2>
      <div className="form-row">
        <div className="form-field">
          <input
            type="text"
            placeholder="Ex : Boire 2L d'eau, Méditer 10 min..."
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            className={error ? 'input-error' : ''}
            maxLength={100}
            aria-label="Nom de l'habitude"
          />
          {error && <span className="field-error">{error}</span>}
        </div>
        <input
          type="text"
          placeholder="Description (facultatif)"
          value={description}
          onChange={e => setDescription(e.target.value)}
          maxLength={200}
          aria-label="Description de l'habitude"
        />
        <button type="submit" disabled={submitting} className="btn-add">
          {submitting ? '...' : '+ Ajouter'}
        </button>
      </div>
    </form>
  );
}

export default AddHabitForm;
