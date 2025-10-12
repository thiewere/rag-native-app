import { Component } from '@angular/core';
import { Plugin, WebPlugin} from '@capacitor/core';
// import { Rag } from 'rag-native-module';
import { initLlama } from 'llama-cpp-capacitor';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  llamaResponse: string = 'Hier soll die Antwort erscheinen!';
  llamaQuestion: string = 'Hello how are you today?';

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

  async testLLM() {
        // Initialize a model
    const context = await initLlama({
      model: '/data/local/tmp/llm/ggml-model-q4_0.gguf',
      n_ctx: 2048,
      n_threads: 4,
      n_gpu_layers: 0,
    });

    // Generate text
    const result = await context.completion({
      prompt: this.llamaQuestion,
      n_predict: 50,
      temperature: 0.8,
    });

    this.llamaResponse = result.text;
    console.log('Generated text:', result.text);
  }

}
