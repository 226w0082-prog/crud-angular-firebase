import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemService } from './services/item'; 
import { Item } from './models/item';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html', 
  styleUrls: ['./app.css']  
})
export class AppComponent implements OnInit {
  private itemService = inject(ItemService);
  
  items: Item[] = [];
  newItem: Item = { nombre: '', descripcion: '' };
  editMode = false;

  ngOnInit() {
  this.itemService.getItems().subscribe({
    next: (res) => {
      this.items = res;
      console.log('¡Datos recibidos con éxito!', res);
    },
    error: (err) => console.error('Error al recibir datos:', err)
  });
}

  save() {
    if (!this.newItem.nombre.trim()) return;

    if (this.editMode) {
      this.itemService.updateItem(this.newItem);
      this.editMode = false;
    } else {
      this.itemService.addItem(this.newItem);
    }
    this.newItem = { nombre: '', descripcion: '' };
  }

  edit(item: Item) {
    this.newItem = { ...item };
    this.editMode = true;
  }

  delete(id: string) {
    if(confirm('¿Eliminar?')) {
      this.itemService.deleteItem(id);
    }
  }
}