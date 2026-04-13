import type { TreeNode } from "@alphacore/ui-kit";

export const treeData: TreeNode[] = [
  {
    id: 1,
    name: "Производственные объекты",
    children: [
      {
        id: 2,
        name: "Цех №1 — Сборка",
        children: [
          {
            id: 3,
            name: "Линия A",
            customData: { name: "Линия A/1", value: "L", measure: "300" },
          },
          {
            id: 4,
            name: "Линия B",
          },
          {
            id: 5,
            name: "Склад компонентов",
          },
        ],
      },
      {
        id: 6,
        name: "Цех №2 — Покраска",
        children: [
          {
            id: 7,
            name: "Камера 1",
          },
          {
            id: 8,
            name: "Камера 2",
          },
        ],
      },
    ],
  },
  {
    id: 9,
    name: "Энергетические объекты",

    children: [
      {
        id: 10,
        name: "Подстанция ГПП-1",
      },
      {
        id: 11,
        name: "Котельная",
        children: [
          {
            id: 12,
            name: "Котёл КЕ-25",
          },
          {
            id: 13,
            name: "Котёл КЕ-10",
          },
        ],
      },
    ],
  },
  {
    id: 14,
    name: "Административные здания",

    children: [
      {
        id: 15,
        name: "Главный корпус",
      },
      {
        id: 16,
        name: "Проходная",
      },
    ],
  },
  {
    id: 17,
    name: "Складской комплекс",
    children: [
      {
        id: 18,
        name: "Склад А — Готовая продукция",
      },
      {
        id: 19,
        name: "Склад Б — Сырьё",
      },
      {
        id: 20,
        name: "Открытая площадка",
      },
    ],
  },
];
