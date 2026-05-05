import { Component, OnInit }            from '@angular/core';
import { CommonModule }                  from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router }                        from '@angular/router';
import { LibraryService }                from '../../../services/library.service';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-book.component.html'
})
export class AddBookComponent implements OnInit {
  bookForm!: FormGroup;
  authors: any[] = [];
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private libraryService: LibraryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.bookForm = this.fb.group({
      title:         ['', Validators.required],
      description:   [''],
      publishedYear: ['', Validators.required],
      genre:         [''],
      available:     [true],
      author:        ['', Validators.required]
    });

    this.libraryService.getAllAuthors().subscribe(
      data => { this.authors = data; },
      err  => console.log(err)
    );
  }

  submit(): void {
    this.submitted = true;
    if (this.bookForm.invalid) return;

    this.libraryService.createBook(this.bookForm.value).subscribe(
      () => { this.router.navigate(['livres']); },
      err => console.log(err)
    );
  }

  annuler(): void {
    this.router.navigate(['livres']);
  }
}
