const API_URL = '/api/workouts';

async function loadWorkouts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const table = document.getElementById('workoutTable');
  table.innerHTML = '';

  data.forEach(w => {
    table.innerHTML += `
      <tr>
        <td>${w.name}</td>
        <td>${w.duration}</td>
        <td>${w.calories}</td>
        <td>
          <button onclick="editWorkout('${w._id}', '${w.name}', ${w.duration}, ${w.calories})"> Edit</button>
          <button class="delete" onclick="deleteWorkout('${w._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function addOrUpdateWorkout() {
  const id = document.getElementById('workoutId').value;
  const name = document.getElementById('name').value;
  const duration = document.getElementById('duration').value;
  const calories = document.getElementById('calories').value;

  const data = { name, duration, calories };

  if (!name || !duration || !calories) {
    alert('Please fill all fields');
    return;
  }

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
  }

  resetForm();
  loadWorkouts();
}

function editWorkout(id, name, duration, calories) {
  document.getElementById('workoutId').value = id;
  document.getElementById('name').value = name;
  document.getElementById('duration').value = duration;
  document.getElementById('calories').value = calories;
}

async function deleteWorkout(id) {
  if (confirm('Are you sure to delete this workout?')) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadWorkouts();
  }
}

function resetForm() {
  document.getElementById('workoutId').value = '';
  document.getElementById('name').value = '';
  document.getElementById('duration').value = '';
  document.getElementById('calories').value = '';
}

loadWorkouts();
