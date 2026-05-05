import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { RouterModule }      from '@angular/router';
import { LibraryService }    from '../../../services/library.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-authors',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-authors.component.html'
})
export class ListAuthorsComponent implements OnInit {
  authors: any[] = [];

  constructor(private libraryService: LibraryService) {}

  ngOnInit(): void {
    this.loadAuthors();
  }

  loadAuthors(): void {
    this.libraryService.getAllAuthors().subscribe(
      data => { this.authors = data; },
      err  => console.log(err)
    );
  }

  deleteAuthor(author: any): void {
    Swal.fire({
      title: 'Êtes-vous sûr?',
      text: 'Voulez-vous vraiment supprimer cet auteur ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then(result => {
      if (result.isConfirmed) {
        this.libraryService.deleteAuthor(author.id).subscribe(
          () => {
            const index = this.authors.indexOf(author);
            if (index !== -1) this.authors.splice(index, 1);
            Swal.fire('Supprimé!', 'L\'auteur a été supprimé.', 'success');
          },
          err => {
            console.log(err);
            Swal.fire('Erreur!', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        );
      }
    });
  }
}
