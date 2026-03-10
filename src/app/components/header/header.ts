import { Component,Input } from '@angular/core';

@Component({
selector:'app-header',
standalone:true,
templateUrl:'./header.html',
styleUrls:['./header.scss']
})
export class HeaderComponent{

@Input() firstName="David";
@Input() lastName="Anderson";
@Input() position="UX DESIGNER";

}