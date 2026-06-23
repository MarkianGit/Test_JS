fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(users => {
        const container = document.getElementById('users');
        users.forEach(user => {
            const userBlock = document.createElement('div');
            
            userBlock.className = 'user-block';
            
            userBlock.innerHTML = `
            <div class="users-info">
                <h3> ID: ${user.id}</h3>
                 <p>Name: ${user.name}</p>
            </div>
            <a href="../user-details/user-details.html?id=${user.id}" class="details-btn">View Details</a>
            `;
            container.appendChild(userBlock);
        })
    })
