import { Text, TextArea, type TreeNode } from "@alphacore/ui-kit";

export const DescriptionBlock = ({ node }: { node: TreeNode }) => (
  <>
    <Text variant="Font3">Описание</Text>
    <TextArea value={node.customData?.description ?? ""} />
  </>
);
