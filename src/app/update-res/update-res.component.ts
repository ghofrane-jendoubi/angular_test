import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ResidenceService } from '../services/residence.service';
import { Residence } from '../models/residence';

@Component({
  selector: 'app-update-res',
  templateUrl: './update-res.component.html',
  styleUrl: './update-res.component.css'
})
export class UpdateResComponent implements OnInit {
  resform!: FormGroup;
  residenceId!: number;
  createdAt: Date | null = null;
  updatedAt: Date | null = null;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private residenceService: ResidenceService
  ) {}
  
  ngOnInit(): void {
    this.resform = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      address: new FormControl('', Validators.required),
      image: new FormControl('', Validators.required),
      status: new FormControl('', Validators.required)
    });
    
    this.residenceId = Number(this.route.snapshot.paramMap.get('id'));
    
    if (this.residenceId) {
      this.residenceService.getResidenceById(this.residenceId).subscribe(data => {
        this.createdAt = data.created_at;
        this.updatedAt = data.updated_at;
        
        this.resform.patchValue({
          name: data.name,
          address: data.address,
          image: data.image,
          status: data.status
        });
      });
    }
  }
  
  update() {
    if (this.resform.valid) {
      this.residenceService.getResidenceById(this.residenceId).subscribe(original => {
        const updatedResidence: Residence = {
          id: this.residenceId,
          name: this.resform.value.name,
          address: this.resform.value.address,
          image: this.resform.value.image,
          status: this.resform.value.status,
          created_at: original.created_at,
          updated_at: new Date()
        };
        
        this.residenceService.updateResidence(this.residenceId, updatedResidence).subscribe(() => {
          this.router.navigate(['/list']);
          console.log('Résidence modifiée avec succès!');
        });
      });
    }
  }
}