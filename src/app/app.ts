import { CommonModule } from '@angular/common';
import{Component} from '@angular/core';
import { ChildComponent } from './components/child-component/child-component';

@Component({
    selector:'app-root',
    standalone:true,
    imports:[CommonModule, ChildComponent],
    template:`
    <h2>lifecycle Hook Demo</h2>
    <button (click)="toggle()">Toggle Component</button>
    <app-child *ngIf="show" [message]="parentMessage">
    </app-child>
    `
})
export class AppComponent {
    show=true;
    parentMessage="Hello from Parent";

    toggle(){
        this.show =!this.show;
    }
}