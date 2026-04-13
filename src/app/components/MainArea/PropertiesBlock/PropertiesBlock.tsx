import { Stack, Text } from "@alphacore/ui-kit";

import styles from "./PropertiesBlock.module.scss";
import type { AppTreeNode } from "../types";

export const PropertiesBlock = ({ node }: { node: AppTreeNode }) => (
  <>
    <Text variant="Font3">Свойства</Text>
    {/* TODO: Добавить компонент таблицы и вынести его в ui-kit */}
    <Stack className={styles.table}>
      <Stack className={styles.rowHeader}>
        <Stack>Название</Stack>
        <Stack>Значение по умолчанию</Stack>
        <Stack>Единица измерения</Stack>
      </Stack>

      <Stack key={node.id} className={styles.row}>
        <Stack>{node.customData?.name}</Stack>
        <Stack>{node.customData?.value}</Stack>
        <Stack>{node.customData?.measure}</Stack>
      </Stack>
    </Stack>
  </>
);
