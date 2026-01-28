import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BienvenidosComponent } from './bienvenidos/bienvenidos.component';
import { AsisteComponent } from './asiste/asiste.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { LanzaroteComponent } from './lanzarote/lanzarote.component';
import { ListaComponent } from './lista/lista.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactoComponent } from './contacto/contacto.component';
import { HashLocationStrategy, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { PrebodaComponent } from './preboda/preboda.component';
import {HttpClientModule} from '@angular/common/http';
import { VideoComponent } from './video/video.component';

@NgModule({
  declarations: [
    AppComponent,
    BienvenidosComponent,
    AsisteComponent,
    ServiciosComponent,
    LanzaroteComponent,
    ListaComponent,
    ContactoComponent,
    PrebodaComponent,
    VideoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule

  ],
  providers: [{provide: LocationStrategy, useClass: PathLocationStrategy}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
