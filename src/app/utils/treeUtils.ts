import type { TreeNode } from "@alphacore/ui-kit";

export const getAllIds = (nodes: TreeNode[]): number[] => {
  return nodes.flatMap((node) => [
    node.id,
    ...(node.children ? getAllIds(node.children) : []),
  ]);
};
