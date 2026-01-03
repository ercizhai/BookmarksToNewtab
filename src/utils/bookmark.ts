async function traverseBookmarkTree(
  node: chrome.bookmarks.BookmarkTreeNode,
  array: chrome.bookmarks.BookmarkTreeNode[]
) {
  if (node.children) {
    for (const child of node.children) {
      traverseBookmarkTree(child, array)
    }
  }
  array.push(node)
}

export async function getAllBookmarksFromBar() {
  const array = []
  const tree = await chrome.bookmarks.getSubTree("1")
  traverseBookmarkTree(tree[0], array)
  return array
}

export function filterBookmarks(
  bookmarks: chrome.bookmarks.BookmarkTreeNode[]
) {
  return bookmarks.filter((bookmark) => bookmark.url)
}

export function filterFolders(bookmarks: chrome.bookmarks.BookmarkTreeNode[]) {
  return bookmarks.filter((bookmark) => !bookmark.url)
}
