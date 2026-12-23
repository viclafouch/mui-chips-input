export function append<Item>(array: Item[], item: Item): Item[] {
  return [...array, item]
}

export function removeIndex<Item>(array: Item[], indexItem: number): Item[] {
  return array.filter((_, index) => {
    return indexItem !== index
  })
}

export function updateIndex<Item>(
  array: Item[],
  indexItem: number,
  item: Item
): Item[] {
  return array.map((chipItem, index) => {
    return indexItem === index ? item : chipItem
  })
}
