import { useCallback, useState } from "react";

import { Sidebar } from "../../components/Sidebar/Sidebar";
import type { TreeNode } from "@alphacore/ui-kit";
import { SearchBar } from "../../components/SearchBar/SearchBar";
import type { FilterState } from "../../shared/types/tree";

const initialFilters: FilterState = {
  assignedToMe: false,
  allAssigned: false,
  inLibrary: false,
  notInLibrary: false,
};

export const MainPage = () => {
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
  const [selectedNodeIds, setSelectedNodeIds] = useState<number[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const handleSelectNode = (node: TreeNode, checked?: boolean) => {
    setSelectedNodeIds((prev) =>
      checked ? [...prev, node.id] : prev.filter((id) => id !== node.id),
    );
  };
  const handleFilterChange = useCallback(
    (key: keyof FilterState, value: boolean) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  return (
    <>
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filters}
        onFilterChange={handleFilterChange}
      />
      <Sidebar
        searchQuery={searchQuery}
        expandedNodes={expandedNodes}
        setExpandedNodes={setExpandedNodes}
        selectedNodeIds={selectedNodeIds}
        onSelectNode={handleSelectNode}
      />
    </>
  );
};
