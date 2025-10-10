import { AfterViewInit, Component, Inject, Renderer2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-us-page',
  imports: [],
  templateUrl: './us-page.html'
})
export class UsPage implements AfterViewInit {
  constructor(
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngAfterViewInit(): void {
    this.ensureElfsightScript();
  }

  private ensureElfsightScript(): void {
    const existingScript = this.document.getElementById('elfsight-platform-script');

    if (existingScript) {
      this.refreshElfsight();
      return;
    }

    const script = this.renderer.createElement('script');
    script.id = 'elfsight-platform-script';
    script.src = 'https://elfsightcdn.com/platform.js';
    script.async = true;
    script.onload = () => this.refreshElfsight();

    this.renderer.appendChild(this.document.body, script);
  }

  private refreshElfsight(): void {
    const elfsightApp = (window as typeof window & { ElfsightApp?: { refresh: () => void } }).ElfsightApp;

    if (elfsightApp && typeof elfsightApp.refresh === 'function') {
      elfsightApp.refresh();
    }
  }
}
