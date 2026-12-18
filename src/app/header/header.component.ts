import { Component, OnInit, Signal, signal, WritableSignal, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

import { Product } from '../interfaces/product.interface';
import { User } from '../interfaces/user.interface';
import { CartService } from '../services/cart/cart.service';

import { MenuComponent } from './menu/menu.component';
import { LoginComponent } from './login/login.component';
import { SideMenuCartComponent } from '../cart/side-menu-cart/side-menu-cart.component';

@Component({
	selector: 'app-header',
	standalone: true,
	imports: [
		CommonModule,
		MatIconModule,
		MatButtonModule,
		RouterModule,
		MenuComponent,
		LoginComponent,
		SideMenuCartComponent
	],
	templateUrl: './header.component.html',
	styleUrls: ['./header.component.sass'],
})

export class HeaderComponent implements OnInit {
	@ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef; // Captura o local para inserir o template
	@ViewChild('loginTemplate') loginTemplate!: TemplateRef<any>; // Captura o template em si

	private _assideCart: WritableSignal<boolean> = signal(false);
	public assideCart: Signal<boolean> = this._assideCart.asReadonly();

	public cart: Product[] = [];
	
	public profile: User = {};
	
	public productsQuantity: number = 0;

	constructor(
		public cartService: CartService,
		public dialog: MatDialog,
	) {}

	ngOnInit(): void {
		this.gettingProductsInCart();		
		this.gettingProfile();
	}

	private  gettingProductsInCart(): void {
		this.cartService.productsInCart.subscribe(() => {
			const cart = localStorage.getItem('cart');
			const productsIncart = JSON.parse(cart || '[]');

			this.productsQuantity = productsIncart.length;
		});		
	}

	private gettingProfile(): void {
		const profile = localStorage.getItem('profile');
		this.profile = JSON.parse(profile || '{}');
	}

	public openCart(): void {
		this._assideCart.set(!this._assideCart());
	}
}
