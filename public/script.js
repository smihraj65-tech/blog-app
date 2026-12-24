const API_BASE = '/api';

const blogForm = document.getElementById('blogForm');
const blogsList = document.getElementById('blogsList');
const statusMsg = document.getElementById('statusMsg');

async function loadBlogs() {
  const res = await fetch(`${API_BASE}/blogs`);
  const blogs = await res.json();
  blogsList.innerHTML = '';
  blogs.forEach((blog) => renderBlog(blog));
}

function renderBlog(blog) {
  const card = document.createElement('div');
  card.className = 'blog-card';

  const header = document.createElement('div');
  header.className = 'blog-header';
  header.innerHTML = `<span>${escapeHtml(blog.title)}</span><button class="toggle-btn">+</button>`;

  const body = document.createElement('div');
  body.className = 'blog-body';
  body.innerHTML = `
    <div class="blog-author">Author - ${escapeHtml(blog.author)}</div>
    <div class="blog-content">${escapeHtml(blog.content)}</div>
    <div class="comments-title">Comments</div>
    <form class="comment-form">
      <input type="text" placeholder="Write a comment" required />
      <button type="submit">&#9658;</button>
    </form>
    <div class="comments-container"></div>
  `;

  header.addEventListener('click', () => {
    const isOpen = card.classList.toggle('open');
    header.querySelector('.toggle-btn').textContent = isOpen ? '-' : '+';
  });

  const commentsContainer = body.querySelector('.comments-container');
  (blog.Comments || []).forEach((comment) => renderComment(comment, commentsContainer));

  const commentForm = body.querySelector('.comment-form');
  commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = commentForm.querySelector('input');
    const text = input.value.trim();
    if (!text) return;

    const res = await fetch(`${API_BASE}/blogs/${blog.id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (res.ok) {
      const newComment = await res.json();
      renderComment(newComment, commentsContainer);
      input.value = '';
    }
  });

  card.appendChild(header);
  card.appendChild(body);
  blogsList.appendChild(card);
}

function renderComment(comment, container) {
  const item = document.createElement('div');
  item.className = 'comment-item';
  item.innerHTML = `
    <div class="comment-text">${escapeHtml(comment.text)}</div>
    <button class="delete-btn">&bull; Delete</button>
  `;
  item.querySelector('.delete-btn').addEventListener('click', async () => {
    const res = await fetch(`${API_BASE}/comments/${comment.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      item.remove();
    }
  });
  container.appendChild(item);
}

blogForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const content = document.getElementById('content').value.trim();

  const res = await fetch(`${API_BASE}/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author, content }),
  });

  if (res.ok) {
    const newBlog = await res.json();
    renderBlog(newBlog);
    blogForm.reset();
    statusMsg.textContent = 'Blog post created successfully!';
    setTimeout(() => (statusMsg.textContent = ''), 3000);
  }
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

loadBlogs();
