function buildCaption(captionContent) {
  if (!captionContent) {
    return null;
  }

  const hasVisibleContent = captionContent.textContent.trim() || captionContent.querySelector('picture, img, a');
  if (!hasVisibleContent) {
    return null;
  }

  const caption = document.createElement('figcaption');
  caption.className = 'image-collage-caption';
  caption.append(...captionContent.childNodes);
  return caption;
}

function buildCollageItem(row) {
  const [imageContent, captionContent] = [...row.children];
  const picture = imageContent?.querySelector('picture');

  if (!picture) {
    return null;
  }

  const item = document.createElement('li');
  item.className = 'image-collage-item';

  const figure = document.createElement('figure');
  figure.className = 'image-collage-figure';
  figure.append(picture);

  const caption = buildCaption(captionContent);
  if (caption) {
    figure.append(caption);
  }

  item.append(figure);
  return item;
}

/**
 * decorate the block
 * @param {Element} block the block
 */
export default function decorate(block) {
  const items = [...block.children]
    .map(buildCollageItem)
    .filter(Boolean);

  const list = document.createElement('ul');
  list.append(...items);

  if (items.length === 1) {
    block.classList.add('image-collage-single');
  } else if (items.length === 2) {
    block.classList.add('image-collage-pair');
  } else if (items.length >= 3) {
    block.classList.add('image-collage-multi');
  }

  block.replaceChildren(list);
}
