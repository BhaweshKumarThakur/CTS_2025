import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverHighLight]',
  standalone: false
})
export class HoverHighLightDirective {

  @Input ('appHoverHighLight') strBackgroundColor : string = '';
  constructor(private e1 : ElementRef) { }

  @HostListener('mouseenter') onMouseEnter() {
    this.e1.nativeElement.style.backgroundColor = this.strBackgroundColor;
    this.e1.nativeElement.style.color = 'Yellow'
  }

  @HostListener('mouseleave') mouseLeave() {
    this.e1.nativeElement.style.backgroundColor = 'white';
    this.e1.nativeElement.style.color = 'black';
  }
}
