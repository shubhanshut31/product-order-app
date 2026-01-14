import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AppComponent],
        }).compileComponents();
    });

    it('should create the app', () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('should add a row when valid data is provided', () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;

        app.rows[0].product = 'Pencil';
        app.rows[0].quantity = 2;

        app.addRow(0);

        expect(app.rows.length).toBe(2);
    });

    it('should filter incomplete rows on showOrder', () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;

        app.rows = [
            { product: 'Pencil', quantity: 2 },
            { product: '', quantity: null as any }
        ];

        app.showOrder();

        expect(app.finalOrder.length).toBe(1);
    });
});
