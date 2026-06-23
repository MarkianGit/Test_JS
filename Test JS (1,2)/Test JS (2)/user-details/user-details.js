const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');

function parseUserDetails(obj) {
    let html = '<ul>';
    for (let key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            html += `<li><strong>${key}:</strong> ${parseUserDetails(obj[key])}</li>`;
        } else {
            html += `<li><strong>${key}:</strong> ${obj[key]}</li>`;
        }
    }
    html += '</ul>';
    return html;
}

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res => res.json())
    .then(user => {
        document.getElementById('userInfo').innerHTML = `<h2>${user.name} (Details)</h2>` + parseUserDetails(user);
    });

document.getElementById('showPostsBtn').addEventListener('click', function() {
    this.style.display = 'none';
    
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        .then(res => res.json())
        .then(posts => {
            const postsContainer = document.getElementById('posts');
            posts.forEach(post => {
                const postBlock = document.createElement('div');
                postBlock.className = 'post-block';
                postBlock.innerHTML = `
                    <h4>${post.title}</h4>
                    <a href="../post-details/post-details.html?id=${post.id}" class="post-btn">Read Post</a>
                `;
                postsContainer.appendChild(postBlock);
            });
        });
});
