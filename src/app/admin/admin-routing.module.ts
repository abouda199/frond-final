import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ✅ Composant layout principal
import { DefaultLayoutComponent } from './layout/default-layout/default-layout.component';

// ✅ Composants des vues (ex: notifications/alerts)
import { AlertsComponent } from './views/notifications/alerts/alerts.component';
import { BadgesComponent } from './views/notifications/badges/badges.component';
import { ModalsComponent } from './views/notifications/modals/modals.component';
import { ToastersComponent } from './views/notifications/toasters/toasters.component';
// Tu peux importer ici d'autres composants si tu les crées plus tard :
import { DashboardComponent } from './views/dashboard/dashboard.component';

import { ColorsComponent } from './views/theme/colors.component';
import { TypographyComponent } from './views/theme/typography.component';


// import { ModalsComponent } from './views/notifications/modals/modals.component';

const routes: Routes = [
  {
    path: '',
    component: DefaultLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },  // <-- Utilise DashboardComponent
      { path: 'alerts', component: AlertsComponent },
      { path: 'badges', component: BadgesComponent },
      { path: 'modals', component: ModalsComponent },
      { path: 'toasters', component: ToastersComponent },
      { path: 'theme/colors', component: ColorsComponent },
{ path: 'theme/typography', component: TypographyComponent },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
