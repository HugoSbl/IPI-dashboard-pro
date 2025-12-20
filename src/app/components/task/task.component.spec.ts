import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskComponent } from './task.component';
import { TaskService } from 'src/app/services/taskService';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ZardButtonComponent } from 'src/app/components/ui/button/button.component';
import { ZardInputDirective } from 'src/app/components/ui/input/input.directive';
import { LucideAngularModule } from 'lucide-angular';
import { By } from '@angular/platform-browser';

describe('TaskComponent', () => {
  let component: TaskComponent;
  let fixture: ComponentFixture<TaskComponent>;
  let mockTaskService: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    mockTaskService = jasmine.createSpyObj('TaskService', ['addTask', 'deleteTask', 'updateTask', 'toggleHighlight'], {
      tasks: [],
      taskObservable: of([
        { id: 1, title: 'Test Task 1', description: 'Description 1', status: 'pending', isHighlighted: false },
        { id: 2, title: 'Test Task 2', description: 'Description 2', status: 'pending', isHighlighted: true }
      ])
    });

    await TestBed.configureTestingModule({
      imports: [TaskComponent, FormsModule, ZardButtonComponent, ZardInputDirective, LucideAngularModule],
      providers: [
        { provide: TaskService, useValue: mockTaskService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display a list of tasks', () => {
    const listItems = fixture.nativeElement.querySelectorAll('li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].textContent).toContain('Test Task 1');
    expect(listItems[1].textContent).toContain('Test Task 2');
  });

  it('should call addTask when the add button is clicked', () => {
    component.title = 'New Task';
    component.description = 'New Description';
    
    // Find the add/update button
    // It is the one with z-button that contains "Ajouter"
    const buttons = fixture.nativeElement.querySelectorAll('button[z-button]');
    const addButton = Array.from(buttons).find((b: any) => b.textContent.includes('Ajouter'));
    (addButton as HTMLElement).click();

    expect(mockTaskService.addTask).toHaveBeenCalledWith({
      title: 'New Task',
      description: 'New Description',
      status: 'pending'
    });
  });

  it('should call deleteTask when delete icon is clicked', () => {
    const deleteButton = fixture.nativeElement.querySelector('button[title="Delete"]');
    deleteButton.click();
    expect(mockTaskService.deleteTask).toHaveBeenCalledWith(1);
  });

  it('should call toggleHighlight when highlight icon is clicked', () => {
    const highlightButton = fixture.nativeElement.querySelector('button[title="Highlight"]');
    highlightButton.click();
    expect(mockTaskService.toggleHighlight).toHaveBeenCalledWith(1);
  });

  it('should enter edit mode when edit icon is clicked', () => {
    const editButton = fixture.nativeElement.querySelector('button[title="Edit"]');
    editButton.click();
    expect(component.editMode).toBeTrue();
    expect(component.title).toBe('Test Task 1');
  });
});
