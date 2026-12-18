import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

import { CartService } from "src/app/services/cart/cart.service";
import { ProductsService } from "src/app/services/products/products.service";
import { SideMenuCartService } from "src/app/services/cart/side-menu-cart/side-menu-cart.service";

import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";

import { Product } from "src/app/interfaces/product.interface";
import { Sale } from "src/app/interfaces/sale.interface";
import { User } from "src/app/interfaces/user.interface";

@Component({
    selector: 'app-side-menu-cart',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        RouterModule,
    ],
    templateUrl: './side-menu-cart.component.html',
    styleUrls: ['./side-menu-cart.component.sass'],
})
export class SideMenuCartComponent implements OnInit {
    private productsService: ProductsService = inject(ProductsService);
	private cartService: CartService = inject(CartService);
    private sideMenuCartService: SideMenuCartService = inject(SideMenuCartService);
    
    public productsInCart: Product[] = [];
    
    public buildedSale: Sale = {};
    public userProfile: User = {};
    
    public finalValue: number = 0;

    ngOnInit(): void {
		this.getProductsInCart();
	}

    public toggleSideMenu(): void {

        const sideMenu = document.getElementById('cart');

        if (sideMenu) {
            sideMenu.style.width = sideMenu.style.width === '0vw' ? '40vw' : '0vw';
        }
    }

	public getProductsInCart(): void {
		this.cartService.getProductsInCart()
			.then((products: Product[]) => {
				this.productsInCart = products;
				this.calculateFinalValue(this.productsInCart);
			});
	}

    public calculateFinalValue(products: Product[]): number {
		const total = products.reduce((accumulator, product) => {
			const productPrice = product.price || 0;

			return accumulator + productPrice;
		}, 0);

		this.finalValue = total;

		return this.finalValue;
	}
}