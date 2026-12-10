const sidebar = document.querySelector('.sidebar');
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebarBackdrop = document.querySelector('.sidebar-backdrop');

const closeSidebar = () => {
  sidebar?.classList.remove('is-open');
  sidebarBackdrop?.classList.remove('is-open');
  sidebarToggle?.setAttribute('aria-expanded', 'false');
  sidebarToggle?.setAttribute('aria-label', 'Open sidebar');
};

sidebarToggle?.addEventListener('click', () => {
  const isOpen = sidebarToggle.getAttribute('aria-expanded') === 'true';
  sidebar?.classList.toggle('is-open', !isOpen);
  sidebarBackdrop?.classList.toggle('is-open', !isOpen);
  sidebarToggle.setAttribute('aria-expanded', String(!isOpen));
  sidebarToggle.setAttribute('aria-label', isOpen ? 'Open sidebar' : 'Close sidebar');
});

sidebarBackdrop?.addEventListener('click', closeSidebar);

const sectionLinks = [...document.querySelectorAll('.side-link')];
sectionLinks.forEach((link) => link.addEventListener('click', closeSidebar));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach((link) => {
      link.classList.toggle('active', link.hash === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-25% 0px -65% 0px' });

document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const projectCaseStudies = [
  {
    title: 'Omukambisi Inventory & Sales Management System', type: 'ACADEMIC · KCA UNIVERSITY',
    overview: 'A logistics and inventory platform that connects purchasing, stock, sales, customer orders, deliveries, and fleet operations in one workflow.',
    problem: 'Inventory and order activity becomes difficult to coordinate when purchasing, sales, dispatch, and stock records are kept in separate places.',
    solution: 'A PHP and MySQL web application brings day-to-day logistics records into connected modules, with stock visibility and operational reporting.',
    role: 'Academic project work at KCA University. The project repository and running local application show the integrated inventory, sales, purchasing, delivery, and fleet modules.',
    challenges: 'Keeping stock changes tied to purchasing and sales requires clear workflow boundaries. The application separates these operations into purpose-specific screens and uses shared database records.',
    features: ['Product and category catalogue', 'Stock levels and movement history', 'Sales, customer orders, and inquiries', 'Purchases and supplier records', 'Delivery dispatch and fleet tracking', 'Reports, alerts, and user management'],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Nyamwezi-art/Omukambisi-Inventory',
    shots: [
      {src:'assets/projects/omukambisi/screen-01-stock.jpg',caption:'Stock levels — real application screen'},
      {src:'assets/projects/omukambisi/screen-02-purchases.jpg',caption:'Purchase history — real application screen'},
      {src:'assets/projects/omukambisi/screen-03-deliveries.jpg',caption:'Delivery board — real application screen'}
    ]
  },
  {
    title: 'PocketMate — Student Life & Money Management', type: 'STUDENT FINANCE',
    overview: 'A personal finance tool designed to help students record money in and out, plan budgets, and understand spending patterns.',
    problem: 'Students often need a lightweight way to see where their money goes and whether everyday spending fits their budget.',
    solution: 'PocketMate organizes income, expenses, budgets, and transactions in a simple dashboard with visual financial summaries.',
    role: 'Built the PHP and MySQL application workflows for recording transactions and tracking budgets, with JavaScript charts for finance insights.',
    challenges: 'Financial data is most useful when records are easy to enter and easy to interpret. The app pairs structured transactions and budget tracking with chart-based summaries.',
    features: ['Income and expense tracking', 'Budget creation and monitoring', 'Transaction history', 'Spending insights and analytics', 'Chart-based financial summaries'],
    tech: ['PHP', 'MySQL', 'JavaScript', 'Chart.js'], repo: 'https://github.com/Nyamwezi-art/PocketMate', shots: []
  },
  {
    title: 'SmartFleet — Fleet Management System', type: 'FLEET OPERATIONS',
    overview: 'A fleet operations system for organizing vehicle, driver, trip, fuel, and maintenance records.',
    problem: 'Transport teams need a reliable view of vehicle availability, assigned drivers, trip activity, and upkeep records.',
    solution: 'SmartFleet centralizes fleet records in a PHP and MySQL application and presents operational information for review and reporting.',
    role: 'Developed the core fleet management workflows for vehicles, drivers, trips, fuel, maintenance, and reports.',
    challenges: 'Fleet records are related: trips depend on vehicles and drivers, while maintenance and fuel history support ongoing operations. The system groups these records into connected management areas.',
    features: ['Vehicle register', 'Driver records', 'Trip planning and tracking', 'Fuel logs', 'Maintenance records', 'Fleet reports'],
    tech: ['PHP', 'MySQL', 'JavaScript'], repo: 'https://github.com/Nyamwezi-art/SmartFleet', shots: []
  },
  {
    title: 'Inventory Management System', type: 'PERSONAL PROJECT',
    overview: 'An independent inventory and sales system covering products, stock movements, purchasing, returns, customers, suppliers, expenses, and reporting.',
    problem: 'Small inventory workflows need a consistent way to track what is in stock, what has moved, and how purchasing and sales affect records.',
    solution: 'A PHP and MySQL application connects stock, purchasing, sales, and reporting operations in a single system.',
    role: 'Independent project: designed and developed the inventory and sales application and its connected operational modules.',
    challenges: 'Stock counts must stay consistent as purchases, sales, and returns are recorded. The system organizes these actions as distinct workflows and retains movement records for review.',
    features: ['Products and stock monitoring', 'Purchasing and supplier management', 'Sales, customers, and returns', 'Expenses and operational records', 'Reports and user management'],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Nyamwezi-art/Inventory-Management-System', shots: []
  },
  {
    title: 'Mini ERP System', type: 'BUSINESS SYSTEM',
    overview: 'A small business operations application that groups CRM, finance, fleet, logistics, and sales modules.',
    problem: 'Small teams can lose context when customer, finance, and operations information lives in disconnected tools.',
    solution: 'The project brings core business workflows into one PHP and MySQL application with dedicated management areas.',
    role: 'Developed a modular business system that organizes the listed customer, finance, logistics, fleet, and sales workflows.',
    challenges: 'Multiple modules must remain understandable without repeating the same interaction patterns everywhere. The system separates key business areas into focused pages.',
    features: ['Customer relationship records', 'Finance workflow', 'Fleet and logistics modules', 'Sales operations', 'Connected small-business workspace'],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Nyamwezi-art/Mini-ERP-System', shots: []
  },
  {
    title: 'Construction Management System', type: 'CONSTRUCTION OPERATIONS',
    overview: 'An operations application for construction inventory, point of sale, deliveries, trucks, finance, and reporting.',
    problem: 'Construction supply workflows combine materials, sales, transport, and finance records that need coordinated oversight.',
    solution: 'The system groups supply and operations tasks in a single web application with inventory and reporting functions.',
    role: 'Built the system structure and workflow areas represented in the project repository, including inventory, sales, transport, and finance.',
    challenges: 'Operational screens need to support distinct work while keeping their records connected. The application organizes work into purpose-specific modules.',
    features: ['Construction inventory', 'Point of sale', 'Delivery and truck records', 'Finance workflows', 'Operational reporting'],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Nyamwezi-art/Construction-Management-System', shots: []
  },
  {
    title: 'Course Registration System', type: 'ACADEMIC · JAVA',
    overview: 'A Java coursework system modeling students, lecturers, units, grades, and course registration.',
    problem: 'Course registration requires student and course information to be represented clearly and linked to academic records.',
    solution: 'The project applies Java and object-oriented structure to organize registration and related academic entities.',
    role: 'Academic Java project focused on modeling the registration domain and its core records.',
    challenges: 'A registration model must keep students, lecturers, units, and grades distinct while expressing how they relate. Object-oriented classes provide the project structure.',
    features: ['Student records', 'Lecturer records', 'Unit/course details', 'Registration model', 'Grade records'],
    tech: ['Java', 'Object-oriented programming'], repo: 'https://github.com/Nyamwezi-art/Course-Registration-System', shots: []
  }
];

const caseDialog = document.querySelector('.project-dialog');
const lightboxDialog = document.querySelector('.lightbox-dialog');
const gallery = document.querySelector('#project-dialog-gallery');
const placeholderShot = (caption) => {
  const placeholder = document.createElement('div');
  placeholder.className = 'shot-placeholder';
  placeholder.setAttribute('role', 'img');
  placeholder.setAttribute('aria-label', `Screenshot placeholder. ${caption}`);
  placeholder.innerHTML = '<span class="placeholder-mark">▧</span><strong>Screenshot placeholder</strong><small>Add a real project capture to replace this panel.</small>';
  return placeholder;
};
const makeProjectShot = (shot, index, projectTitle) => {
  const figure = document.createElement('figure');
  figure.className = 'gallery-item';
  const button = document.createElement('button');
  button.className = 'gallery-shot';
  button.type = 'button';
  button.setAttribute('aria-label', `Enlarge ${shot.caption}`);
  if (shot.src) {
    const image = document.createElement('img');
    image.src = shot.src;
    image.alt = `${projectTitle}: ${shot.caption}`;
    image.loading = 'lazy';
    image.addEventListener('error', () => button.replaceChildren(placeholderShot(shot.caption)), { once: true });
    button.append(image);
    button.addEventListener('click', () => openLightbox(image.currentSrc || image.src, image.alt));
  } else {
    button.append(placeholderShot(shot.caption));
    button.disabled = true;
  }
  const caption = document.createElement('figcaption');
  caption.textContent = shot.caption;
  figure.append(button, caption);
  return figure;
};
const openLightbox = (src, alt) => {
  document.querySelector('#lightbox-image').src = src;
  document.querySelector('#lightbox-image').alt = alt;
  document.querySelector('#lightbox-caption').textContent = alt;
  lightboxDialog.showModal();
};
const renderProject = (project) => {
  document.querySelector('#project-dialog-title').textContent = project.title;
  document.querySelector('#project-dialog-type').textContent = project.type;
  document.querySelector('#project-dialog-overview').textContent = project.overview;
  document.querySelector('#project-dialog-problem').textContent = project.problem;
  document.querySelector('#project-dialog-solution').textContent = project.solution;
  document.querySelector('#project-dialog-role').textContent = project.role;
  document.querySelector('#project-dialog-challenges').textContent = project.challenges;
  const repo = document.querySelector('#project-dialog-github');
  repo.href = project.repo;
  const featureList = document.querySelector('#project-dialog-features');
  featureList.replaceChildren(...project.features.map((feature) => { const item = document.createElement('li'); item.textContent = feature; return item; }));
  const techList = document.querySelector('#project-dialog-tech');
  techList.replaceChildren(...project.tech.map((tech) => { const badge = document.createElement('span'); badge.textContent = tech; return badge; }));
  const slug = project.repo.split('/').pop().toLowerCase();
  const shots = project.shots.length ? project.shots : ['Overview', 'Core workflow', 'Reporting & insights'].map((caption, index) => ({src: 'assets/projects/' + slug + '/screen-0' + (index + 1) + '.jpg', caption}));
  gallery.replaceChildren(...shots.map((shot, index) => makeProjectShot(shot, index, project.title)));
  const cover = document.querySelector('#project-dialog-cover');
  cover.replaceChildren();
  if (shots[0].src) {
    const coverButton = document.createElement('button');
    coverButton.className = 'cover-enlarge';
    coverButton.type = 'button';
    coverButton.setAttribute('aria-label', `Enlarge cover image: ${project.title}`);
    const image = document.createElement('img');
    image.src = shots[0].src;
    image.alt = `${project.title}: ${shots[0].caption}`;
    image.addEventListener('error', () => cover.replaceChildren(placeholderShot(shots[0].caption)), { once: true });
    coverButton.append(image);
    coverButton.addEventListener('click', () => openLightbox(image.currentSrc || image.src, image.alt));
    cover.append(coverButton);
  } else {
    cover.append(placeholderShot(shots[0].caption));
    cover.onclick = null;
  }
};
document.querySelectorAll('.project-view').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projectCaseStudies[Number(button.dataset.projectIndex)];
    if (!project || !caseDialog) return;
    renderProject(project);
    caseDialog.showModal();
  });
});
document.querySelector('.dialog-close')?.addEventListener('click', () => caseDialog.close());
document.querySelector('.lightbox-close')?.addEventListener('click', () => lightboxDialog.close());
for (const dialog of [caseDialog, lightboxDialog]) {
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}
document.querySelector('#year').textContent = new Date().getFullYear();
