import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  // strChildToParent : string = '';
  //  // message is a local Variable Binding, data for this variable comes from parent
  // @Input() message : string = '';
  // @Output() messageEvent = new EventEmitter<string>();
  // sendMessageToParent() {
  //   this.messageEvent.emit(this.strChildToParent)
  // }

}
