import { Component, signal, model, WritableSignal, Signal, computed, effect, inject, Injector } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonLabel } from './common-label/common-label';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonLabel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly appName = signal('Calculator');
  protected writableAppNameSignal = signal('Calculator');
  expression= model<string>('');
  protected computedExpression: WritableSignal<string>=signal(this.expression());
  protected computedExp: Signal<string>= computed(()=>(0,eval)(this.expression()).toString());
  private injector=inject(Injector);
  private loggingEffect = effect(()=>{
    console.log("[Logger 1]Expression changed: ", this.expression());
  });

  constructor(){
    //By default, you can only create an effect() within an injection context 
    // (where you have access to the inject function). 
    // The easiest way to satisfy this requirement is to call effect within a component, 
    // directive, or service constructor:
    effect(()=>{
      console.log("[Logger 0]Expression changed: ", this.expression());
    })
  }

  append(ch: string): void {
    this.expression.update(exp=>exp+ch);
  }
  clear(): void {
    this.expression.update(exp=>'');
  }

  calculate(): void {
    this.expression.update(exp=>(0,eval)(exp).toString());
  }

  backspace(): void{
    this.expression.update(exp=>exp.slice(0,-1));
  }

  reset():void{
    //this.computedExp.set(''); //not writable signal
    this.computedExpression.set('');
    this.writableAppNameSignal.set('');
  }

  initializeLogging():void{
    effect(()=>{
      console.log(`[Logger 2] Expression changed: `, this.expression());
    },{injector:this.injector});
  }

  
}