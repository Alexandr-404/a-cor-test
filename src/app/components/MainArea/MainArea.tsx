import styles from "./MainArea.module.scss";
import { DescriptionBlock } from "./DescriptionBlock/DescriptionBlock";
import { PropertiesBlock } from "./PropertiesBlock/PropertiesBlock";
import { RelationsBlock } from "./RelationsBlock/RelationsBlock";
import { Stack, type TreeNode } from "@alphacore/ui-kit";

type Props = {
  selectedNode: TreeNode | null;
};

export const MainArea = ({ selectedNode }: Props) => {
  if (!selectedNode) {
    return (
      <Stack className={styles.empty}>
        Выберите объект для просмотра описания
      </Stack>
    );
  }

  return (
    <Stack className={styles.area}>
      <Stack className={styles.block}>
        <DescriptionBlock node={selectedNode} />
      </Stack>
      <Stack className={styles.block}>
        <PropertiesBlock node={selectedNode} />
      </Stack>
      <Stack className={styles.block}>
        <RelationsBlock node={selectedNode} />
      </Stack>
    </Stack>
  );
};
