import { Component, computed, Input, input } from '@angular/core';

@Component({
  selector: 'c-common-label',
  imports: [],
  templateUrl: './common-label.html',
  styleUrl: './common-label.css'
})
export class CommonLabel {

  value = input<number>();
  text = input<string>('',{alias:'label-text'});

  labelTextValue = computed(()=>`${this.text()} is ${this.value()}`);

  @Input() theme = 'white';
  @Input() size = 'medium';
  @Input() round = false;

}