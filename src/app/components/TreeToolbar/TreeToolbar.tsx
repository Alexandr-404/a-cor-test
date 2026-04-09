import { Button, Stack } from "@alphacore/ui-kit";
import styles from "./TreeToolbar.module.scss";

type Props = {
  onExpandAll: () => void;
  onCollapseAll: () => void;
};

export const TreeToolbar = ({ onExpandAll, onCollapseAll }: Props) => (
  <Stack className={styles.toolbar}>
    <Button onClick={onCollapseAll}>Свернуть все</Button>
    <Button onClick={onExpandAll}>Развернуть все</Button>
  </Stack>
);
