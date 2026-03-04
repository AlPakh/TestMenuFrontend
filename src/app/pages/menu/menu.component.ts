import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MENUS, MenuDef, MenuItemDef } from '../../menu-data';

type UiItem = MenuItemDef & { checked: boolean };

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  menus: MenuDef[] = MENUS;

  menuId: string = this.menus[0]?.id ?? '';
  items: UiItem[] = this.buildItems(this.activeMenu);

  get activeMenu(): MenuDef {
    return this.menus.find(m => m.id === this.menuId) ?? this.menus[0];
  }

  onListChange(nextMenuId: string): void {
    this.menuId = nextMenuId;
    this.items = this.buildItems(this.activeMenu);
  }

  toggle(item: UiItem, checked: boolean): void {
    item.checked = checked;
  }

  get selectedCount(): number {
    return this.items.filter(i => i.checked).length;
  }

  get selectedTotal(): number {
    return this.items.reduce((sum, i) => sum + (i.checked ? i.value : 0), 0);
  }

  private buildItems(menu: MenuDef | undefined): UiItem[] {
    if (!menu) return [];
    return menu.items.map(i => ({ ...i, checked: false }));
  }
}