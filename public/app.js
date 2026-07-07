'use strict';

/* ---------- Default copy (follows identity/voice-and-tone.md) ---------- */

const DEFAULT_ABOUT_ME =
  'I am a full-stack developer who builds booking systems, dashboards, and ' +
  'APIs for small businesses. I work remotely, keep scope and budget visible ' +
  'at every milestone, and send one clear progress update each week. You ' +
  'will always know where the project stands.';

const TERMS = {
  intro: 'These terms keep the project predictable for both sides.',
  sections: [
    {
      title: 'Payment schedule',
      items: [
        '40% deposit to confirm the project and book the start date.',
        '40% at the midpoint milestone listed in the timeline.',
        '20% on final delivery and handover.',
        'Each invoice is payable within 7 days.',
        'Prices are exclusive of any applicable taxes.',
      ],
    },
    {
      title: 'Revisions',
      items: [
        'Each milestone includes up to two rounds of revisions.',
        'A revision round covers adjustments to work already delivered, within the agreed scope.',
        'Extra rounds are quoted and agreed before I start them.',
      ],
    },
    {
      title: 'Out of scope',
      items: [
        'Anything not listed in the quote is out of scope.',
        'If new requirements come up mid-project, I will send a short quote for the extra work first. No surprise charges.',
      ],
    },
  ],
};

/* ---------- Helpers ---------- */

const numberFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function money(currency, amount) {
  return escapeHtml(currency) + ' ' + numberFormat.format(amount);
}

