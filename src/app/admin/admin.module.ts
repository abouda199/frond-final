import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { IconModule, IconSetModule, IconSetService } from '@coreui/icons-angular';
import {
  cilSpeedometer,
  cilDrop,
  cilPencil,
  cilNotes,
  cilBell,
  cilList,
  cilEnvelopeOpen,
  cilCalculator,
  cilDescription,
  cilMenu,
  cilSun,
  cilMoon,
  cilContrast,
  // ajoute ici d'autres icônes que tu veux utiliser
} from '@coreui/icons';

// CoreUI modules
import { SidebarModule, DropdownModule } from '@coreui/angular';

// Layout components (standalone)
import { DefaultLayoutComponent } from './layout/default-layout/default-layout.component';
import { DefaultHeaderComponent } from './layout/default-layout/default-header/default-header.component';
import { DefaultFooterComponent } from './layout/default-layout/default-footer/default-footer.component';

// Admin routing
import { AdminRoutingModule } from './admin-routing.module';

// Notifications components
import { AlertsComponent } from './views/notifications/alerts/alerts.component';
import { BadgesComponent } from './views/notifications/badges/badges.component';
import { ModalsComponent } from './views/notifications/modals/modals.component';
import { ToastersComponent } from './views/notifications/toasters/toasters.component';

@NgModule({
  declarations: [
    // Ne rien mettre ici pour les composants standalone !
  ],
  imports: [
    IconModule,
    CommonModule,
    RouterModule,
    AdminRoutingModule,
    SidebarModule,
    DropdownModule,
    IconSetModule,
    // Composants standalone
    DefaultLayoutComponent,
    DefaultHeaderComponent,
    DefaultFooterComponent,
    AlertsComponent,
    BadgesComponent,
    ModalsComponent,
    ToastersComponent,
  ],
})
export class AdminModule {
  constructor(private iconSet: IconSetService) {
    this.iconSet.icons = {
      cilSpeedometer,
      cilDrop,
      cilPencil,
      cilNotes,
      cilBell,
      cilList,
      cilEnvelopeOpen,
      cilCalculator,
      cilDescription,
      cilMenu,
        cilSun,
  cilMoon,
  cilContrast,
      // ajoute les autres ici
    };
  }
}

