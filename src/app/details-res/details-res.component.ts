import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResidenceService } from '../services/residence.service';

@Component({
  selector: 'app-details-res',
  templateUrl: './details-res.component.html',
  styleUrls: ['./details-res.component.css']
})
export class DetailsResComponent implements OnInit {
  residence: any;
  id: number = 0;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private residenceService: ResidenceService
  ) { }
  
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.residenceService.getResidenceById(this.id).subscribe(
      (data) => {
        this.residence = data;
      }
    );
  }
  


}