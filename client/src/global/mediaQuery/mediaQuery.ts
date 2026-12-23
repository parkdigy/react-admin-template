import { useMediaQuery } from 'usehooks-ts';
import { breakpointValues } from './breakpoints';

const minWidth = (value: number) => `(min-width: ${value}px)`;
const maxWidth = (value: number) => `(max-width: ${value}px)`;
// MUI의 기본 breakpoint step(5)과 동일하게 다음 구간 직전까지 적용한다.
const before = (value: number) => value - 0.05;

const mediaQuery = {
  minXsMin: minWidth(breakpointValues.xs),
  minXsMax: minWidth(before(breakpointValues.sm)),
  maxXsMin: maxWidth(breakpointValues.xs),
  maxXsMax: maxWidth(before(breakpointValues.sm)),
  minSmMin: minWidth(breakpointValues.sm),
  minSmMax: minWidth(before(breakpointValues.md)),
  maxSmMin: maxWidth(breakpointValues.sm),
  maxSmMax: maxWidth(before(breakpointValues.md)),
  minMdMin: minWidth(breakpointValues.md),
  minMdMax: minWidth(before(breakpointValues.lg)),
  maxMdMin: maxWidth(breakpointValues.md),
  maxMdMax: maxWidth(before(breakpointValues.lg)),
  minLgMin: minWidth(breakpointValues.lg),
  minLgMax: minWidth(before(breakpointValues.xl)),
  maxLgMin: maxWidth(breakpointValues.lg),
  maxLgMax: maxWidth(before(breakpointValues.xl)),
  minMax: minWidth(breakpointValues.xl),
  maxMax: maxWidth(breakpointValues.xl),
} as const;

export default mediaQuery;

export const useScreenSize = () => {
  const isXs = useMediaQuery(maxWidth(before(breakpointValues.sm)));
  const isSm = useMediaQuery(maxWidth(before(breakpointValues.md)));
  const isMd = useMediaQuery(maxWidth(before(breakpointValues.lg)));
  const isLg = useMediaQuery(maxWidth(before(breakpointValues.xl)));
  const isXl = useMediaQuery(maxWidth(before(breakpointValues.xxl)));
  const isXxl = useMediaQuery(minWidth(breakpointValues.xxl));
  const isMax = useMediaQuery(minWidth(breakpointValues.xl));

  return useMemo(() => {
    function screenValue(xs: any, sm?: any, md?: any, lg?: any, max?: any, xxl?: any) {
      const resultSm = ifUndefined(sm, xs);
      const resultMd = ifUndefined(md, resultSm);
      const resultLg = ifUndefined(lg, resultMd);
      const resultMax = ifUndefined(max, resultLg);
      const resultXxl = ifUndefined(xxl, resultMax);

      if (isXs) return xs;
      if (isSm) return resultSm;
      if (isMd) return resultMd;
      if (isLg) return resultLg;
      if (isXl) return resultMax;
      return resultXxl;
    }

    const isExactXs = isXs;
    const isExactSm = !isXs && isSm;
    const isExactMd = !isXs && !isSm && isMd;
    const isExactLg = !isXs && !isSm && !isMd && isLg;
    const isExactMax = !isXs && !isSm && !isMd && !isLg && isMax;
    const isExactXl = isMax && isXl;
    const isExactXxl = isXxl;

    return {
      screenValue,
      isXs,
      isSm,
      isMd,
      isLg,
      isXl,
      isXxl,
      isMax,
      isExactXs,
      isExactSm,
      isExactMd,
      isExactLg,
      isExactXl,
      isExactXxl,
      isExactMax,
    };
  }, [isXs, isSm, isMd, isLg, isXl, isXxl, isMax]);
};
