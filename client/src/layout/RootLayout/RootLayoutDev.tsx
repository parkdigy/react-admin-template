import { useBreakpoint } from '@pdg/react-mui';

interface Props {}

export const RootLayoutDev = ({}: Props) => {
  const breakpoint = useBreakpoint();

  return (
    env.isLocal && (
      <>
        <div style={{ position: 'fixed', zIndex: 1201, left: 0, bottom: 0, display: 'flex' }}>
          <div style={{ height: 3, backgroundColor: '#9C27B0', width: 600 }}></div>
          <div style={{ height: 3, backgroundColor: '#1E88E5', width: 300 }}></div>
          <div style={{ height: 3, backgroundColor: '#FF5722', width: 300 }}></div>
          <div style={{ height: 3, backgroundColor: '#43A047', width: 336 }}></div>
          <div style={{ height: 3, backgroundColor: '#e70000', width: 384 }}></div>
          <div style={{ height: 3, backgroundColor: '#000000', width: 5000 }}></div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 7,
            bottom: 5,
            backgroundColor:
              breakpoint === 'xs'
                ? '#9C27B0'
                : breakpoint === 'sm'
                  ? '#1E88E5'
                  : breakpoint === 'md'
                    ? '#FF5722'
                    : breakpoint === 'lg'
                      ? '#43A047'
                      : breakpoint === 'xl'
                        ? '#e70000'
                        : '#000',
            color: '#fff',
            fontWeight: 'bold',
            padding: '0 7px',
            borderRadius: 8,
          }}
        >
          {breakpoint}
        </div>
      </>
    )
  );
};

export default RootLayoutDev;
