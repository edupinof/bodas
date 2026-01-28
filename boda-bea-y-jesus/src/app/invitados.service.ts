import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class InvitadosService {

  url='https://bodabeayjesus.nw.r.appspot.com/invitados'; // disponer url de su servidor que tiene las páginas PHP

  constructor(private http: HttpClient) { }

  guardarInvitados(data: any) {
    return this.http.post(this.url, data);
  }

  getInvitados(){
    return this.http.get(this.url);
  }

  // alta(articulo:any) {
  //   return this.http.post(`${this.url}alta.php`, JSON.stringify(articulo));    
  // }

  // baja(codigo:number) {
  //   return this.http.get(`${this.url}baja.php?codigo=${codigo}`);
  // }
  
  // seleccionar(codigo:number) {
  //   return this.http.get(`${this.url}seleccionar.php?codigo=${codigo}`);
  // }

  // modificacion(articulo:any) {
  //   return this.http.post(`${this.url}modificacion.php`, JSON.stringify(articulo));    
  // } 
}