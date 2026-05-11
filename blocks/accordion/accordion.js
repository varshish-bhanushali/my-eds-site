function getHeadingTag(titleContent) {
  const authoredHeading = titleContent.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6');
  return authoredHeading?.tagName.toLowerCase() || 'div';
}

function buildTitleContent(titleContent) {
  const title = document.createElement('span');
  title.className = 'accordion-title';

  const authoredHeading = titleContent.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6');
  if (authoredHeading && titleContent.children.length === 1) {
    title.append(...authoredHeading.childNodes);
  } else {
    title.append(...titleContent.childNodes);
  }

  return title;
}

function buildAccordionItem(row, index, useChevronIcons, idPrefix) {
  const [titleContent, bodyContent] = [...row.children];

  if (!titleContent) {
    return null;
  }

  const item = document.createElement('div');
  item.className = 'accordion-item';

  const heading = document.createElement(getHeadingTag(titleContent));
  heading.className = 'accordion-heading';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'accordion-trigger';
  button.setAttribute('aria-expanded', 'false');

  const panelId = `${idPrefix}-panel-${index}`;
  const buttonId = `${idPrefix}-trigger-${index}`;
  button.id = buttonId;
  button.setAttribute('aria-controls', panelId);

  const title = buildTitleContent(titleContent);

  const icon = document.createElement('span');
  icon.className = `accordion-icon ${useChevronIcons ? 'accordion-icon-chevron' : 'accordion-icon-plus-minus'}`;
  icon.setAttribute('aria-hidden', 'true');

  button.append(title, icon);
  heading.append(button);

  const panel = document.createElement('div');
  panel.className = 'accordion-panel';
  panel.id = panelId;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', buttonId);
  panel.hidden = true;

  const panelContent = document.createElement('div');
  panelContent.className = 'accordion-panel-content';

  if (bodyContent) {
    panelContent.append(...bodyContent.childNodes);
  }

  panel.append(panelContent);
  item.append(heading, panel);

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    panel.hidden = isExpanded;
  });

  return item;
}

/**
 * loads and decorates the accordion block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const section = block.closest('.section');
  const useChevronIcons = [
    block,
    section,
  ].some((element) => element && (
    element.classList.contains('chevron')
    || element.classList.contains('chavron')
    || element.classList.contains('brackets')
  ));
  const idPrefix = `accordion-${crypto.randomUUID().slice(0, 8)}`;
  const items = [...block.children]
    .map((row, index) => buildAccordionItem(row, index, useChevronIcons, idPrefix))
    .filter(Boolean);

  block.replaceChildren(...items);
}
