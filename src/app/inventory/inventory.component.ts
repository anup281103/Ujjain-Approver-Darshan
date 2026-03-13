import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css',
})
export class InventoryComponent implements OnInit {
  items: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchItems();
    this.fetchWarehouse();
  }

  fetchItems() {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: 'Basic M2YzNjViZWJlZGMzNzA4OjUxMDZmYzkwMWVlMzdiNQ==',
    });

    this.http
      .get<any>(
        // 'http://10.120.10.3:8000/api/resource/Item',
        'http://10.120.10.3:8000/api/resource/Item?fields=["name","item_name"]',
        { headers }
      )
      .subscribe({
        next: (res) => {
          this.items = res.data;
          console.log(this.items);
        },
        error: (err) => {
          console.error('Error fetching items', err);
        },
      });
  }

  selectedItem: any = null;

  fetchItemDetails(itemName: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: 'Basic M2YzNjViZWJlZGMzNzA4OjUxMDZmYzkwMWVlMzdiNQ==',
    });

    this.http
      .get<any>(`http://10.120.10.3:8000/api/resource/Item/${itemName}`, {
        headers,
      })
      .subscribe({
        next: (res) => {
          this.selectedItem = res.data;
          console.log(this.selectedItem);
        },
        error: (err) => {
          console.error('Error fetching item details', err);
        },
      });
  }
  selectedWarehouse: any = null;

  Warehouse: any[] = [];

  fetchWarehouse() {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: 'Basic M2YzNjViZWJlZGMzNzA4OjUxMDZmYzkwMWVlMzdiNQ==',
    });

    this.http
      .get<any>(`http://10.120.10.3:8000/api/resource/Warehouse`, {
        headers,
      })
      .subscribe({
        next: (res) => {
          this.Warehouse = res.data;
          console.log(this.Warehouse);
        },
        error: (err) => {
          console.error('Error fetching item details', err);
        },
      });
  }
  fetchWarehouseDetails(warehouseName: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: 'Basic M2YzNjViZWJlZGMzNzA4OjUxMDZmYzkwMWVlMzdiNQ==',
    });

    this.http
      .get<any>(
        `http://10.120.10.3:8000/api/resource/Warehouse/${warehouseName}`,
        { headers }
      )
      .subscribe({
        next: (res) => {
          this.selectedWarehouse = res.data;
          console.log(this.selectedWarehouse);
        },
        error: (err) => {
          console.error('Error fetching warehouse details', err);
        },
      });
  }
}
