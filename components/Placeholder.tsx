/**
 * Marks content that SPC still has to supply. Search the code for
 * "<Placeholder" or see PLACEHOLDERS.md before going live.
 */
export default function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="placeholder" title="To be supplied by SPC before launch">
      {children}
    </span>
  );
}
