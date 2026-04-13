import { Checkbox, Stack, Text, type TreeNode } from "@alphacore/ui-kit";

import styles from "./RelationsBlock.module.scss";

export const RelationsBlock = ({ node }: { node: TreeNode }) => (
  <>
    <Text variant="Font3">Связи</Text>
    {/* TODO: Добавить компонент таблицы и вынести его в ui-kit */}
    <Stack className={styles.table}>
      <Stack className={styles.rowHeader}>
        <Checkbox checked={false} />
        <Stack>Название класса</Stack>
      </Stack>

      <Stack key={node.id} className={styles.row}>
        <Checkbox checked={false} />
        <Text>{node.name ?? ""}</Text>
      </Stack>
    </Stack>
  </>
);
