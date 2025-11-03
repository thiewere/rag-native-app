import { Component } from '@angular/core';
import { Plugin, WebPlugin} from '@capacitor/core';
// import { Rag } from 'rag-native-module';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {
    //this.callEcho();
  }

  // async callEcho() {
  //   try {
  //     const {value} = await Rag.echo({value: 'Hello World!'});
  //     console.log("Antwort vom Plugin: ", value);
  //     alert("Antwort vom Plugin: " + value);
  //   } catch (error) {
  //     console.log("Errorrrrr", error);
  //   }
  // }

  // async callSumme() {
  //   try {
  //     const {value} = await Rag.addTwoNumbers({value1: 24, value2: 26});
  //     alert("Die Summe von den beiden Zahlen: " + value);
  //   } catch (error) {
  //     console.error("Erroorrr bei der Berechnung: ", error);
  //   }
  // }

}
