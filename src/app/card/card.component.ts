import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Output() itemClicked = new EventEmitter<string>();

  showModal = false;
  modalItem = {
    name: '',
    description: '',
    price: '',
    img: ''
  };

  onMenuItemClick(itemName: string) {
    this.itemClicked.emit(itemName);
  }

  openModal(itemName: string, itemPrice: string, itemImg: string, itemDesc: string) {
    console.log('itemName', itemName);
    this.modalItem = {
      name: itemName,
      description: itemDesc,
      price: itemPrice,
      img: itemImg
    };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}

