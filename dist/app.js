(() => {
  'use strict';

  const main = document.getElementById('main');
  const projects = window.ROBOTICS_PROJECTS;
  if (!main || !Array.isArray(projects)) return;

  function el(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content !== undefined) item.textContent = content;
    return item;
  }

  function link(href, label, className = 'text-link') {
    const anchor = el('a', className, label);
    anchor.href = href;
    return anchor;
  }

  function cv() {
    const anchor = link('cv.pdf', 'Download CV (PDF)');
    anchor.download = 'Aryan-Kapil-Robotics-CV.pdf';
    return anchor;
  }

  function media(src, alt, width, height) {
    const img = el('img');
    img.src = src;
    img.alt = alt;
    if (width && height) {
      img.width = width;
      img.height = height;
    }
    img.decoding = 'async';
    return img;
  }

  function header(className, eyebrow, title) {
    const head = el('header', className);
    const h1 = el('h1');
    h1.append(title);
    head.append(el('p', 'eyebrow', eyebrow), h1);
    return head;
  }

  function work() {
    const title = document.createDocumentFragment();
    title.append('Selected ', el('em', '', 'work.'));
    const heading = header('page-head', 'PORTFOLIO / ENGINEERING', title);
    const grid = el('div', 'project-grid');
    for (const project of projects) {
      const card = link('#project/' + project.id, '', 'project-card hover-lift');
      const picture = el('div', 'card-media');
      const cover = media(project.cover, '');
      picture.append(cover);
      const copy = el('div', 'card-copy');
      const category = el('p', 'category', project.category);
      const title = el('h2', '', project.title);
      const arrow = el('span', 'card-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      copy.append(category, title, el('p', 'card-summary', project.summary), arrow);
      card.append(picture, copy);
      grid.append(card);
    }
    main.replaceChildren(heading, grid);
  }

  function projectPage(project) {
    const article = el('article', 'detail project-detail');
    const heading = header('detail-head', project.category, project.pageTitle || project.title);
    const projectLinks = el('div', 'project-links');
    for (const item of project.links) {
      projectLinks.append(link(item.href, item.label + ' ↗', 'project-action'));
    }
    heading.append(el('p', 'detail-intro', project.intro), projectLinks);
    const gallery = el('div', 'project-gallery');
    gallery.setAttribute('data-gallery', '');
    gallery.setAttribute('aria-label', project.title + ' gallery');
    for (const slide of project.images) {
      const fig = el('figure');
      const img = media(slide.src, slide.alt, slide.width, slide.height);
      img.loading = 'lazy';
      fig.append(img, el('figcaption', '', slide.caption));
      gallery.append(fig);
    }
    const description = el('div', 'detail-content');
    for (const [title, paragraph] of project.body) {
      const section = el('section', 'project-section');
      section.append(el('h2', '', title), el('p', '', paragraph));
      description.append(section);
    }
    const stack = el('ul', 'pill-list');
    stack.setAttribute('aria-label', 'Tools and methods');
    for (const item of project.stack) stack.append(el('li', '', item));
    description.append(stack);
    article.append(link('#work', '← All work', 'back-link'), heading, gallery, description);
    if (projects.length > 1) {
      const neighbors = el('nav', 'project-neighbors');
      neighbors.setAttribute('aria-label', 'Browse selected work');
      const index = projects.indexOf(project);
      for (const [step, label, direction] of [
        [-1, '← Previous project', 'prev'], [1, 'Next project →', 'next']
      ]) {
        const neighbor = projects[(index + step + projects.length) % projects.length];
        const target = link('#project/' + neighbor.id, '', 'project-neighbor');
        target.rel = direction;
        target.append(el('span', 'project-neighbor-direction', label),
          el('span', 'project-neighbor-title', neighbor.pageTitle || neighbor.title));
        neighbors.append(target);
      }
      article.append(neighbors);
    }
    main.replaceChildren(article);
  }

  function about() {
    const article = el('article', 'detail about-detail');
    const title = document.createDocumentFragment();
    title.append('Hey!', el('br'), "I'm ", el('em', '', 'Aryan.'));
    const heading = header('detail-head', 'About me', title);
    const portrait = media('media/portrait.webp', 'Aryan wearing headphones and holding a film slate outdoors');
    portrait.className = 'about-portrait';
    const content = el('div', 'detail-content about-copy');
    const paragraphs = [
      ['A Third year Robotics & Automation Undergrad Student.',
        "from managing circuits to studying the human brain i've always known i loved both."],
      ['Hence comes my Current Interest, BCI , Humanoid Robotics and Embodied AI.',
        "i've worked on Embedded Systems , Computer Vision , ML , Automated Manufacturing Lines and wish to do so much more.",
        "I'm someone who works on Intuition, a concerning amount of Hardwork and rapid moodswings. sometimes, a little too random. that's me , a lot of creativity, some technicality, and very little room to spare for errors."],
      ['Some of my highlighted Projects have been Provided on this side.',
        'would love for you to explore,',
        'Thanks!']
    ];
    for (const lines of paragraphs) {
      const paragraph = el('p');
      const highlight = el('span', 'about-highlight');
      lines.forEach((line, index) => {
        if (index) highlight.append(el('br'));
        highlight.append(line);
      });
      paragraph.append(highlight);
      content.append(paragraph);
    }
    content.append(cv());
    article.append(heading, portrait, content);
    main.replaceChildren(article);
  }

  function contact() {
    const article = el('article', 'detail contact-detail');
    const title = document.createDocumentFragment();
    title.append('Get in ', el('em', '', 'touch.'));
    const heading = header('detail-head', 'Contact', title);
    const content = el('div', 'detail-content contact-links');
    const emails = ['arkapil2007251@gmail.com', 'aryan.kapil.btech2024@sitpune.edu.in'];
    content.append(...emails.map(email => link('mailto:' + email, email)), link('https://github.com/SHIN522', 'GitHub'),
      link('https://www.linkedin.com/in/aryan-kapil-29219b250/', 'LinkedIn'),
      link('https://aryankapil.netlify.app/work', 'Creative portfolio'), cv());
    article.append(heading, content);
    main.replaceChildren(article);
  }

  function render(moveFocus = false) {
    const route = location.hash.slice(1).replace(/^\//, '') || 'work';
    const project = projects.find(item => route === 'project/' + item.id);
    let page = 'work';
    let title = 'Selected work';
    if (project) {
      projectPage(project);
      title = project.pageTitle || project.title;
    } else if (route === 'about') {
      about();
      page = 'about';
      title = 'About';
    } else if (route === 'contact') {
      contact();
      page = 'contact';
      title = 'Contact';
    } else {
      work();
    }
    document.title = title + ' · Aryan Kapil';
    for (const anchor of document.querySelectorAll('[data-nav]')) {
      if (anchor.dataset.nav === page) anchor.setAttribute('aria-current', project ? 'location' : 'page');
      else anchor.removeAttribute('aria-current');
    }
    if (moveFocus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener('hashchange', () => render(true));
  render();
})();
