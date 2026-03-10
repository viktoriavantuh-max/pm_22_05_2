import { Component } from '@angular/core';

@Component({
selector:'app-experience',
standalone:true,
templateUrl:'./experience.html',
styleUrls:['./experience.scss']
})
export class ExperienceComponent{

jobs=[

{
position:"Senior UX Designer",
year:"2020",
company:"Company Name / Location",
description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been"
},

{
position:"User Interface Designer",
year:"2016",
company:"Company Name / Location",
description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been"
}

];

show=true;

toggle(){
this.show=!this.show;
}

}