/********************************************************************************************************************
 * SearchList 컴포넌트에 Hash 기능 추가한 컴포넌트
 * ******************************************************************************************************************/

import { type HashSearchListProps as Props } from './HashSearchList.types';
import './HashSearchList.scss';

function HashSearchListBase<T extends TableItem = TableItem>({ size, className, ...props }: Props<T>) {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const navigate = useNavigate();

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const sizeClassName = useMemo(() => {
    switch (size || HashSearchList.defaults.size) {
      case 'small':
        return 'size-small';
    }
  }, [size]);

  /********************************************************************************************************************
   * Event Handler
   * ******************************************************************************************************************/

  const handleSearchListRequestHashChange = useCallback(
    (hash: string) => {
      navigate(`#${hash}`);
    },
    [navigate]
  );

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <SearchList
      className={classnames(className, 'HashSearchList', sizeClassName)}
      {...props}
      onRequestHashChange={handleSearchListRequestHashChange}
    />
  );
}

const HashSearchList = Object.assign(HashSearchListBase, {
  defaults: {
    size: 'small',
  },
} as { defaults: { size: 'small' | 'medium' } });

export default HashSearchList;
