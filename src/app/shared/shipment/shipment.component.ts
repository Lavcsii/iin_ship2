import { Component, OnInit } from '@angular/core';
import { ShipmentService } from '../shipment.service';

@Component({
  selector: 'app-shipment',
  templateUrl: './shipment.component.html',
  styleUrls: ['./shipment.component.css']
})
export class ShipmentComponent implements OnInit {

  shipments: any[] = [];

  constructor(private shipmentService: ShipmentService) {}

  ngOnInit() {
    this.shipmentService.getShipments().subscribe((data: any[]) => {
      this.shipments = data;
    });
  }
}
