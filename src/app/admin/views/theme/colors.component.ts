import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService, Evenement } from '../../services/event.service';

@Component({
  selector: 'app-colors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './colors.component.html'
})
export class ColorsComponent implements OnInit {
  evenements: Evenement[] = [];
  showModal = false;
  modalTitle = '';
  currentEvent: Evenement = { type: 'EVENEMENT', titre: '', date: '', nbPlaces: 0 };
  selectedFile?: File;

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvenements();
  }

  loadEvenements() {
    this.eventService.getEvenements().subscribe({
      next: data => this.evenements = data,
      error: err => console.error('Erreur chargement événements', err),
    });
  }

  openModal(action: 'add' | 'edit', event?: Evenement) {
    this.showModal = true;
    this.selectedFile = undefined;

    if (action === 'add') {
      this.modalTitle = 'Ajouter un événement';
      this.currentEvent = { type: 'EVENEMENT', titre: '', date: '', nbPlaces: 0 };
    } else {
      this.modalTitle = 'Modifier un événement';
      this.currentEvent = { ...event! };
      if (this.currentEvent.date) {
        this.currentEvent.date = this.currentEvent.date.split('T')[0];
      }
    }
  }

  closeModal() {
    this.showModal = false;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  saveEvent() {
    if (this.currentEvent.idE) {
      this.eventService.updateEvenement(this.currentEvent.idE, this.currentEvent).subscribe({
        next: updated => {
          if (this.selectedFile) {
            this.uploadImage(updated.idE!);
          } else {
            this.loadEvenements();
            this.closeModal();
          }
        }
      });
    } else {
      this.eventService.addEvenement(this.currentEvent).subscribe({
        next: created => {
          if (this.selectedFile) {
            this.uploadImage(created.idE!);
          } else {
            this.loadEvenements();
            this.closeModal();
          }
        }
      });
    }
  }

  uploadImage(eventId: number) {
    this.eventService.uploadImage(eventId, this.selectedFile!).subscribe({
      next: () => {
        this.loadEvenements();
        this.closeModal();
      },
      error: err => console.error('Erreur upload image', err)
    });
  }

  supprimerEvenement(id: number | undefined) {
    if (!id) return;
    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      this.eventService.deleteEvenement(id).subscribe({
        next: () => this.loadEvenements(),
        error: err => console.error('Erreur suppression', err),
      });
    }
  }
}
