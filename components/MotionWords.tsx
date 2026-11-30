import { Children, cloneElement, isValidElement, type ReactNode, type ReactElement } from "react";

/** Keep real heading text and its existing accent spans; animate words as a sequence. */
export default function MotionWords({ children }: { children: ReactNode }) {
  let index = 0;
  const split = (nodes: ReactNode): ReactNode => Children.map(nodes, (node) => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((word, part) => /^\s*$/.test(word) ? word : (
        <span key={part} className="motion-word" data-word-index={index++}>{word}</span>
      ));
    }
    if (isValidElement<{ children?: ReactNode }>(node) && node.props.children) {
      return cloneElement(node as ReactElement<{ children?: ReactNode }>, {}, split(node.props.children));
    }
    return node;
  });
  return <>{split(children)}</>;
}
