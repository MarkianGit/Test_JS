const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(res => res.json())
    .then(post => {
        document.getElementById('postInfo').innerHTML = `
            <h2>Post #${post.id}: ${post.title}</h2>
            <p style="font-size: 16px; line-height: 1.5;">${post.body}</p>
            <small class="post-meta">User ID: ${post.userId}</small>
        `;
    });

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    .then(res => res.json())
    .then(comments => {
        const commentsContainer = document.getElementById('comments');
        comments.forEach(comment => {
            const commentBlock = document.createElement('div');
            commentBlock.className = 'comment-block';
            commentBlock.innerHTML = `
                <h5>${comment.name}</h5>
                <p style="font-size: 14px;">${comment.body}</p>
                <span class="comment-email">By: ${comment.email}</span>
            `;
            commentsContainer.appendChild(commentBlock);
        });
    });
