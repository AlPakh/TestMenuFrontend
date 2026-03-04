export interface MenuItemDef {
    id: string;
    label: string;
    value: number;
}

export interface MenuDef {
    id: string;
    title: string;
    items: MenuItemDef[];
}

export const MENUS: MenuDef[] = [
    {
        id: 'equipment',
        title: 'Снаряжение',
        items: [
            { id: 'e1', label: 'Палатка', value: 12000 },
            { id: 'e2', label: 'Спальник', value: 5000 },
            { id: 'e3', label: 'Термос', value: 350 }
        ]
    },
    {
        id: 'medkit',
        title: 'Аптечка',
        items: [
            { id: 'm1', label: 'Бинт', value: 80 },
            { id: 'm2', label: 'Обезбаливающе', value: 120 },
            { id: 'm3', label: 'Перекись', value: 30 }
        ]
    }
];