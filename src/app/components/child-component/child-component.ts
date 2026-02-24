import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from "@angular/core";

@Component({
    selector:'app-child',
    standalone:true,
    template:`<p>{{message}}</p>`

})
export class ChildComponent implements OnInit, OnDestroy, OnChanges
{
@Input() message!:string;
constructor(){
    console.log('Constructor called');
}
ngOnChanges(changes: SimpleChanges){
    console.log('ngOnChanges',changes);
}
ngOnInit(){
    console.log('ngOnInit called');

}
ngOnDestroy(){
    console.log('ngOnDestroy called');
}
}