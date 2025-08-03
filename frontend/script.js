const apiUrl = 'http://localhost:27017/users';

async function fetchUsers() {
  const res = await fetch(apiUrl);
  const users = await res.json();
  const userList = document.getElementById('userList');
  userList.innerHTML = '';
  users.forEach(user => {
    const div = document.createElement('div');
    div.className = 'user';
    div.innerHTML = `
      <strong>${user.name}</strong> (${user.age}) - ${user.email}
      <button onclick="deleteUser('${user._id}')">Delete</button>
      <button onclick="editUser('${user._id}', '${user.name}', '${user.email}', ${user.age})">Edit</button>
    `;
    userList.appendChild(div);
  });
}

async function addUser() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const age = parseInt(document.getElementById('age').value);

  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, age })
  });

  fetchUsers();
}

async function deleteUser(id) {
  await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
  fetchUsers();
}

function editUser(id, name, email, age) {
  document.getElementById('name').value = name;
  document.getElementById('email').value = email;
  document.getElementById('age').value = age;
  document.querySelector('button').textContent = "Update User";
  document.querySelector('button').onclick = async () => {
    await fetch(`${apiUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        age: parseInt(document.getElementById('age').value)
      })
    });
    fetchUsers();
    document.querySelector('button').textContent = "Add User";
    document.querySelector('button').onclick = addUser;
  };
}

fetchUsers();
