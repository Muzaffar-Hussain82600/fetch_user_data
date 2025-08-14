function fetchUsers(){
  const userList = document.getElementById('user-list'); 
  const errorMessage = document.getElementById('error-message');
  userList.innerHTML = ''; // Clear previous user list
  errorMessage.textContent = ''; // Clear previous error message
fetch('https://jsonplaceholder.typicode.com/users')
.then(response => { 
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
})
.then(users => {
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
           <p><strong>Name:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
              <p><strong>Phone:</strong> ${user.phone}</p>
             
        `;
        userList.appendChild(userCard);
    });
})
.catch(error => {
   errorMessage.textContent = 'Failed to fetch user data. Please check your connection.';
      console.error('Fetch error:', error);
});
}
// Auto-fetch on page load
window.onload = fetchUsers;

