import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { A11yModule } from '@angular/cdk/a11y';
import { MatButtonModule } from '@angular/material/button';
import { AppComponent } from './app.component';
@NgModule({declarations:[AppComponent],imports:[BrowserModule,BrowserAnimationsModule,FormsModule,A11yModule,MatButtonModule],bootstrap:[AppComponent]})
export class AppModule {}
