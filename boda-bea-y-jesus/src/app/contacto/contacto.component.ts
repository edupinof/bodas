import { Component, OnInit } from '@angular/core';
import { InvitadosService } from '../invitados.service';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.scss']
})
export class ContactoComponent implements OnInit {

  constructor(private invitadosService: InvitadosService) { }

  ngOnInit(): void {
    this.invitadosService.getInvitados().subscribe((result:any) => {
      console.log(result);
    })
  }

}
