import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { InvitadosService } from './invitados.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'boda-bea-y-jesus';
  passOK = true;
  result =null;
  passForm = new FormGroup({
    pass: new FormControl('')  });
  gopass() {
    
    if (this.passForm.get('pass')?.value === 'tortilladepapas') {
      this.passOK = true;
    }
  }

  constructor(private invitadosService: InvitadosService) {}

  
  ngOnInit() {
  }
  
  save() {
 
  }
}



