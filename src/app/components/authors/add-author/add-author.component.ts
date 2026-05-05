import { Component, OnInit }            from '@angular/core';
import { CommonModule }                  from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule }          from '@angular/router'; 
import { LibraryService }                from '../../../services/library.service';

@Component({
  selector: 'app-add-author',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-author.component.html'
})
export class AddAuthorComponent implements OnInit {
  authorForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private libraryService: LibraryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authorForm = this.fb.group({
      name:        ['', Validators.required],
      nationality: [''],
      birthYear:   [''],
      bio:         ['']
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.authorForm.invalid) return;

    this.libraryService.createAuthor(this.authorForm.value).subscribe(
      () => { this.router.navigate(['auteurs']); },
      err => console.log(err)
    );
  }

  annuler(): void {
    this.router.navigate(['livres']);
  }
}
