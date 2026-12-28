// Vercel runs the whole site as one function: the same request handler that server.mjs uses everywhere else.
// vercel.json sends every address here, except the pictures in /art, which Vercel's own network delivers.
export { handle as default } from '../server.mjs';
