// JavaScript for Comment Interaction
document.getElementById('post-comment').addEventListener('click', function () {
    const comment = document.getElementById('comment-input').value;
    if (comment) {
        alert('Your comment has been posted!');
        document.getElementById('comment-input').value = ''; // Clear input field
    } else {
        alert('Please enter a comment!');
    }
});
