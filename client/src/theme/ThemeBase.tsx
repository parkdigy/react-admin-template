import { ThemeProvider, CssBaseline, createTheme, type LinkProps } from '@mui/material';
import LinkBehavior from './LinkBehavior';
import { breakpointValues } from '../global/mediaQuery/breakpoints';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xxl: true;
  }
}

let theme = createTheme({
  breakpoints: {
    values: breakpointValues,
  },
  palette: {
    primary: {
      main: '#2a85ff',
      dark: '#0069f6',
      light: '#4996ff',
    },
    secondary: {
      main: '#8c62ff',
      dark: '#704acc',
      light: '#a784ff',
    },
    error: {
      main: '#d32f2f',
      dark: '#c62828',
      light: '#ef5350',
    },
    warning: {
      main: '#fb732c',
      dark: '#cc5c24',
      light: '#fc8f56',
    },
    info: {
      main: '#0288d1',
      dark: '#01579b',
      light: '#03a9f4',
    },
    success: {
      main: '#2e7d32',
      dark: '#1b5e20',
      light: '#4caf50',
    },
  },
  typography: {
    fontFamily: ['Pretendard', 'Apple Gothic', 'Dotum', 'sans-serif'].join(','),
    fontSize: 12,
    button: {
      textTransform: 'none',
    },
  },
  components: {
    MuiLink: {
      defaultProps: {
        component: LinkBehavior,
      } as LinkProps,
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        variant: 'outlined',
      },
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: LinkBehavior,
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          '&:last-child': {
            paddingBottom: 16,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontSize: 'inherit',
        },
      },
    },
  },
});

const dialogPaddingY = 10;
theme = {
  ...theme,
  components: {
    ...theme.components,
    MuiDialog: {
      styleOverrides: {
        root: {
          '&.color-primary .MuiDialogTitle-root': {
            backgroundColor: theme.palette['primary'].main,
            color: theme.palette['primary'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '&.color-secondary .MuiDialogTitle-root': {
            backgroundColor: theme.palette['secondary'].main,
            color: theme.palette['secondary'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '&.color-error .MuiDialogTitle-root': {
            backgroundColor: theme.palette['error'].main,
            color: theme.palette['error'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '&.color-info .MuiDialogTitle-root': {
            backgroundColor: theme.palette['info'].main,
            color: theme.palette['info'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '&.color-success .MuiDialogTitle-root': {
            backgroundColor: theme.palette['success'].main,
            color: theme.palette['success'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '&.color-warning .MuiDialogTitle-root': {
            backgroundColor: theme.palette['warning'].main,
            color: theme.palette['warning'].contrastText,
            paddingTop: dialogPaddingY,
            paddingBottom: dialogPaddingY,
          },
          '.MuiDialogTitle-root + .MuiDialogContent-root': {
            paddingTop: 24,
          },
        },
      },
    },
  },
};

const ThemeBase = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeBase;

export { theme, ThemeBase };
