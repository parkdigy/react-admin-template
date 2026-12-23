import { useMediaQuery } from 'usehooks-ts';
import { breakpointValues } from './breakpoints';

const minWidth = (value: number) => `(min-width: ${value}px)`;
const maxWidth = (value: number) => `(max-width: ${value}px)`;
const before = (value: number) => value - 0.05;

const mediaQuery = {
  // xs
  minXsMin: minWidth(breakpointValues.xs),
  minXsMax: minWidth(before(breakpointValues.sm)),
  maxXsMin: maxWidth(breakpointValues.xs),
  maxXsMax: maxWidth(before(breakpointValues.sm)),
  // sm
  minSmMin: minWidth(breakpointValues.sm),
  minSmMax: minWidth(before(breakpointValues.md)),
  maxSmMin: maxWidth(breakpointValues.sm),
  maxSmMax: maxWidth(before(breakpointValues.md)),
  // md
  minMdMin: minWidth(breakpointValues.md),
  minMdMax: minWidth(before(breakpointValues.lg)),
  maxMdMin: maxWidth(breakpointValues.md),
  maxMdMax: maxWidth(before(breakpointValues.lg)),
  // lg
  minLgMin: minWidth(breakpointValues.lg),
  minLgMax: minWidth(before(breakpointValues.xl)),
  maxLgMin: maxWidth(breakpointValues.lg),
  maxLgMax: maxWidth(before(breakpointValues.xl)),
  // xl
  minXlMin: minWidth(breakpointValues.xl),
  minXlMax: minWidth(before(breakpointValues.xxl)),
  maxXlMin: maxWidth(breakpointValues.xl),
  maxXlMax: maxWidth(before(breakpointValues.xxl)),
  // xxl
  minXxlMin: minWidth(breakpointValues.xxl),
  minXxlMax: minWidth(before(breakpointValues.xxl)),
  maxXxlMin: maxWidth(breakpointValues.xxl),
  maxXxlMax: maxWidth(before(breakpointValues.xxl)),
} as const;

export default mediaQuery;

export const useScreenSize = () => {
  const isXs = useMediaQuery(maxWidth(before(breakpointValues.sm)));
  const isSm = useMediaQuery(maxWidth(before(breakpointValues.md)));
  const isMd = useMediaQuery(maxWidth(before(breakpointValues.lg)));
  const isLg = useMediaQuery(maxWidth(before(breakpointValues.xl)));
  const isXl = useMediaQuery(maxWidth(before(breakpointValues.xxl)));
  const isXxl = useMediaQuery(minWidth(breakpointValues.xxl));

  return useMemo(() => {
    function screenValue(xs: any, sm?: any, md?: any, lg?: any, xl?: any, xxl?: any) {
      const resultSm = ifUndefined(sm, xs);
      const resultMd = ifUndefined(md, resultSm);
      const resultLg = ifUndefined(lg, resultMd);
      const resultXl = ifUndefined(xl, resultLg);
      const resultXxl = ifUndefined(xxl, resultXl);

      if (isXs) return xs;
      if (isSm) return resultSm;
      if (isMd) return resultMd;
      if (isLg) return resultLg;
      if (isXl) return resultXl;
      return resultXxl;
    }

    const isExactXs = isXs;
    const isExactSm = !isXs && isSm;
    const isExactMd = !isXs && !isSm && isMd;
    const isExactLg = !isXs && !isSm && !isMd && isLg;
    const isExactXl = !isXs && !isSm && !isMd && !isLg && isXl;
    const isExactXxl = !isXs && !isSm && !isMd && !isLg && !isXl && isXxl;

    return {
      screenValue,
      isXs,
      isSm,
      isMd,
      isLg,
      isXl,
      isXxl,
      isExactXs,
      isExactSm,
      isExactMd,
      isExactLg,
      isExactXl,
      isExactXxl,
      /** Sm 이상 (>= Sm) */
      isGteSm: !isXs,
      /** Md 이상 (>= Md) */
      isGteMd: !isSm,
      /** Lg 이상 (>= Lg) */
      isGteLg: !isMd,
      /** Xl 이상 (>= Xl) */
      isGteXl: !isLg,
      /** Xxl 이상 (>= Xxl) */
      isGteXxl: !isXl,
      /** Max 이상 (>= Max) */
      isGteMax: !isXl,
      /** Xs 초과 (> Xs) */
      isGtXs: !isXs,
      /** Sm 초과 (> Sm) */
      isGtSm: !isSm,
      /** Md 초과 (> Md) */
      isGtMd: !isMd,
      /** Lg 초과 (> Lg) */
      isGtLg: !isLg,
      /** Xl 초과 (> Xl) */
      isGtXl: !isXl,
      /** Xxl 초과 (> Xxl) */
      isGtXxl: !isXxl,
      /** Sm 이하 (<= Sm) */
      isLteSm: isSm,
      /** Md 이하 (<= Md) */
      isLteMd: isMd,
      /** Lg 이하 (<= Lg) */
      isLteLg: isLg,
      /** Xl 이하 (<= Xl) */
      isLteXl: isXl,
      /** Xxl 이하 (<= Xxl) */
      isLteXxl: isXxl,
      /** Xs 미만 (< Xs) */
      isLtSm: isXs,
      /** Md 미만 (< Md) */
      isLtMd: isSm,
      /** Lg 미만 (< Lg) */
      isLtLg: isMd,
      /** Xl 미만 (< Xl) */
      isLtXl: isLg,
      /** Xxl 미만 (< Xxl) */
      isLtXxl: isXl,
    };
  }, [isXs, isSm, isMd, isLg, isXl, isXxl]);
};
