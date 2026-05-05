import { Component, OnInit }            from '@angular/core';
import { CommonModule }                  from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router }        from '@angular/router';
import { LibraryService }                from '../../../services/library.service';

@Component({
  selector: 'app-edit-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-book.component.html'
})
export class EditBookComponent implements OnInit {
  bookForm!: FormGroup;
  authors: any[] = [];
  submitted = false;
  bookId    = '';

  constructor(
    private fb: FormBuilder,
    private libraryService: LibraryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id')!;

    this.bookForm = this.fb.group({
      title:         ['', Validators.required],
      description:   [''],
      publishedYear: ['', Validators.required],
      genre:         [''],
      available:     [true],
      author:        ['', Validators.required]
    });

    // Charger les auteurs
    this.libraryService.getAllAuthors().subscribe(
      data => { this.authors = data; },
      err  => console.log(err)
    );

    // Pré-remplir le formulaire avec les données existantes
    this.libraryService.getBookById(this.bookId).subscribe(data => {
      this.bookForm.patchValue({
        title:         data.title,
        description:   data.description,
        publishedYear: data.publishedYear,
        genre:         data.genre,
        available:     data.available,
        author:        data.author?.id || data.author
      });
    }, err => console.log(err));
  }

  submit(): void {
    this.submitted = true;
    if (this.bookForm.invalid) return;

    this.libraryService.updateBook(this.bookId, this.bookForm.value).subscribe(
      () => { this.router.navigate(['livres']); },
      err => console.log(err)
    );
  }

  annuler(): void {
    this.router.navigate(['livres']);
  }
}
