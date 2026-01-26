import { Component } from '@angular/core';
import { NxWelcomeComponent } from './nx-welcome.component';
import { generateClient } from 'aws-amplify/api';
import { Schema } from '../../../../amplify/data/resource'; // Correct path to your schema

// @Component({
//   imports: [NxWelcomeComponent],
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css',
// })
// export class AppComponent {
//   title = 'form-app';
// }



const client = generateClient<Schema>();

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div>
      <input #nameInput type="text" placeholder="Enter name" />
      <button (click)="callSayHello(nameInput.value)">Call Backend</button>
      
      @if (response) {
        <p>Backend says: {{ response }}</p>
      }
    </div>
  `
})
export class AppComponent {
  response: string | null = null;

  async callSayHello(name: string) {
    try {
      // call the custom query defined in your resource.ts
      const { data, errors } = await client.queries.sayHello({
        name: name
      });

      if (errors) {
        console.error('Errors:', errors);
      } else {
        this.response = data; // 'Hello, [name]!'
      }
    } catch (err) {
      console.error('Call failed:', err);
    }
  }
}

