import type { TreeNode } from "@alphacore/ui-kit";

export const getAllIds = (nodes: TreeNode[]): number[] => {
  return nodes.flatMap((node) => [
    node.id,
    ...(node.children ? getAllIds(node.children) : []),
  ]);
};

export const filterTree = (nodes: TreeNode[], query: string): TreeNode[] => {
  if (!query.trim()) return nodes;

  const lq = query.toLowerCase();

  return nodes.reduce<TreeNode[]>((acc, node) => {
    const nameMatch = node.name.toLowerCase().includes(lq);
    const filteredChildren = node.children
      ? filterTree(node.children, query)
      : [];

    if (nameMatch) {
      acc.push({ ...node, children: node.children });
    } else if (filteredChildren.length > 0) {
      acc.push({ ...node, children: filteredChildren });
    }

    return acc;
  }, []);
};

export const findNode = (
  nodes: TreeNode[],
  id: number,
): TreeNode | undefined => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return undefined;
};
