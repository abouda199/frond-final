import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  input
} from '@angular/core';

import { IconDirective } from '@coreui/icons-angular';
import { RouterLink } from '@angular/router';
import {
  NavComponent,
  NavItemComponent,
  NavLinkDirective
} from '@coreui/angular';

@Component({
  selector: 'app-docs-example',
  templateUrl: './docs-example.component.html',
  styleUrls: ['./docs-example.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NavComponent, NavItemComponent, NavLinkDirective, RouterLink, IconDirective],
  host: {
    'class': 'example',
  }
})
export class DocsExampleComponent {
  readonly #changeDetectorRef = inject(ChangeDetectorRef);

  readonly hrefInput = input<string>('components/alert', { alias: 'href' });
  readonly fragment = input<string>();

  // ➤ Valeurs codées ici au lieu de venir de package.json
  private readonly docsUrl = 'https://coreui.io/angular/';
  private readonly version = '5.0'; // ou vide si non nécessaire

  readonly href = computed(() => {
    const href = this.hrefInput();
    const versionPath = this.version ? `${this.version}/` : '';
    const fullPath = `${this.docsUrl}${versionPath}${href}`;
    this.#changeDetectorRef.markForCheck();
    return fullPath;
  });
}
