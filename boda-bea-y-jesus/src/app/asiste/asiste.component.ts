import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators, FormArray } from '@angular/forms';
import { InvitadosService } from './../invitados.service';
@Component({
  selector: 'app-asiste',
  templateUrl: './asiste.component.html',
  styleUrls: ['./asiste.component.scss']
})
export class AsisteComponent implements OnInit {
  asisteForm = this.fb.group({
    email: ['', Validators.required],
    name: ['', Validators.required],
    apellido: ['',  Validators.required],
    allergy: [''],
    bus: [''],
    // acompanantes: [''],
    acompanantes: this.fb.array([
    ]), 
    others: ['']
  });
  hideForm: boolean = false;
  constructor(private fb: FormBuilder, private invitadosService: InvitadosService) { }
  get acompanantes() {
    return this.asisteForm.get('acompanantes') as FormArray;
  }
  ngOnInit(): void {
  }
  addAcompanante() {
    this.acompanantes.push(this.newAcompanante());

  }



  newAcompanante(): FormGroup {
    return this.fb.group({
      name: '',
      apellido: '',
      allergy: '',
      bus: ''
    })
  }

  onSubmit() {
    let resultForm = {}
    console.log(this.asisteForm.value);
    this.invitadosService.guardarInvitados(this.asisteForm.value).subscribe((result:any) => {
      console.log(result);
      this.hideForm = true;
    }
      );
    // resultForm.email = 
  }

}
