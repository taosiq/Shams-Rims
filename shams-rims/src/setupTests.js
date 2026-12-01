import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// React Router 7 expects these globals; older jsdom doesn't provide them.
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// jsdom doesn't implement scrolling.
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
