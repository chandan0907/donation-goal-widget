export const metadata = {
  title: 'Donation Goal Widget',
};

export default function WidgetLayout({ children }) {
  return (
    <>
      <style>{`
        body {
          background: transparent !important;
          min-height: auto !important;
          overflow: hidden;
        }
        body::before {
          display: none !important;
        }
      `}</style>
      {children}
    </>
  );
}
