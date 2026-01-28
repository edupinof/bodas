import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsisteComponent } from './asiste/asiste.component';
import { BienvenidosComponent } from './bienvenidos/bienvenidos.component';
import { ContactoComponent } from './contacto/contacto.component';
import { LanzaroteComponent } from './lanzarote/lanzarote.component';
import { ListaComponent } from './lista/lista.component';
import { PrebodaComponent } from './preboda/preboda.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { VideoComponent } from './video/video.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: BienvenidosComponent },
  { path: 'lista', component: ListaComponent },
  { path: 'servicios', component: ServiciosComponent },
  { path: 'recomendaciones', component: LanzaroteComponent },
  { path: 'asiste', component: AsisteComponent },
  { path: 'preboda', component: PrebodaComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'video', component: VideoComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
