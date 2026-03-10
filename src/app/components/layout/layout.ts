import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header';
import { ContactComponent } from '../contact/contact';
import { EducationComponent } from '../education/education';
import { SkillsComponent } from '../skills/skills';
import { ProfileComponent } from '../profile/profile';
import { ExperienceComponent } from '../experience/experience';
import { ReferenceComponent } from '../reference/reference';
import { HobbiesComponent } from '../hobbies/hobbies';

@Component({
selector:'app-layout',
standalone:true,
imports:[
HeaderComponent,
ContactComponent,
EducationComponent,
SkillsComponent,
ProfileComponent,
ExperienceComponent,
ReferenceComponent,
HobbiesComponent
],
templateUrl:'./layout.html',
styleUrls:['./layout.scss']
})
export class LayoutComponent{}