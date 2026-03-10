import { Component } from '@angular/core';
import { LayoutComponent } from '../app/components/layout/layout';

@Component({
selector:'app-root',
standalone:true,
imports:[LayoutComponent],
templateUrl:'./app.html'
})
export class AppComponent{}