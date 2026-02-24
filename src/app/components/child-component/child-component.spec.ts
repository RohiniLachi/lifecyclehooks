@Component({
    selector:'app-child',
    standalone:true,
    template:`<p>{{message}}</p>`

})
export class ChildComponent implements{ OnInit,OnDestry,Onchanges} 
@Input() message!:string;
constructor(){
    console.log('Constructor called');
}
ngOnChanges(changes:SimpleChanges){
    console.log('ngOnChanges', changes);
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
