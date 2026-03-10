import { Component } from '@angular/core';

@Component({
selector:'app-skills',
standalone:true,
templateUrl:'./skills.html',
styleUrls:['./skills.scss']
})
export class SkillsComponent{
  skills=[
    "Photoshop",
    "Illustrator",
    "InDesign",
    "After Effects"
  ];

  show = true;

  toggle(){
    this.show = !this.show;
  }

}