import { useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import hcl from "react-syntax-highlighter/dist/esm/languages/prism/hcl";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import { Copy, Check } from "lucide-react";

SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("hcl", hcl);
SyntaxHighlighter.registerLanguage("javascript", javascript);

const codeSelector = 'code[class*="language-"]';
const codeTheme = {
  ...oneDark,
  [codeSelector]: {
    ...oneDark[codeSelector],
    background: "transparent",
    fontFamily: '"Geist Mono Variable", monospace',
  },
  comment: { ...oneDark.comment, color: "#acb2c2" },
};

interface CodeBlockProps {
  language: string;
  children: string;
}

export const CodeBlock = ({ language, children }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <button
        onClick={handleCopy}
        className="absolute right-3 top-3 p-2 rounded-md bg-slate-800 text-slate-200 hover:text-white transition-colors z-10"
        title="Copy code"
      >
        {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
      </button>
      <SyntaxHighlighter
        tabIndex={0}
        style={codeTheme}
        language={language}
        PreTag="div"
        className="!my-6"
        customStyle={{
          background: "#1a1b26",
          padding: "1.5rem 3.5rem 1.5rem 1.25rem",
          fontSize: "0.9rem",
          borderRadius: "0.75rem",
        }}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
};
