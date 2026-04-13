import type { TreeNode } from "@alphacore/ui-kit";

type Property = {
  name: string;
  value: string;
  measure: string;
};

export type AppTreeNode = TreeNode & {
  customData?: Property;
};
