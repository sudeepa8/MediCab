export type Fonts = {
  semiBold: string;
  medium: string;
  regular: string;
  bold: string;
  extraBold: string;
  ProBold: string;
  light?: string;
  thin?: string;
  italic?: string;
  black?: string;
  extraLight?: string;
  condensedBold?: string;
};

const fonts: Fonts = {
  semiBold: 'GTWalsheimPro-Medium',
  medium: 'GTWalsheimPro-Medium',
  regular: 'GTWalsheimPro-Regular',
  bold: 'GTWalsheimPro-Bold',
  extraBold: 'Lexend-ExtraBold',
  ProBold: 'GTWalsheimPro-Bold',

  // Additional stylish modern fonts:
  light: 'Montserrat-Light',             // Clean, elegant, light weight
  thin: 'Montserrat-Thin',               // Very thin and sleek
  italic: 'Montserrat-Italic',           // Italic variant for style
  black: 'Montserrat-Black',             // Heavy weight for strong emphasis
  extraLight: 'Poppins-ExtraLight',     // Modern and geometric light font
  condensedBold: 'RobotoCondensed-Bold',// Condensed font for compact text
};

export default fonts;
