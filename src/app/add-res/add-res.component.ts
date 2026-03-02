import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../services/residence.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-res',
  templateUrl: './add-res.component.html',
  styleUrl: './add-res.component.css'
})
export class AddResComponent implements OnInit {
  resform!: FormGroup;
  
  constructor(
    private residenceservice: ResidenceService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.resform = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      address: new FormControl('', Validators.required),
      image: new FormControl('', Validators.required),
      status: new FormControl('', Validators.required)
    });
  }
  
  add() {
    if (this.resform.valid) {
      this.residenceservice.getAllResidences().subscribe(residences => {
        const maxId = residences.reduce((max, res) => res.id > max ? res.id : max, 0);
        
        const newResidence = {
          id: maxId + 1,
          name: this.resform.value.name,
          address: this.resform.value.address,
          image: this.resform.value.image,
          status: this.resform.value.status,
          created_at: new Date(),
          updated_at: new Date()
        };
        
        this.residenceservice.createResidence(newResidence).subscribe(() => {
          this.router.navigate(['/list']);
          console.log('Résidence ajoutée avec succès!');
        });
      });
    }
  }
}