function toNumber(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function multiline(value) {
  return escapeHtml(value).replace(/\n/g, '<br>');
}

/* ---------- Read form state ---------- */

function readForm() {
  const lineItems = Array.from(
    document.querySelectorAll('#line-items .line-item-row')
  )
    .map((row) => ({
      description: row.querySelector('.li-desc').value.trim(),
      hours: toNumber(row.querySelector('.li-hours').value),
      rate: toNumber(row.querySelector('.li-rate').value),
    }))
    .filter((item) => item.description || item.hours || item.rate)
    .map((item) => ({ ...item, amount: item.hours * item.rate }));

  const milestones = Array.from(
    document.querySelectorAll('#milestones .milestone-row')
  )
    .map((row) => ({
      title: row.querySelector('.ms-title').value.trim(),
      timeframe: row.querySelector('.ms-timeframe').value.trim(),
      summary: row.querySelector('.ms-summary').value.trim(),
    }))
    .filter((m) => m.title || m.timeframe || m.summary);

  return {
    clientName: document.getElementById('client-name').value.trim(),
    projectTitle: document.getElementById('project-title').value.trim(),
    overview: document.getElementById('project-overview').value.trim(),
    currency: document.getElementById('currency').value.trim() || 'USD',
    lineItems,
    total: lineItems.reduce((sum, item) => sum + item.amount, 0),
    milestones,
    yourName: document.getElementById('your-name').value.trim(),
    yourTitle: document.getElementById('your-title').value.trim(),
    aboutMe: document.getElementById('about-me').value.trim(),
    email: document.getElementById('contact-email').value.trim(),
    phone: document.getElementById('contact-phone').value.trim(),
    website: document.getElementById('contact-website').value.trim(),
  };
}

/* ---------- Render proposal preview ---------- */

function renderCover(data, dateText) {
  const title = data.projectTitle
    ? '<h1>' + escapeHtml(data.projectTitle) + '</h1>'
    : '<h1 class="placeholder">Project title</h1>';

  const client = data.clientName
    ? '<p class="cover-client">Prepared for ' + escapeHtml(data.clientName) + '</p>'
    : '<p class="cover-client placeholder">Prepared for Client name</p>';

  const byline =
    '<p class="cover-byline">' +
    (data.yourName
      ? escapeHtml(data.yourName) +
        (data.yourTitle ? ', ' + escapeHtml(data.yourTitle) : '') +
        ' &middot; '
      : '<span class="placeholder">Your name &middot; </span>') +
    escapeHtml(dateText) + '</p>';

  const overview = data.overview
    ? '<p class="overview-text">' + multiline(data.overview) + '</p>'
    : '<p class="overview-text placeholder">Describe the project here.</p>';

  return (
    '<section class="sheet cover">' +
    '<p class="cover-label">Project proposal</p>' +
    title +
    client +
    byline +
    '<h2>Project overview</h2>' +
    overview +
    '</section>'
  );
}

function renderQuote(data) {
  const rows = data.lineItems
    .map(
      (item) =>
        '<tr>' +
        '<td>' + escapeHtml(item.description) + '</td>' +
        '<td class="num">' + numberFormat.format(item.hours) + '</td>' +
        '<td class="num">' + money(data.currency, item.rate) + '</td>' +
        '<td class="num">' + money(data.currency, item.amount) + '</td>' +
        '</tr>'
    )
    .join('');

  const table = data.lineItems.length
    ? '<table class="quote-table">' +
      '<thead><tr><th>Item</th><th class="num">Hours</th>' +
      '<th class="num">Rate</th><th class="num">Amount</th></tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
      '<tfoot><tr><td colspan="3">Total</td>' +
      '<td class="num">' + money(data.currency, data.total) + '</td></tr></tfoot>' +
      '</table>'
    : '<p class="placeholder">Add line items to build the quote.</p>';

  return (
    '<section class="sheet">' +
    '<h2>Quote</h2>' +
    '<div class="keep-together">' +
    table +
    '<p class="section-note">Hours are estimates for the scope described in the overview. ' +
    'This quote is valid for 30 days from the date on the cover.</p>' +
    '</div>' +
    '</section>'
  );
}

function renderTimeline(data) {
  const body = data.milestones.length
    ? '<ol class="timeline">' +
      data.milestones
        .map(
          (m) =>
            '<li>' +
            '<div class="milestone-head"><strong>' +
            escapeHtml(m.title || 'Milestone') + '</strong>' +
            (m.timeframe
              ? '<span class="timeframe">' + escapeHtml(m.timeframe) + '</span>'
              : '') +
            '</div>' +
            (m.summary ? '<p>' + escapeHtml(m.summary) + '</p>' : '') +
            '</li>'
        )
        .join('') +
      '</ol>'
    : '<p class="placeholder">Add milestones to build the timeline.</p>';

  return '<section class="sheet"><h2>Timeline</h2>' + body + '</section>';
}

function renderTerms() {
  return (
    '<section class="sheet">' +
    '<h2>Terms</h2>' +
    '<p>' + escapeHtml(TERMS.intro) + '</p>' +
    TERMS.sections
      .map(
        (section) =>
          '<div class="keep-together">' +
          '<h3>' + escapeHtml(section.title) + '</h3>' +
          '<ul>' +
          section.items.map((item) => '<li>' + escapeHtml(item) + '</li>').join('') +
          '</ul>' +
          '</div>'
      )
      .join('') +
    '</section>'
  );
}

function renderAbout(data) {
  const contactLines = [
    data.yourName
      ? '<span class="contact-line">' + escapeHtml(data.yourName) + '</span>'
      : '<span class="contact-line placeholder">Your name</span>',
    data.yourTitle &&
      '<span class="contact-line">' + escapeHtml(data.yourTitle) + '</span>',
    data.email &&
      '<span class="contact-line"><a href="mailto:' + escapeHtml(data.email) +
      '">' + escapeHtml(data.email) + '</a></span>',
    data.phone && '<span class="contact-line">' + escapeHtml(data.phone) + '</span>',
    data.website && '<span class="contact-line">' + escapeHtml(data.website) + '</span>',
  ].filter(Boolean);

  const aboutText = data.aboutMe
    ? '<p>' + multiline(data.aboutMe) + '</p>'
    : '<p class="placeholder">Write a short introduction.</p>';

  return (
    '<section class="sheet">' +
    '<h2>About me</h2>' +
    '<div class="keep-together">' +
    aboutText +
    '<h3>Contact</h3>' +
    '<p class="contact-block">' + contactLines.join('') + '</p>' +
    '<p class="section-note">If anything here needs adjusting, email me and I will update the proposal.</p>' +
    '</div>' +
    '</section>'
  );
}

function render() {
  const data = readForm();
  const dateText = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  document.getElementById('preview').innerHTML =
    renderCover(data, dateText) +
    renderQuote(data) +
    renderTimeline(data) +
    renderTerms() +
    renderAbout(data);
}

/* ---------- Row management ---------- */

function addRow(kind) {
  const template = document.getElementById(kind + '-template');
  const container = document.getElementById(
    kind === 'line-item' ? 'line-items' : 'milestones'
  );
  container.appendChild(template.content.cloneNode(true));
}

/* ---------- Wire up ---------- */

function init() {
  document.getElementById('about-me').value = DEFAULT_ABOUT_ME;

  addRow('line-item');
  addRow('milestone');

  const form = document.getElementById('proposal-form');

  form.addEventListener('input', render);

  form.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addRow(addButton.dataset.add);
      render();
      return;
    }
    const removeButton = event.target.closest('[data-remove-row]');
    if (removeButton) {
      removeButton.closest('.row').remove();
      render();
    }
  });

  document
    .getElementById('print-button')
    .addEventListener('click', () => window.print());

  render();
}

init();
