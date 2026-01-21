import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZardButtonComponent } from 'src/app/components/ui/button/button.component';
import { ZardInputDirective } from 'src/app/components/ui/input/input.directive';
import { TaskService, TaskType } from 'src/app/services/taskService';
import { LucideAngularModule, Trash2, Edit, Star } from 'lucide-angular';

@Component({
  selector: 'app-task',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    ZardButtonComponent,
    ZardInputDirective,
    LucideAngularModule
  ],
  template: `
    <div class="space-y-4">
      <h2 class="text-xl font-bold">Task List</h2>
      @if (tasks) {
        <ul class="space-y-3">
          @for (task of tasks | async; track task.id) {
            <li class="flex items-center justify-between p-3 border rounded-lg shadow-sm transition-colors" 
                [class.bg-yellow-50]="task.isHighlighted"
                [class.border-yellow-200]="task.isHighlighted">
              <div class="flex-1">
                <span class="font-medium">{{ task.title }}</span>
                <p class="text-sm text-gray-500">{{ task.description }}</p>
              </div>
              <div class="flex gap-2 ml-4">
                 <button (click)="toggleHighlight(task.id!)" class="p-1 hover:bg-gray-100 rounded" title="Highlight">
                    <lucide-icon [img]="Star" [class.fill-yellow-400]="task.isHighlighted" [class.text-yellow-400]="task.isHighlighted" class="w-5 h-5 text-gray-400"></lucide-icon>
                 </button>
                 <button (click)="editTask(task)" class="p-1 hover:bg-gray-100 rounded" title="Edit">
                    <lucide-icon [img]="Edit" class="w-5 h-5 text-blue-500"></lucide-icon>
                 </button>
                 <button (click)="deleteTask(task.id!)" class="p-1 hover:bg-gray-100 rounded" title="Delete">
                    <lucide-icon [img]="Trash2" class="w-5 h-5 text-red-500"></lucide-icon>
                 </button>
              </div>
            </li>
          }
        </ul>
      } @else {
        <p class="text-gray-500">No tasks available.</p>
      }
      
      <div class="p-4 border rounded-lg bg-gray-50 space-y-4">
        <h3 class="font-semibold">{{ editMode ? 'Modifier la tâche' : 'Ajouter une tâche' }}</h3>
        <div class="flex flex-col gap-3">
            <input z-input [(ngModel)]="title" type="text" placeholder="Title" />
            <input z-input [(ngModel)]="description" type="text" placeholder="Description" />
        </div>
        <div class="flex gap-3">
            <button z-button class="flex-1 select-none" (click)="saveTask()">
                {{ editMode ? 'Mettre à jour' : 'Ajouter' }}
            </button>
            @if(editMode) {
                <button z-button variant="secondary" class="select-none" (click)="cancelEdit()">Annuler</button>
            }
        </div>
      </div>
    </div>
  `,
})
export class TaskComponent {
  taskService: TaskService = inject(TaskService);
  
  readonly Trash2 = Trash2;
  readonly Edit = Edit;
  readonly Star = Star;

  tasks = this.taskService.taskObservable;
  title = '';
  description = '';
  editMode = false;
  editingId: number | null = null;

  saveTask() {
      if (this.title.trim() === '') return;

      if (this.editMode && this.editingId) {
          this.taskService.updateTask({
              id: this.editingId,
              title: this.title,
              description: this.description,
              status: 'pending'
          });
          this.cancelEdit();
      } else {
          this.taskService.addTask({
              title: this.title, 
              description: this.description, 
              status: 'pending'
          });
          this.resetForm();
      }
  }

  editTask(task: TaskType) {
      this.editMode = true;
      this.editingId = task.id!;
      this.title = task.title;
      this.description = task.description;
  }

  deleteTask(id: number) {
      this.taskService.deleteTask(id);
  }

  toggleHighlight(id: number) {
      this.taskService.toggleHighlight(id);
  }

  cancelEdit() {
      this.editMode = false;
      this.editingId = null;
      this.resetForm();
  }

  resetForm() {
      this.title = '';
      this.description = '';
  }
}
