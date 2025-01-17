import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.scss'
})
export class ConfirmationComponent implements AfterViewInit {
  @Input() public confirmationMessage: string = 'Are you sure you want to proceed?';
  @Output() protected confirmed = new EventEmitter<void>();
  @Output() protected modalClosed = new EventEmitter<void>();
  @ViewChild('modalOverlay') protected modalOverlay!: ElementRef<HTMLDivElement>;

  protected close(): void {
    this.modalClosed.emit();
  }

  protected delete(): void {
    this.confirmed.emit();
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.close(); 
    }
  }

  public ngAfterViewInit(): void {
    this.modalOverlay.nativeElement.focus();
  }
  
}
