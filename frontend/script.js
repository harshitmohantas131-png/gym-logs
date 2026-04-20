const BACKEND_URL = 'https://gym-logs-api.onrender.com';

const form = document.getElementById('form');
const list = document.getElementById('list');

async function loadData() {
  const res = await fetch(`${BACKEND_URL}/items`);
  const data = await res.json();

  list.innerHTML = '';

  data.forEach(item => {
    const div = document.createElement('div');

    div.innerHTML = `
      <p>
        ${item.exercise} - ${item.weight}kg x ${item.reps}
        <button onclick="deleteItem(${item.id})">Delete</button>
      </p>
    `;

    list.appendChild(div);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    exercise: exercise.value,
    weight: weight.value,
    reps: reps.value,
    date: date.value
  };

  await fetch(`${BACKEND_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  form.reset();
  loadData();
});

async function deleteItem(id) {
  await fetch(`${BACKEND_URL}/items/${id}`, {
    method: 'DELETE'
  });

  loadData();
}

loadData();