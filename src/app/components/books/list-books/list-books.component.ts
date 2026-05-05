import { Component, OnInit } from '@angular/core';
import { RouterModule }     from '@angular/router';
import { CommonModule }     from '@angular/common';
import { FormsModule }      from '@angular/forms';
import { LibraryService }   from '../../../services/library.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-books',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './list-books.component.html'
})
export class ListBooksComponent implements OnInit {
  books: any[]   = [];
  authors: any[] = [];
  searchTitle    = '';
  filterAuthorId = '';

  constructor(private libraryService: LibraryService) {}

  ngOnInit(): void {
    this.loadAuthors();
    this.loadBooks();
  }

  loadAuthors(): void {
    this.libraryService.getAllAuthors().subscribe(
      data => { this.authors = data; },
      err  => console.log(err)
    );
  }

  loadBooks(): void {
    this.libraryService.getAllBooks(this.searchTitle, this.filterAuthorId).subscribe(
      data => { this.books = data; },
      err  => console.log(err)
    );
  }

  search(): void {
    this.loadBooks();
  }

  resetFilters(): void {
    this.searchTitle    = '';
    this.filterAuthorId = '';
    this.loadBooks();
  }

  deleteBook(book: any): void {
    Swal.fire({
      title: 'Êtes-vous sûr?',
      text: 'Voulez-vous vraiment supprimer ce livre ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then(result => {
      if (result.isConfirmed) {
        this.libraryService.deleteBook(book.id).subscribe(
          () => {
            const index = this.books.indexOf(book);
            if (index !== -1) this.books.splice(index, 1);
            Swal.fire('Supprimé!', 'Le livre a été supprimé.', 'success');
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
