import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZardCardComponent } from 'src/app/components/ui/card/card.component';
import { TaskComponent } from 'src/app/components/task/task.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ZardCardComponent,
    TaskComponent
  ],
  template: `
    <div class="container mx-auto p-8 flex justify-center items-center min-h-[80vh]">
      <z-card class="w-full max-w-lg shadow-xl border-neutral-200 dark:border-neutral-800"
              zTitle="Home Page"
              zDescription="Welcome to your premium dashboard.">
        <div class="space-y-4">
          <p class="text-neutral-600 dark:text-neutral-400">
            HOME
          </p>
          <app-task></app-task>
        </div>
      </z-card>
    </div>
  `,
})
export class HomeComponent {}




