import { getSteps, deleteStep, getFoodEntries, deleteFoodEntry } from '../services/storage';

interface Props {
  onDelete: () => void;
}

export default function DataTables({ onDelete }: Props) {
  const steps = getSteps().slice(0, 20);
  const food = getFoodEntries().slice(0, 20);

  function delStep(id: string) {
    deleteStep(id);
    onDelete();
  }
  function delFood(id: string) {
    deleteFoodEntry(id);
    onDelete();
  }

  return (
    <section className="card">
      <h2>📋 Recent Data</h2>

      <h3>Step Entries</h3>
      {steps.length === 0 ? (
        <p className="empty">No step entries yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Steps</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s) => (
                <tr key={s.id}>
                  <td>{s.date}</td>
                  <td>{s.steps.toLocaleString()}</td>
                  <td>
                    <button className="btn-danger" onClick={() => delStep(s.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginTop: '1.5rem' }}>Food Entries</h3>
      {food.length === 0 ? (
        <p className="empty">No food entries yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Meal</th>
                <th>Food</th>
                <th>Serving</th>
                <th>Cal</th>
                <th>Prot</th>
                <th>Carbs</th>
                <th>Fat</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {food.map((f) => (
                <tr key={f.id}>
                  <td>{f.date}</td>
                  <td>{f.meal}</td>
                  <td>{f.foodName}</td>
                  <td>{f.servingAmount}{f.servingUnit}</td>
                  <td>{f.calories}</td>
                  <td>{f.protein}g</td>
                  <td>{f.carbs}g</td>
                  <td>{f.fat}g</td>
                  <td>
                    <button className="btn-danger" onClick={() => delFood(f.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
