import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

*
{
margin: 0;
padding:
box-sizing: border-box;
font-family: 'Poppins', sans-serif;
${(props) => props.theme.media.mobile} {
font-size: 12px;
}
}

body {
background-color:${props => props.theme.colors.primary} ;
}
`
