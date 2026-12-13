function renderBlogCard(post) {
  const card = document.createElement('article');
  card.className = post.featured ? 'blog-card blog-card-featured' : 'blog-card';

  const cover = document.createElement('img');
  cover.className = 'blog-card-cover';
  cover.src = post.cover;
  cover.alt = post.coverAlt || '';
  cover.loading = 'lazy';
  card.append(cover);
  if (post.featured) {
    const featuredLabel = document.createElement('span');
    featuredLabel.className = 'blog-card-featured-label';
    featuredLabel.textContent = 'Featured';
    card.append(featuredLabel);
  }

  const content = document.createElement('div');
  content.className = 'blog-card-content';
  const meta = document.createElement('div');
  meta.className = 'blog-card-meta';
  const category = document.createElement('span');
  category.textContent = post.category;
  const state = document.createElement('span');
  state.textContent = post.dateDisplay || (post.url ? 'Article' : 'Coming soon');
  meta.append(category, state);
  const title = document.createElement('h3');
  title.textContent = post.title;
  const summary = document.createElement('p');
  summary.textContent = post.summary;
  const action = document.createElement(post.url ? 'a' : 'span');
  action.className = post.url ? 'arrow-link blog-card-action' : 'blog-card-upcoming';
  action.textContent = post.url ? 'Read article ↗' : 'In the works ✳';
  if (post.url) action.href = post.url;
  content.append(meta, title, summary, action);
  card.append(content);
  return card;
}

document.querySelectorAll('[data-blog-grid]').forEach(grid => {
  const posts = window.NIMISHA_BLOG_POSTS || [];
  const limit = Number(grid.dataset.limit) || posts.length;
  posts.slice(0, limit).forEach(post => grid.append(renderBlogCard(post)));
});

function readingLabel(post) {
  return post.readTime || post.dateDisplay || (post.url ? 'Article' : 'Coming soon');
}

function renderLead(post) {
  const card = document.createElement(post.url ? 'a' : 'article');
  card.className = 'blog-lead-card';
  if (post.url) card.href = post.url;

  const cover = document.createElement('img');
  cover.className = 'blog-lead-cover';
  cover.src = post.cover;
  cover.alt = post.coverAlt || '';
  card.append(cover);

  const body = document.createElement('div');
  body.className = 'blog-lead-body';

  const meta = document.createElement('p');
  meta.className = 'blog-lead-meta';
  const category = document.createElement('span');
  category.textContent = post.category;
  const reading = document.createElement('span');
  reading.textContent = readingLabel(post);
  meta.append(category, reading);

  const title = document.createElement('h3');
  title.textContent = post.title;

  const excerpt = document.createElement('p');
  excerpt.className = 'blog-lead-excerpt';
  excerpt.textContent = post.summary;

  const action = document.createElement('span');
  action.className = post.url ? 'blog-lead-action' : 'blog-card-upcoming';
  if (post.url) {
    action.append('Read piece');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    action.append(arrow);
  } else {
    action.textContent = 'In the works ✳';
  }

  body.append(meta, title, excerpt, action);
  card.append(body);
  return card;
}

function renderStackRow(post) {
  const row = document.createElement(post.url ? 'a' : 'article');
  row.className = 'blog-stack-row';
  if (post.url) row.href = post.url;

  const meta = document.createElement('p');
  meta.className = 'blog-stack-meta';
  const category = document.createElement('span');
  category.textContent = post.category;
  meta.append(category);
  const reading = readingLabel(post);
  if (reading) {
    const dot = document.createElement('span');
    dot.className = 'blog-stack-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.textContent = '·';
    const time = document.createElement('span');
    time.className = 'blog-stack-time';
    time.textContent = reading;
    meta.append(dot, time);
  }

  const title = document.createElement('h3');
  title.className = 'blog-stack-title';
  title.textContent = post.title;

  const summary = document.createElement('p');
  summary.className = 'blog-stack-summary';
  summary.textContent = post.summary;

  const mark = document.createElement('span');
  mark.className = 'blog-stack-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = post.url ? '↗' : '✳';

  row.append(meta, title, summary, mark);
  return row;
}

document.querySelectorAll('[data-blog-home]').forEach(root => {
  const posts = window.NIMISHA_BLOG_POSTS || [];
  const limit = Number(root.dataset.limit) || Math.min(posts.length, 4);
  const shown = posts.slice(0, limit);
  const leadSlot = root.querySelector('[data-blog-lead]');
  const stack = root.querySelector('[data-blog-stack]');
  if (!leadSlot || !stack || !shown.length) return;

  const [lead, ...rest] = shown;
  leadSlot.replaceChildren(renderLead(lead));

  const archive = stack.querySelector('[data-blog-archive]');
  rest.forEach(post => {
    const row = renderStackRow(post);
    if (archive) stack.insertBefore(row, archive);
    else stack.append(row);
  });
});
