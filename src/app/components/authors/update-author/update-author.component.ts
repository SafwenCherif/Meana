import { Component, OnInit } from '@angular/core';
import { CommonModule }                  from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LibraryService }                from '../../../services/library.service';

@Component({
  selector: 'app-update-author',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-author.component.html',
  styleUrl: './update-author.component.css'
})
export class UpdateAuthorComponent implements OnInit {
  authorForm!: FormGroup;
  submitted = false;
  authorId  = '';

  constructor(
    private fb: FormBuilder,
    private libraryService: LibraryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authorId = this.route.snapshot.paramMap.get('id') || '';

    this.authorForm = this.fb.group({
      name:        ['', Validators.required],
      nationality: [''],
      birthYear:   [''],
      bio:         ['']
    });

    if (!this.authorId) {
      this.router.navigate(['auteurs']);
      return;
    }

    this.libraryService.getAuthorById(this.authorId).subscribe(
      data => {
        this.authorForm.patchValue({
          name:        data.name,
          nationality: data.nationality,
          birthYear:   data.birthYear,
          bio:         data.bio
        });
      },
      err => console.log(err)
    );
  }

  annuler(): void {
    this.router.navigate(['livres']);
  }

  submit(): void {
    this.submitted = true;
    if (this.authorForm.invalid) return;

    this.libraryService.updateAuthor(this.authorId, this.authorForm.value).subscribe(
      () => { this.router.navigate(['auteurs']); },
      err => console.log(err)
    );
  }

}
