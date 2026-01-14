import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderItem } from './models/order.model';
import { TtsService } from './services/tts.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {

    products: string[] = ['Pencil', 'Eraser', 'Pens'];
    quantities: number[] = [0, 1, 2, 3, 4, 5];

    rows: OrderItem[] = [
        { product: '', quantity: null as any }
    ];

    finalOrder: OrderItem[] = [];

    constructor(private ttsService: TtsService) { }

    addRow(index: number) {
        const row = this.rows[index];

        if (!row.product || row.quantity === null) {
            alert('Please choose both Product and Quantity');
            return;
        }

        if (this.rows.length < 8) {
            this.rows.push({ product: '', quantity: null as any });
        }
    }

    showOrder() {
        this.finalOrder = this.rows.filter(
            r => r.product && r.quantity !== null
        );
    }

    speakOrder() {
        if (!this.finalOrder.length) {
            alert('No order to speak');
            return;
        }

        const text = this.finalOrder
            .map(item => `${item.quantity} ${item.product}`)
            .join(', ');

        this.ttsService.speak(`You ordered ${text}`);
    }
}
