import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { NgxFontSizeComponent } from 'ngx-font-size';

@Component({
  selector: 'app-root',
  imports: [NgxFontSizeComponent],
  template: `
    <header>
      <h1>ngx-font-size demo</h1>
      <ngx-font-size
        [iconColor]="'#555'"
        [selectedColor]="'#247AFD'"
        [lgSize]="'20px'"
        [mdSize]="'16px'"
        [smSize]="'13px'"
      ></ngx-font-size>
    </header>

    <p>
      Click one of the <strong>A</strong> icons above to switch between the
      large, medium (default) and small font sizes. The whole page follows the
      selected size.
    </p>
    <p>
      Docs and source:
      <a href="https://github.com/wadie/ngx-font-size" target="_blank">github.com/wadie/ngx-font-size</a>
    </p>
  `,
  styles: [`
    header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  `],
})
export class App {}

bootstrapApplication(App);
