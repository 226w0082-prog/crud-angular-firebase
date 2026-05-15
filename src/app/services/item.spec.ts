import { Injectable, inject } from '@angular/core';
import { Firestore, collection, getDocs, addDoc, doc, deleteDoc, updateDoc, query } from '@angular/fire/firestore';
import { Observable, from, map } from 'rxjs';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private firestore = inject(Firestore);

  getItems(): Observable<Item[]> {
    const itemCollection = collection(this.firestore, 'items');
    // Usamos 'getDocs' que es más estable para leer
    return from(getDocs(query(itemCollection))).pipe(
      map(snapshot => {
        return snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Item));
      })
    );
  }

  addItem(item: Item) {
    const itemCollection = collection(this.firestore, 'items');
    return addDoc(itemCollection, item);
  }

  updateItem(item: Item) {
    const itemDocRef = doc(this.firestore, `items/${item.id}`);
    return updateDoc(itemDocRef, { nombre: item.nombre, descripcion: item.descripcion });
  }

  deleteItem(id: string) {
    const itemDocRef = doc(this.firestore, `items/${id}`);
    return deleteDoc(itemDocRef);
  }
}