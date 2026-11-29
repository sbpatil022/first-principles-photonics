const ui = {
  backLink: '← All Articles',
  readingTime: (n: number) => `${n} min read`,
  updated: 'Updated',
  relatedPosts: 'Related',
  allPosts: 'All Articles →',
  postsEyebrow: 'Archive',
  postsTitle: 'Articles & notes',
  heroTitle: 'Understanding photonics',
  heroTitleLine2: 'from first principles.',
  viewAll: 'All Articles →',
  readLink: 'Read →',
  postFeed: {
    all: 'All',
    filterLabel: 'Filter posts by category',
    previousCategories: 'Scroll categories left',
    nextCategories: 'Scroll categories right',
    searchLabel: 'Search posts',
    empty: 'No posts match this filter.',
    more: 'Load more',
    read: 'Read',
  },
};

export function getUiText() {
  return ui;
}
