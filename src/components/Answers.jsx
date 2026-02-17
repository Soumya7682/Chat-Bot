import React, { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dark } from "react-syntax-highlighter/dist/esm/styles/prism";
import ReactMarkdown from "react-markdown";
import { checkHeadings, replaceHeadings } from "../helper";

function Answers({ ans, totalResult, index, type }) {
  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);

  useEffect(() => {
    if (checkHeadings(ans)) {
      setHeading(true);
      setAnswer(replaceHeadings(ans));
    }
  }, [ans]);

  // ✅ Code block with COPY (no extra library)
  const CodeBlock = ({ language, value }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };

    return (
      <div className="relative group">
        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 z-10
                     bg-zinc-800 text-white text-xs px-2 py-1
                     rounded opacity-0 group-hover:opacity-100
                     transition"
        > <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z"/></svg>
          {copied ? "Copied" : "Copy"}
        </button>

        {/* Syntax Highlight */}
        <SyntaxHighlighter
          language={language}
          style={dark}
          PreTag="div"
          className="rounded-md"
        >
          {value}
        </SyntaxHighlighter>
      </div>
    );
  };

  // ✅ Markdown renderer
  const renderer = {
    code({ inline, className, children }) {
      const match = /language-(\w+)/.exec(className || "");

      return !inline && match ? (
        <CodeBlock
          language={match[1]}
          value={String(children).replace(/\n$/, "")}
        />
      ) : (
        <code className="dark:bg-zinc-800 bg-zinc-200 px-1 rounded">
          {children}
        </code>
      );
    },
  };

  const wrapperClass =
    index === 0 && totalResult > 1
      ? "py-2 text-xl block text-green-500"
      : heading
      ? "py-2 text-lg block font-bold"
      : type === "q"
      ? "pl-1"
      : "pl-5";

  return (
    <div className={wrapperClass}>
      <ReactMarkdown components={renderer}>
        {answer}
      </ReactMarkdown>
    </div>
  );
}

export default Answers;





// import React, { useEffect, useState } from 'react'
// import { checkHeadings, replaceHeadings } from '../helper';
// import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter';
// import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
// import ReactMarkdown from 'react-markdown';
// function Answers({ans,totalResult,index,type}) {
//     const [heading,setHeading]=useState(false);
//     const [answer,SetAnswer]=useState(ans);

//     useEffect(()=>{

//         if(checkHeadings(ans)){
//             setHeading(true)
//             SetAnswer(replaceHeadings(ans))
//         }
//     // console.log(ans,checkHeadings(ans)) 
      
//     },[])
//     // console.log(index);
// //     const renderer={
// //         code({node,inline,className,children,...props}){
// // const match= /language-(\w+)/.exec(className || '');
// // return !inline && match?(
// //     <SyntaxHighlighter
// //     {...props}
// //     children={String(children).replace(/\n$/,'')}
// //     language={match[1]}
// //     style={dark}
// //     preTag="div"
// //     />
// const renderer = {
//   code({ inline, className, children, ...props }) {
//     const match = /language-(\w+)/.exec(className || '');

//     return !inline && match ? (
//       <SyntaxHighlighter
//         {...props}
//         language={match[1]}
//         style={dark}
//         PreTag="div"
//       >
//         {String(children).replace(/\n$/, '')}
//       </SyntaxHighlighter>
//     ) : (
//       <code {...props} className={className}>
//         {children}
//       </code>
//     );
//   },
// };

// // ):(
// //     <code {...props} className={className}>
// // {children}
// //     </code>
// // )
// //         }
// //     }
    
 
// //   return (
// //     <>
// //     {/* <li className='text-left p-1'>{ans} </li> */}

// // {
// //     index==0 && totalResult>1?<span className='py-2 text-xl block text-green-500'>
// //        <ReactMarkdown components={renderer} >{answer}</ReactMarkdown></span>:heading?<span className='py-2 text-lg block text-white'>{answer}</span>:<span className={type=='q'? 'pl-1':'pl-5'}>{answer}</span>
// // }
 
      
// //     </>
// //   )
// const wrapperClass =
//   index === 0 && totalResult > 1
//     ? 'py-2 text-xl block text-green-500'
//     : heading
//     ? 'py-2 text-lg block text-white'
//     : type === 'q'
//     ? 'pl-1'
//     : 'pl-5';

// return (
//   <div className={wrapperClass}>
//     <ReactMarkdown components={renderer}>
//       {answer}
//     </ReactMarkdown>
//   </div>
// );

// }

// export default Answers
