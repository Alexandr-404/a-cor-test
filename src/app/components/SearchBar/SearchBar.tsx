import {
  Text,
  Input,
  Stack,
  Select,
  type SelectOptionT,
} from "@alphacore/ui-kit";
import type { FilterState } from "../../shared/types/tree";

import styles from "./SearchBar.module.scss";

interface Props {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: boolean) => void;
}

const ASSIGNED_OPTIONS: SelectOptionT[] = [
  { value: "assignedToMe", label: "Да" },
  { value: "allAssigned", label: "Нет" },
];

const LIBRARY_OPTIONS: SelectOptionT[] = [
  { value: "inLibrary", label: "Да" },
  { value: "notInLibrary", label: "Нет" },
];

export const SearchBar = ({
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
}: Props) => {
  const assignedValues = ASSIGNED_OPTIONS.map((opt) => ({
    ...opt,
    checked: filters[opt.value as keyof FilterState],
  }));

  const libraryValues = LIBRARY_OPTIONS.map((opt) => ({
    ...opt,
    checked: filters[opt.value as keyof FilterState],
  }));

  const handleAssignedSelect = (selectedField: SelectOptionT) => {
    onFilterChange(selectedField.value as keyof FilterState, true);
  };

  const handleAssignedRemove = (removedField: SelectOptionT) => {
    onFilterChange(removedField.value as keyof FilterState, false);
  };

  const handleLibrarySelect = (selectedField: SelectOptionT) => {
    onFilterChange(selectedField.value as keyof FilterState, true);
  };

  const handleLibraryRemove = (removedField: SelectOptionT) => {
    onFilterChange(removedField.value as keyof FilterState, false);
  };

  return (
    <Stack className={styles.container}>
      <Text variant="Font3">Классы</Text>

      <Stack className={styles.bar}>
        <Select
          name="assigned"
          placeholder="Присвоенные"
          options={assignedValues}
          onSelect={handleAssignedSelect}
          onRemove={handleAssignedRemove}
          withCheckbox
        />
        <Select
          name="library"
          placeholder="В библиотеке"
          options={libraryValues}
          onSelect={handleLibrarySelect}
          onRemove={handleLibraryRemove}
          withCheckbox
        />

        <Input
          className={styles.search}
          placeholder="Найти классы"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </Stack>
    </Stack>
  );
};
