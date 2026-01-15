import * as React from "react";

interface DemoProps {
  title: string;
  content: string;
}

export const Demo = ({ title, content }: DemoProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        maxWidth: '480px',
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        style={{
          alignItems: 'center',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          fontSize: '16px',
          justifyContent: 'space-between',
          padding: '12px 16px',
          width: '100%',
        }}
      >
        <span>{title}</span>
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen ? (
        <div
          style={{
            borderTop: '1px solid #eee',
            color: '#444',
            lineHeight: 1.5,
            padding: '12px 16px 16px',
          }}
        >
          {content}
        </div>
      ) : null}
    </div>
  );
};