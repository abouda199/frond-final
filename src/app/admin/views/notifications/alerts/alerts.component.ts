import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DocsComponentsComponent } from '../../../../components/docs-components/docs-components.component';
import { DocsExampleComponent } from '../../../../components/docs-example/docs-example.component';


import {
  AlertComponent,
  AlertHeadingDirective,
  AlertLinkDirective,
  ButtonCloseDirective,
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  CardHeaderComponent,
  ColComponent,
  RowComponent,
  TemplateIdDirective
} from '@coreui/angular';

import { IconDirective } from '@coreui/icons-angular';

@Component({
  selector: 'app-alerts',
  standalone: true,
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.scss'],
  imports: [
    CommonModule,
    RowComponent,
    ColComponent,
    CardComponent,
    CardHeaderComponent,
    CardBodyComponent,
    AlertComponent,
    AlertLinkDirective,
    AlertHeadingDirective,
    RouterLink,
    IconDirective,
    TemplateIdDirective,
    ButtonCloseDirective,
    ButtonDirective,
    DocsComponentsComponent,  // Ajouté ici
    DocsExampleComponent     // Ajouté ici
  ]
})
export class AlertsComponent implements OnInit {

  visible = [true, true];
  dismissible = true;

  constructor() { }

  ngOnInit(): void {}

  onAlertVisibleChange(event: boolean): void {
    this.visible[1] = event;
  }

  onResetDismiss(): void {
    this.visible = [true, true];
  }

  onToggleDismiss(): void {
    this.visible = this.visible.map(v => !v);
  }
}
