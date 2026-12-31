export interface HashSearchListProps<T extends TableItem = TableItem> extends Omit<
  SearchListProps<T>,
  'onRequestHashChange'
> {
  size?: 'medium' | 'small';
}
