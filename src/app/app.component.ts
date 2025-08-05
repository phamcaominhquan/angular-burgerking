import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { CardComponent } from './card/card.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    CardComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  onItemClicked(itemName: string) {
    console.log('Bạn vừa click vào:', itemName);
    alert(`Bạn vừa chọn: ${itemName}`);
  }
}
