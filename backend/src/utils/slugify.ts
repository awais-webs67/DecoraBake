export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const generateUniqueSlug = async (text: string, repository: any, id?: number): Promise<string> => {
  let slug = slugify(text);
  let counter = 1;
  let uniqueSlug = slug;

  while (true) {
    const existing = await repository.findOne({ 
      where: { slug: uniqueSlug },
    });

    if (!existing || (id && existing.id === id)) {
      break;
    }

    uniqueSlug = `${slug}-${counter}`;
    counter++;
  }

  return uniqueSlug;
};
