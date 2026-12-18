/** Ask layout: one centered column on graph paper. Browsing lives in the header's Index panel. */
export default function AskShell({ children }) {
  return (
    <main id="main" tabIndex={-1} className="graph flex min-w-0 flex-1 flex-col outline-none">
      {children}
    </main>
  );
}
